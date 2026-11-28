import * as XLSX from 'xlsx';
import {
  ALL_CATEGORIES,
  AvailabilityStatus,
  CATEGORY_IMAGES,
  PartCategory,
  PartGrade,
  SparePart,
  VehicleFitment,
} from '../data/catalog';
import { sanitizeProductId } from './firestoreCatalog';

export interface ParsedImportRow {
  rowNumber: number;
  sku: string;
  oemNumber: string;
  nameHy: string;
  nameRu: string;
  nameEn: string;
  category: PartCategory;
  grade: PartGrade;
  manufacturer: string;
  availability: AvailabilityStatus;
  compatibilityRaw: string;
  action: 'create' | 'update' | 'error';
  errors: string[];
  part?: SparePart;
  existingCreatedAt?: unknown;
}

export interface ImportParseResult {
  missingColumns: string[];
  rows: ParsedImportRow[];
  duplicateSkusInFile: string[];
  summary: {
    total: number;
    validNew: number;
    validUpdate: number;
    errors: number;
  };
}

const REQUIRED_COLUMNS = ['sku', 'oemNumber', 'manufacturer'];

function normalizeHeader(key: string): string {
  return key.trim().toLowerCase().replace(/[\s_-]+/g, '');
}

function getField(row: Record<string, unknown>, ...aliases: string[]): string {
  const entries = Object.entries(row);
  for (const alias of aliases) {
    const normAlias = normalizeHeader(alias);
    const match = entries.find(([k]) => normalizeHeader(k) === normAlias);
    if (match && match[1] !== undefined && match[1] !== null) {
      return String(match[1]).trim();
    }
  }
  return '';
}

function parseCategory(raw: string): PartCategory | null {
  const v = raw.trim().toLowerCase();
  if ((ALL_CATEGORIES as string[]).includes(v)) return v as PartCategory;
  if (v.includes('steer') || v.includes('ղեկ') || v.includes('рулев')) return 'steering';
  if (v.includes('clutch') || v.includes('կցորդ') || v.includes('сцепл')) return 'clutch';
  if (v.includes('drivetr') || v.includes('axle') || v.includes('շարնիր') || v.includes('шрус') || v.includes('привод')) return 'drivetrain';
  if (v.includes('heating') || v.includes('hvac') || v.includes('condit') || v.includes('օդորակ') || v.includes('ջեռուց') || v.includes('кондиц') || v.includes('отоп')) return 'heating_ac';
  if (v.includes('fuel') || v.includes('վառել') || v.includes('топлив')) return 'fuel_system';
  if (v.includes('exhaust') || v.includes('արտանետ') || v.includes('выхлоп')) return 'exhaust';
  if (v.includes('ignit') || v.includes('spark') || v.includes('բռնկ') || v.includes('зажиг') || v.includes('свеч')) return 'ignition';
  if (v.includes('belt') || v.includes('chain') || v.includes('փոկ') || v.includes('շղթա') || v.includes('ремен') || v.includes('цеп')) return 'belts_chains';
  if (v.includes('sensor') || v.includes('տվիչ') || v.includes('датчик')) return 'sensors';
  if (v.includes('bear') || v.includes('hub') || v.includes('առանցքակալ') || v.includes('ստուպից') || v.includes('ступиц') || v.includes('подшип')) return 'bearings_hubs';
  if (v.includes('gasket') || v.includes('seal') || v.includes('միջադիր') || v.includes('проклад') || v.includes('сальник')) return 'gaskets_seals';
  if (v.includes('wiper') || v.includes('glass') || v.includes('մաքրիչ') || v.includes('ապակ') || v.includes('щетк') || v.includes('стекл')) return 'wipers_glass';
  if (v.includes('fluid') || v.includes('oil') || v.includes('lubric') || v.includes('յուղ') || v.includes('հեղուկ') || v.includes('масл') || v.includes('жидкост')) return 'fluids_oils';
  if (v.includes('engine') || v.includes('շարժիչ') || v.includes('двигат')) return 'engine';
  if (v.includes('susp') || v.includes('կախոց') || v.includes('подвес')) return 'suspension';
  if (v.includes('brak') || v.includes('արգել') || v.includes('тормоз')) return 'braking';
  if (v.includes('trans') || v.includes('փոխանց') || v.includes('трансмис')) return 'transmission';
  if (v.includes('elec') || v.includes('էլեկտր') || v.includes('электр')) return 'electrical';
  if (v.includes('filt') || v.includes('զտիչ') || v.includes('фильтр')) return 'filters';
  if (v.includes('cool') || v.includes('հովաց') || v.includes('охлаж')) return 'cooling';
  if (v.includes('body') || v.includes('թափք') || v.includes('кузов')) return 'body';
  if (v.includes('light') || v.includes('լուս') || v.includes('освещ')) return 'lighting';
  if (v.includes('inter') || v.includes('սրահ') || v.includes('салон')) return 'interior';
  if (v.includes('other') || v.includes('այլ') || v.includes('друг')) return 'other';
  return null;
}

function parseGrade(raw: string): PartGrade | null {
  const v = raw.trim().toLowerCase();
  if (v === 'oem' || v === 'original' || v.includes('օրիգինալ') || v.includes('оригинал')) {
    return 'oem';
  }
  if (v === 'aftermarket' || v === 'analog' || v.includes('անալոգ') || v.includes('аналог')) {
    return 'aftermarket';
  }
  return null;
}

function parseAvailability(raw: string): AvailabilityStatus | null {
  const v = raw.trim().toLowerCase();
  if (v === 'available' || v === 'in_stock' || v.includes('հասանելի է') || v.includes('в наличии')) {
    return 'available';
  }
  if (v === 'by_order' || v === 'order' || v.includes('պատվեր') || v.includes('под заказ')) {
    return 'by_order';
  }
  if (
    v === 'temporarily_unavailable' ||
    v === 'unavailable' ||
    v.includes('անհասանելի') ||
    v.includes('отсутств')
  ) {
    return 'temporarily_unavailable';
  }
  return null;
}

function parseCompatibility(raw: string): VehicleFitment[] {
  if (!raw.trim()) {
    return [
      {
        make: 'Toyota',
        model: 'Camry',
        years: '2015–2024',
        yearFrom: 2015,
        yearTo: 2024,
        engine: 'All',
      },
    ];
  }
  const segments = raw
    .split(/[;|]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 25);

  return segments.map((seg) => {
    const yearMatch = seg.match(/\(?\s*(\d{4})\s*[-–]\s*(\d{4})\s*\)?/);
    const yearFrom = yearMatch ? Number(yearMatch[1]) : 2015;
    const yearTo = yearMatch ? Number(yearMatch[2]) : 2024;
    const years = yearMatch ? `${yearFrom}–${yearTo}` : '2015–2024';

    const withoutYears = seg.replace(/\(?\s*\d{4}\s*[-–]\s*\d{4}\s*\)?/, '').trim();
    const parts = withoutYears.split(',').map((p) => p.trim());
    const makeModel = (parts[0] || 'Toyota Camry').split(/\s+/);
    const make = makeModel[0] || 'Toyota';
    const model = makeModel.slice(1).join(' ') || 'Camry';
    const engine = parts[1] || 'All';

    return { make, model, years, yearFrom, yearTo, engine };
  });
}

export async function parsePartsSpreadsheet(
  file: File,
  existingProducts: SparePart[]
): Promise<ImportParseResult> {
  const isCsv = file.name.toLowerCase().endsWith('.csv');
  const workbook = isCsv
    ? XLSX.read(await file.text(), { type: 'string' })
    : XLSX.read(await file.arrayBuffer(), { type: 'array' });
  const sheetName = workbook.SheetNames[0];
  if (!sheetName) {
    return {
      missingColumns: REQUIRED_COLUMNS,
      rows: [],
      duplicateSkusInFile: [],
      summary: { total: 0, validNew: 0, validUpdate: 0, errors: 0 },
    };
  }

  const sheet = workbook.Sheets[sheetName];
  const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' });

  if (rawRows.length === 0) {
    return {
      missingColumns: REQUIRED_COLUMNS,
      rows: [],
      duplicateSkusInFile: [],
      summary: { total: 0, validNew: 0, validUpdate: 0, errors: 0 },
    };
  }

  const firstRowHeaders = Object.keys(rawRows[0]).map(normalizeHeader);
  const missingColumns: string[] = [];
  if (!firstRowHeaders.some((h) => h === 'sku' || h === 'productcode' || h === 'code')) {
    missingColumns.push('sku');
  }
  if (!firstRowHeaders.some((h) => h === 'oemnumber' || h === 'oem')) {
    missingColumns.push('oemNumber');
  }
  if (!firstRowHeaders.some((h) => h === 'manufacturer' || h === 'brand')) {
    missingColumns.push('manufacturer');
  }
  if (!firstRowHeaders.some((h) => h === 'namehy' || h === 'nameen' || h === 'nameru' || h === 'name')) {
    missingColumns.push('name_hy / name_en');
  }

  const existingBySku = new Map<string, SparePart>();
  for (const p of existingProducts) {
    existingBySku.set(p.sku.trim().toUpperCase(), p);
  }

  const skuCounts = new Map<string, number>();
  for (const r of rawRows) {
    const sku = getField(r, 'sku', 'product_code', 'code').toUpperCase();
    if (sku) skuCounts.set(sku, (skuCounts.get(sku) || 0) + 1);
  }
  const duplicateSkusInFile = Array.from(skuCounts.entries())
    .filter(([, count]) => count > 1)
    .map(([sku]) => sku);

  const parsedRows: ParsedImportRow[] = rawRows.map((raw, idx) => {
    const rowNumber = idx + 2;
    const sku = getField(raw, 'sku', 'product_code', 'code');
    const oemNumber = getField(raw, 'oemNumber', 'oem_number', 'oem');
    const nameHy = getField(raw, 'name_hy', 'nameHy', 'name');
    const nameRu = getField(raw, 'name_ru', 'nameRu', 'name');
    const nameEn = getField(raw, 'name_en', 'nameEn', 'name');
    const manufacturer = getField(raw, 'manufacturer', 'brand');
    const categoryRaw = getField(raw, 'category');
    const gradeRaw = getField(raw, 'grade', 'type');
    const availabilityRaw = getField(raw, 'availability', 'status');
    const compatibilityRaw = getField(raw, 'compatibility', 'fitment');
    const crossRaw = getField(raw, 'crossNumbers', 'cross_numbers', 'cross');
    const descHy = getField(raw, 'shortDescription_hy', 'description_hy', 'short_hy');
    const descRu = getField(raw, 'shortDescription_ru', 'description_ru', 'short_ru');
    const descEn = getField(raw, 'shortDescription_en', 'description_en', 'short_en');
    const fullHy = getField(raw, 'fullDescription_hy', 'full_hy');
    const fullRu = getField(raw, 'fullDescription_ru', 'full_ru');
    const fullEn = getField(raw, 'fullDescription_en', 'full_en');
    const imagesRaw = getField(raw, 'images', 'image');

    const errors: string[] = [];
    if (!sku || sku.length < 2) errors.push('missing_sku');
    if (!oemNumber) errors.push('missing_oem');
    if (!manufacturer) errors.push('missing_manufacturer');
    if (!nameHy && !nameEn && !nameRu) errors.push('missing_name');
    if (sku && duplicateSkusInFile.includes(sku.toUpperCase())) {
      errors.push('duplicate_sku_in_file');
    }

    const parsedCat = parseCategory(categoryRaw || 'other');
    if (!parsedCat) errors.push('invalid_category');

    const parsedGrade = parseGrade(gradeRaw || 'aftermarket');
    if (!parsedGrade) errors.push('invalid_grade');

    const parsedAvail = parseAvailability(availabilityRaw || 'available');
    if (!parsedAvail) errors.push('invalid_availability');

    const category = parsedCat ?? 'other';
    const grade = parsedGrade ?? 'aftermarket';
    const availability = parsedAvail ?? 'available';

    const existingMatch = sku ? existingBySku.get(sku.toUpperCase()) : undefined;

    if (errors.length > 0) {
      return {
        rowNumber,
        sku,
        oemNumber,
        nameHy: nameHy || nameEn || nameRu,
        nameRu: nameRu || nameEn || nameHy,
        nameEn: nameEn || nameHy || nameRu,
        category,
        grade,
        manufacturer,
        availability,
        compatibilityRaw,
        action: 'error',
        errors,
      };
    }

    const fitment = parseCompatibility(compatibilityRaw);
    const images = imagesRaw
      .split(/[,|]/)
      .map((u) => u.trim())
      .filter((u) => u.startsWith('http://') || u.startsWith('https://') || u.startsWith('/'))
      .slice(0, 6);
    if (images.length === 0) {
      images.push(existingMatch?.images?.[0] || CATEGORY_IMAGES[category]);
    }

    const resolvedNameHy = nameHy || nameEn || nameRu;
    const resolvedNameRu = nameRu || nameEn || nameHy;
    const resolvedNameEn = nameEn || nameHy || nameRu;

    const partId = existingMatch
      ? existingMatch.id
      : sanitizeProductId(`cm-${sku.toLowerCase()}`);

    const part: SparePart = {
      id: partId,
      sku,
      oemNumber,
      crossNumbers: crossRaw
        ? crossRaw.split(/[,;|]/).map((s) => s.trim()).filter(Boolean).slice(0, 15)
        : existingMatch?.crossNumbers ?? [],
      name: { hy: resolvedNameHy, ru: resolvedNameRu, en: resolvedNameEn },
      shortDescription: {
        hy: descHy || descEn || descRu || `${manufacturer} — ${resolvedNameHy}`,
        ru: descRu || descEn || descHy || `${manufacturer} — ${resolvedNameRu}`,
        en: descEn || descHy || descRu || `${manufacturer} — ${resolvedNameEn}`,
      },
      fullDescription: {
        hy: fullHy || descHy || `${manufacturer} — ${resolvedNameHy}`,
        ru: fullRu || descRu || `${manufacturer} — ${resolvedNameRu}`,
        en: fullEn || descEn || `${manufacturer} — ${resolvedNameEn}`,
      },
      category,
      grade,
      manufacturer,
      originCountry: existingMatch?.originCountry ?? {
        hy: manufacturer,
        ru: manufacturer,
        en: manufacturer,
      },
      warranty: existingMatch?.warranty ?? {
        hy: '12 ամիս',
        ru: '12 месяцев',
        en: '12 Months',
      },
      availability,
      images,
      fitment,
      specs: existingMatch?.specs ?? [
        {
          label: { hy: 'OEM կոդ', ru: 'OEM-номер', en: 'OEM Number' },
          value: { hy: oemNumber, ru: oemNumber, en: oemNumber },
        },
      ],
      isFeatured: existingMatch?.isFeatured ?? false,
      isRecent: true,
      popularity: existingMatch?.popularity ?? 80,
    };

    return {
      rowNumber,
      sku,
      oemNumber,
      nameHy: resolvedNameHy,
      nameRu: resolvedNameRu,
      nameEn: resolvedNameEn,
      category,
      grade,
      manufacturer,
      availability,
      compatibilityRaw,
      action: existingMatch ? 'update' : 'create',
      errors: [],
      part,
      existingCreatedAt: existingMatch?.createdAt,
    };
  });

  return {
    missingColumns,
    rows: parsedRows,
    duplicateSkusInFile,
    summary: {
      total: parsedRows.length,
      validNew: parsedRows.filter((r) => r.action === 'create').length,
      validUpdate: parsedRows.filter((r) => r.action === 'update').length,
      errors: parsedRows.filter((r) => r.action === 'error').length,
    },
  };
}

export function exportProductsToXlsx(products: SparePart[], filename = 'carmagic-catalog.xlsx'): void {
  const rows = products.map((p) => ({
    sku: p.sku,
    oemNumber: p.oemNumber,
    crossNumbers: (p.crossNumbers || []).join(', '),
    name_hy: p.name.hy,
    name_ru: p.name.ru,
    name_en: p.name.en,
    category: p.category,
    grade: p.grade,
    manufacturer: p.manufacturer,
    availability: p.availability,
    compatibility: (p.fitment || [])
      .map((f) => `${f.make} ${f.model} (${f.years}), ${f.engine}`)
      .join('; '),
    shortDescription_hy: p.shortDescription.hy,
    shortDescription_ru: p.shortDescription.ru,
    shortDescription_en: p.shortDescription.en,
    fullDescription_hy: p.fullDescription.hy,
    fullDescription_ru: p.fullDescription.ru,
    fullDescription_en: p.fullDescription.en,
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'CarMagic Catalog');
  XLSX.writeFile(workbook, filename);
}

export function downloadImportTemplateXlsx(): void {
  const sampleRows = [
    {
      sku: 'CM-TOY-90915',
      oemNumber: '90915-YZZD4',
      crossNumbers: 'OX414D1, W712/83',
      name_hy: 'Շարժիչի յուղի զտիչ (Toyota Genuine)',
      name_ru: 'Масляный фильтр двигателя (Toyota Genuine)',
      name_en: 'Engine Oil Filter (Toyota Genuine)',
      category: 'filters',
      grade: 'oem',
      manufacturer: 'Toyota Genuine',
      availability: 'available',
      compatibility: 'Toyota Camry (2018-2024), 2.5L; Toyota RAV4 (2019-2024), 2.5L',
      shortDescription_hy: 'Օրիգինալ յուղի զտիչ Toyota բենզինային շարժիչների համար։',
      shortDescription_ru: 'Оригинальный масляный фильтр для бензиновых двигателей Toyota.',
      shortDescription_en: 'Genuine oil filter for Toyota petrol engines.',
      fullDescription_hy: 'Գործարանային յուղի զտիչ՝ նախատեսված պլանային տեխսպասարկման համար։',
      fullDescription_ru: 'Заводской фильтр для планового технического обслуживания.',
      fullDescription_en: 'Factory-grade spin-on oil filter for scheduled maintenance.',
    },
  ];
  const worksheet = XLSX.utils.json_to_sheet(sampleRows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Template');
  XLSX.writeFile(workbook, 'carmagic-import-template.xlsx');
}
