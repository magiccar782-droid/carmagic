import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Database,
  Edit3,
  ExternalLink,
  ImagePlus,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import {
  ALL_CATEGORIES,
  AvailabilityStatus,
  BRAND_SHOWCASE,
  CATEGORY_IMAGES,
  isDemoPart,
  PartCategory,
  PartGrade,
  PartSpec,
  SEED_SPARE_PARTS,
  SparePart,
  StoreSettings,
  VEHICLE_MAKES,
  VehicleFitment,
} from '../../data/catalog';
import { useI18n } from '../../i18n/I18nContext';
import { formatTemplate } from '../../i18n/translations';
import { useRouter } from '../../router';
import {
  deleteProductFromFirestore,
  sanitizeProductId,
  saveProductToFirestore,
  saveStoreSettings,
  seedStarterCatalog,
} from '../../services/firestoreCatalog';
import { isValidImageInput } from '../../services/imageUtils';
import {
  deleteProductImageFromStorage,
  uploadProductImageToStorage,
} from '../../services/storageService';

interface AdminProductsTabProps {
  products: SparePart[];
  firestoreProductsCount: number;
  storeSettings: StoreSettings;
}

interface ProductFormState {
  editingId: string | null;
  sku: string;
  oemNumber: string;
  crossNumbersRaw: string;
  manufacturer: string;
  category: PartCategory;
  grade: PartGrade;
  availability: AvailabilityStatus;
  isFeatured: boolean;
  isRecent: boolean;
  nameHy: string;
  nameRu: string;
  nameEn: string;
  shortHy: string;
  shortRu: string;
  shortEn: string;
  fullHy: string;
  fullRu: string;
  fullEn: string;
  originHy: string;
  originRu: string;
  originEn: string;
  warrantyHy: string;
  warrantyRu: string;
  warrantyEn: string;
  images: string[];
  fitment: VehicleFitment[];
  specs: PartSpec[];
}

function createEmptyForm(): ProductFormState {
  return {
    editingId: null,
    sku: '',
    oemNumber: '',
    crossNumbersRaw: '',
    manufacturer: '',
    category: 'engine',
    grade: 'oem',
    availability: 'available',
    isFeatured: false,
    isRecent: true,
    nameHy: '',
    nameRu: '',
    nameEn: '',
    shortHy: '',
    shortRu: '',
    shortEn: '',
    fullHy: '',
    fullRu: '',
    fullEn: '',
    originHy: '',
    originRu: '',
    originEn: '',
    warrantyHy: '12 ամիս',
    warrantyRu: '12 месяцев',
    warrantyEn: '12 Months',
    images: [],
    fitment: [
      {
        make: 'Toyota',
        model: 'Camry',
        years: '2018–2024',
        yearFrom: 2018,
        yearTo: 2024,
        engine: '2.5L',
      },
    ],
    specs: [
      {
        label: { hy: 'ՕԵՄ կոդ', ru: 'OEM-номер', en: 'OEM Number' },
        value: { hy: '', ru: '', en: '' },
      },
    ],
  };
}

function parseYearsRange(yearsStr: string): { yearFrom: number; yearTo: number } {
  const m = yearsStr.match(/(\d{4})\D+(\d{4})/);
  if (m) {
    return { yearFrom: Number(m[1]), yearTo: Number(m[2]) };
  }
  const single = yearsStr.match(/(\d{4})/);
  if (single) {
    const yr = Number(single[1]);
    return { yearFrom: yr, yearTo: yr };
  }
  return { yearFrom: 2015, yearTo: 2024 };
}

export function AdminProductsTab({
  products,
  firestoreProductsCount,
  storeSettings,
}: AdminProductsTabProps) {
  const { lang, t } = useI18n();
  const { categories, carBrands } = useStore();
  const { navigate } = useRouter();
  const formRef = useRef<HTMLFormElement | null>(null);

  const [form, setForm] = useState<ProductFormState>(createEmptyForm);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploadingImages, setUploadingImages] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [syncProgress, setSyncProgress] = useState<{ done: number; total: number } | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<'all' | PartCategory>('all');
  const [filterGrade, setFilterGrade] = useState<'all' | PartGrade>('all');
  const [page, setPage] = useState(1);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, filterCategory, filterGrade]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (filterCategory !== 'all' && p.category !== filterCategory) return false;
      if (filterGrade !== 'all' && p.grade !== filterGrade) return false;
      if (!q) return true;
      const hay = [
        p.sku,
        p.oemNumber,
        p.manufacturer,
        p.name.hy,
        p.name.ru,
        p.name.en,
        ...(p.crossNumbers || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [products, searchQuery, filterCategory, filterGrade]);

  const ADMIN_PAGE_SIZE = 25;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ADMIN_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ADMIN_PAGE_SIZE;
    return filteredProducts.slice(start, start + ADMIN_PAGE_SIZE);
  }, [filteredProducts, safePage]);

  const startEditing = (part: SparePart) => {
    setFeedback(null);
    setForm({
      editingId: part.id,
      sku: part.sku,
      oemNumber: part.oemNumber,
      crossNumbersRaw: (part.crossNumbers || []).join(', '),
      manufacturer: part.manufacturer,
      category: part.category,
      grade: part.grade,
      availability: part.availability,
      isFeatured: Boolean(part.isFeatured),
      isRecent: Boolean(part.isRecent),
      nameHy: part.name.hy || '',
      nameRu: part.name.ru || '',
      nameEn: part.name.en || '',
      shortHy: part.shortDescription?.hy || '',
      shortRu: part.shortDescription?.ru || '',
      shortEn: part.shortDescription?.en || '',
      fullHy: part.fullDescription?.hy || '',
      fullRu: part.fullDescription?.ru || '',
      fullEn: part.fullDescription?.en || '',
      originHy: part.originCountry?.hy || '',
      originRu: part.originCountry?.ru || '',
      originEn: part.originCountry?.en || '',
      warrantyHy: part.warranty?.hy || '',
      warrantyRu: part.warranty?.ru || '',
      warrantyEn: part.warranty?.en || '',
      images: Array.isArray(part.images) ? [...part.images] : [],
      fitment:
        Array.isArray(part.fitment) && part.fitment.length > 0
          ? part.fitment.map((f) => ({ ...f }))
          : [
              {
                make: 'Toyota',
                model: 'Camry',
                years: '2018–2024',
                yearFrom: 2018,
                yearTo: 2024,
                engine: '2.5L',
              },
            ],
      specs:
        Array.isArray(part.specs) && part.specs.length > 0
          ? part.specs.map((s) => ({
              label: { ...s.label },
              value: { ...s.value },
            }))
          : [],
    });
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetForm = () => {
    setForm(createEmptyForm());
    setImageUrlInput('');
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!isValidImageInput(trimmed)) return;
    if (form.images.length >= 6) return;
    setForm((prev) => ({
      ...prev,
      images: prev.images.includes(trimmed) ? prev.images : [...prev.images, trimmed],
    }));
    setImageUrlInput('');
  };

  const handleImageFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setFeedback(null);
    const remainingSlots = Math.max(0, 6 - form.images.length);
    const chosen = Array.from(files).slice(0, remainingSlots);
    const targetProductId =
      form.editingId || sanitizeProductId(form.sku ? `cm-${form.sku.toLowerCase()}` : 'catalog');

    setUploadingImages(true);
    const uploadedUrls: string[] = [];
    try {
      for (const file of chosen) {
        const url = await uploadProductImageToStorage(file, targetProductId);
        uploadedUrls.push(url);
      }
      if (uploadedUrls.length > 0) {
        setForm((prev) => ({
          ...prev,
          images: [...prev.images, ...uploadedUrls].slice(0, 6),
        }));
      }
    } catch {
      setFeedback({ type: 'error', text: t.admin.errorAuthFailed });
    } finally {
      setUploadingImages(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (
      (!form.nameHy.trim() && !form.nameEn.trim() && !form.nameRu.trim()) ||
      !form.sku.trim() ||
      !form.oemNumber.trim() ||
      !form.manufacturer.trim()
    ) {
      setFeedback({ type: 'error', text: t.form.errorRequired });
      return;
    }

    const nameHy = form.nameHy.trim() || form.nameEn.trim() || form.nameRu.trim();
    const nameRu = form.nameRu.trim() || form.nameEn.trim() || nameHy;
    const nameEn = form.nameEn.trim() || nameHy;

    const shortHy =
      form.shortHy.trim() ||
      form.shortEn.trim() ||
      form.shortRu.trim() ||
      `${form.manufacturer.trim()} — ${nameHy}`;
    const shortRu =
      form.shortRu.trim() ||
      form.shortEn.trim() ||
      form.shortHy.trim() ||
      `${form.manufacturer.trim()} — ${nameRu}`;
    const shortEn =
      form.shortEn.trim() ||
      form.shortHy.trim() ||
      form.shortRu.trim() ||
      `${form.manufacturer.trim()} — ${nameEn}`;

    const fullHy = form.fullHy.trim() || shortHy;
    const fullRu = form.fullRu.trim() || shortRu;
    const fullEn = form.fullEn.trim() || shortEn;

    const fitment = form.fitment
      .filter((f) => f.make.trim() && f.model.trim())
      .map((f) => {
        const years = f.years.trim() || '2015–2024';
        const { yearFrom, yearTo } = parseYearsRange(years);
        return {
          make: f.make.trim(),
          model: f.model.trim(),
          years,
          yearFrom,
          yearTo,
          engine: f.engine.trim() || 'All',
        };
      });

    const specs = form.specs
      .filter((s) => s.label.hy.trim() || s.label.en.trim() || s.label.ru.trim())
      .map((s) => {
        const lblHy = s.label.hy.trim() || s.label.en.trim() || s.label.ru.trim();
        const valHy = s.value.hy.trim() || s.value.en.trim() || s.value.ru.trim() || '-';
        return {
          label: {
            hy: lblHy,
            ru: s.label.ru.trim() || lblHy,
            en: s.label.en.trim() || lblHy,
          },
          value: {
            hy: valHy,
            ru: s.value.ru.trim() || valHy,
            en: s.value.en.trim() || valHy,
          },
        };
      });

    const id = form.editingId || sanitizeProductId(`cm-${form.sku.toLowerCase()}`);
    const existing = products.find((p) => p.id === id);

    const payload: SparePart = {
      id,
      sku: form.sku.trim(),
      oemNumber: form.oemNumber.trim(),
      crossNumbers: form.crossNumbersRaw
        .split(/[,;|]/)
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 15),
      name: { hy: nameHy, ru: nameRu, en: nameEn },
      shortDescription: { hy: shortHy, ru: shortRu, en: shortEn },
      fullDescription: { hy: fullHy, ru: fullRu, en: fullEn },
      category: form.category,
      grade: form.grade,
      manufacturer: form.manufacturer.trim(),
      originCountry: {
        hy: form.originHy.trim() || form.manufacturer.trim(),
        ru: form.originRu.trim() || form.originHy.trim() || form.manufacturer.trim(),
        en: form.originEn.trim() || form.originHy.trim() || form.manufacturer.trim(),
      },
      warranty: {
        hy: form.warrantyHy.trim() || '12 ամիս',
        ru: form.warrantyRu.trim() || '12 месяцев',
        en: form.warrantyEn.trim() || '12 Months',
      },
      availability: form.availability,
      images:
        form.images.length > 0 ? form.images.slice(0, 6) : [CATEGORY_IMAGES[form.category]],
      fitment:
        fitment.length > 0
          ? fitment
          : [
              {
                make: 'Toyota',
                model: 'Camry',
                years: '2015–2024',
                yearFrom: 2015,
                yearTo: 2024,
                engine: 'All',
              },
            ],
      specs,
      isFeatured: form.isFeatured,
      isRecent: form.isRecent,
      popularity: existing?.popularity ?? 85,
      createdAt: existing?.createdAt,
    };

    setSubmitting(true);
    try {
      if (form.editingId && !storeSettings.catalogInitialized && firestoreProductsCount === 0) {
        await seedStarterCatalog(storeSettings);
      }
      await saveProductToFirestore(payload, !form.editingId);
      if (!storeSettings.catalogInitialized) {
        await saveStoreSettings({ ...storeSettings, catalogInitialized: true });
      }
      setFeedback({ type: 'success', text: t.admin.partSavedMsg });
      resetForm();
    } catch {
      setFeedback({ type: 'error', text: t.admin.errorAuthFailed });
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickAvailability = async (part: SparePart, nextStatus: AvailabilityStatus) => {
    setUpdatingId(part.id);
    setFeedback(null);
    try {
      if (!storeSettings.catalogInitialized && firestoreProductsCount === 0) {
        await seedStarterCatalog(storeSettings);
      }
      await saveProductToFirestore({ ...part, availability: nextStatus }, false);
    } catch {
      setFeedback({ type: 'error', text: t.admin.errorAuthFailed });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setUpdatingId(id);
    setFeedback(null);
    try {
      if (!storeSettings.catalogInitialized && firestoreProductsCount === 0) {
        await seedStarterCatalog(storeSettings);
      }
      await deleteProductFromFirestore(id);
      if (form.editingId === id) resetForm();
      setConfirmDeleteId(null);
      setFeedback({ type: 'success', text: t.admin.partDeletedMsg });
    } catch {
      setFeedback({ type: 'error', text: t.admin.errorAuthFailed });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSeedCatalog = async () => {
    setSeeding(true);
    setSyncProgress({ done: 0, total: SEED_SPARE_PARTS.length });
    setFeedback(null);
    try {
      await seedStarterCatalog(storeSettings, (done, total) => {
        setSyncProgress({ done, total });
      });
      setFeedback({ type: 'success', text: t.admin.partSavedMsg });
    } catch {
      setFeedback({ type: 'error', text: t.admin.errorAuthFailed });
    } finally {
      setSeeding(false);
      setSyncProgress(null);
    }
  };

  const needsCatalogSync =
    firestoreProductsCount < SEED_SPARE_PARTS.length ||
    categories.length < ALL_CATEGORIES.length ||
    carBrands.length < BRAND_SHOWCASE.length;

  const inputClass =
    'w-full min-w-0 px-3 py-2 text-sm bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636]';

  return (
    <div className="space-y-8 min-w-0">
      {needsCatalogSync && (
        <div className="bg-[#14171C] border border-[#E32636]/40 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Database className="w-5 h-5 text-[#E32636] shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm text-[#D1D5DB]">
              <div>{t.admin.syncCatalogBannerText}</div>
              {syncProgress && syncProgress.total > 0 && (
                <div className="font-mono text-xs text-[#FBBF24]">
                  {formatTemplate(t.admin.syncProgressLabel, {
                    done: String(syncProgress.done),
                    total: String(syncProgress.total),
                  })}
                </div>
              )}
            </div>
          </div>
          <button
            type="button"
            disabled={seeding}
            onClick={handleSeedCatalog}
            className="px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] disabled:opacity-60 rounded-lg transition-colors shrink-0"
          >
            {seeding ? t.admin.seedingBtn : t.admin.seedCatalogBtn}
          </button>
        </div>
      )}

      {/* Add / Edit Product Form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="bg-[#1A1E24] border border-[#292E36] rounded-2xl p-6 space-y-6"
      >
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h2 className="font-display text-lg font-bold text-[#FFFFFF] flex items-center gap-2">
            {form.editingId ? (
              <Edit3 className="w-4 h-4 text-[#E32636]" />
            ) : (
              <Plus className="w-4 h-4 text-[#E32636]" />
            )}
            <span>{form.editingId ? t.admin.editPartTitle : t.admin.addPartTitle}</span>
          </h2>

          {form.editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-3 py-1.5 text-xs font-medium text-[#D1D5DB] hover:text-[#FFFFFF] bg-[#0B0D10] border border-[#292E36] rounded-lg"
            >
              {t.admin.cancelEditBtn}
            </button>
          )}
        </div>

        {feedback && (
          <div
            className={`text-xs rounded-lg px-3 py-2.5 border ${
              feedback.type === 'success'
                ? 'text-[#34D399] bg-[#34D399]/10 border-[#34D399]/30'
                : 'text-[#FCA5A5] bg-[#E32636]/15 border-[#E32636]/40'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Core Codes & Categorization */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.skuLabel}</label>
            <input
              type="text"
              required
              value={form.sku}
              onChange={(e) => setForm((p) => ({ ...p, sku: e.target.value }))}
              placeholder="CM-TOY-04465"
              className={`${inputClass} font-mono`}
            />
          </div>
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.oemLabel}</label>
            <input
              type="text"
              required
              value={form.oemNumber}
              onChange={(e) => setForm((p) => ({ ...p, oemNumber: e.target.value }))}
              placeholder="04465-33471"
              className={`${inputClass} font-mono`}
            />
          </div>
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">
              {t.admin.manufacturerLabel}
            </label>
            <input
              type="text"
              required
              value={form.manufacturer}
              onChange={(e) => setForm((p) => ({ ...p, manufacturer: e.target.value }))}
              placeholder="Toyota Genuine / Brembo"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">
              {t.admin.crossNumbersLabel}
            </label>
            <input
              type="text"
              value={form.crossNumbersRaw}
              onChange={(e) => setForm((p) => ({ ...p, crossNumbersRaw: e.target.value }))}
              placeholder="D1293, GDB3426"
              className={`${inputClass} font-mono`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.categoryLabel}</label>
            <select
              value={form.category}
              onChange={(e) =>
                setForm((p) => ({ ...p, category: e.target.value as PartCategory }))
              }
              className={inputClass}
            >
              {ALL_CATEGORIES.map((c) => {
                const customCat = categories.find((item) => item.id === c);
                return (
                  <option key={c} value={c}>
                    {customCat?.name[lang] || t.categories[c]}
                  </option>
                );
              })}
            </select>
          </div>
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.gradeLabel}</label>
            <select
              value={form.grade}
              onChange={(e) => setForm((p) => ({ ...p, grade: e.target.value as PartGrade }))}
              className={inputClass}
            >
              <option value="oem">{t.grades.oem}</option>
              <option value="aftermarket">{t.grades.aftermarket}</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">
              {t.admin.availabilityLabel}
            </label>
            <select
              value={form.availability}
              onChange={(e) =>
                setForm((p) => ({ ...p, availability: e.target.value as AvailabilityStatus }))
              }
              className={inputClass}
            >
              <option value="available">{t.availability.available}</option>
              <option value="by_order">{t.availability.by_order}</option>
              <option value="temporarily_unavailable">
                {t.availability.temporarily_unavailable}
              </option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <label className="inline-flex items-center gap-2 text-xs text-[#D1D5DB] cursor-pointer">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => setForm((p) => ({ ...p, isFeatured: e.target.checked }))}
              className="w-4 h-4 rounded accent-[#E32636]"
            />
            <span>{t.admin.featuredLabel}</span>
          </label>
          <label className="inline-flex items-center gap-2 text-xs text-[#D1D5DB] cursor-pointer">
            <input
              type="checkbox"
              checked={form.isRecent}
              onChange={(e) => setForm((p) => ({ ...p, isRecent: e.target.checked }))}
              className="w-4 h-4 rounded accent-[#E32636]"
            />
            <span>{t.admin.recentLabel}</span>
          </label>
        </div>

        {/* Multilingual Names */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.partNameHyLabel}</label>
            <input
              type="text"
              value={form.nameHy}
              onChange={(e) => setForm((p) => ({ ...p, nameHy: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.partNameRuLabel}</label>
            <input
              type="text"
              value={form.nameRu}
              onChange={(e) => setForm((p) => ({ ...p, nameRu: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.partNameEnLabel}</label>
            <input
              type="text"
              value={form.nameEn}
              onChange={(e) => setForm((p) => ({ ...p, nameEn: e.target.value }))}
              className={inputClass}
            />
          </div>
        </div>

        {/* Multilingual Short Descriptions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.shortDescHyLabel}</label>
            <textarea
              rows={2}
              value={form.shortHy}
              onChange={(e) => setForm((p) => ({ ...p, shortHy: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.shortDescRuLabel}</label>
            <textarea
              rows={2}
              value={form.shortRu}
              onChange={(e) => setForm((p) => ({ ...p, shortRu: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.shortDescEnLabel}</label>
            <textarea
              rows={2}
              value={form.shortEn}
              onChange={(e) => setForm((p) => ({ ...p, shortEn: e.target.value }))}
              className={inputClass}
            />
          </div>
        </div>

        {/* Multilingual Full Descriptions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.fullDescHyLabel}</label>
            <textarea
              rows={3}
              value={form.fullHy}
              onChange={(e) => setForm((p) => ({ ...p, fullHy: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.fullDescRuLabel}</label>
            <textarea
              rows={3}
              value={form.fullRu}
              onChange={(e) => setForm((p) => ({ ...p, fullRu: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.fullDescEnLabel}</label>
            <textarea
              rows={3}
              value={form.fullEn}
              onChange={(e) => setForm((p) => ({ ...p, fullEn: e.target.value }))}
              className={inputClass}
            />
          </div>
        </div>

        {/* Origin & Warranty */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs text-[#A5AAB2]">{t.admin.originLabel}</label>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                placeholder="HY"
                value={form.originHy}
                onChange={(e) => setForm((p) => ({ ...p, originHy: e.target.value }))}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="RU"
                value={form.originRu}
                onChange={(e) => setForm((p) => ({ ...p, originRu: e.target.value }))}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="EN"
                value={form.originEn}
                onChange={(e) => setForm((p) => ({ ...p, originEn: e.target.value }))}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs text-[#A5AAB2]">{t.admin.warrantyLabel}</label>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                placeholder="HY"
                value={form.warrantyHy}
                onChange={(e) => setForm((p) => ({ ...p, warrantyHy: e.target.value }))}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="RU"
                value={form.warrantyRu}
                onChange={(e) => setForm((p) => ({ ...p, warrantyRu: e.target.value }))}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="EN"
                value={form.warrantyEn}
                onChange={(e) => setForm((p) => ({ ...p, warrantyEn: e.target.value }))}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Multiple Images */}
        <div className="border-t border-[#292E36] pt-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-[#FFFFFF] flex items-center gap-2">
              <ImagePlus className="w-4 h-4 text-[#E32636]" />
              <span>{t.admin.imagesSectionTitle}</span>
              <span className="text-xs font-mono text-[#A5AAB2]">({form.images.length}/6)</span>
            </h3>

            <label className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] bg-[#14171C] hover:bg-[#222730] border border-[#292E36] rounded-lg cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5 text-[#E32636]" />
              <span>{uploadingImages ? '...' : t.admin.uploadImagesBtn}</span>
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={uploadingImages || form.images.length >= 6}
                onChange={handleImageFileUpload}
                className="sr-only"
              />
            </label>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              value={imageUrlInput}
              onChange={(e) => setImageUrlInput(e.target.value)}
              placeholder={t.admin.addImageUrlPlaceholder}
              className={inputClass}
            />
            <button
              type="button"
              onClick={handleAddImageUrl}
              disabled={!imageUrlInput.trim() || form.images.length >= 6}
              className="px-4 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#14171C] hover:bg-[#222730] disabled:opacity-50 border border-[#292E36] rounded-lg shrink-0"
            >
              {t.admin.addImageUrlBtn}
            </button>
          </div>

          {form.images.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-1">
              {form.images.map((imgSrc, idx) => (
                <div
                  key={`${imgSrc.slice(0, 32)}-${idx}`}
                  className="relative group aspect-[4/3] rounded-lg overflow-hidden bg-[#0B0D10] border border-[#292E36]"
                >
                  <img src={imgSrc} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[#0B0D10]/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                    {idx > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setForm((p) => {
                            const next = [...p.images];
                            const [picked] = next.splice(idx, 1);
                            return { ...p, images: [picked, ...next] };
                          })
                        }
                        title="Make Primary"
                        className="p-1.5 rounded bg-[#14171C] text-[#FFFFFF] hover:text-[#34D399]"
                      >
                        <Star className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        void deleteProductImageFromStorage(imgSrc);
                        setForm((p) => ({
                          ...p,
                          images: p.images.filter((_, i) => i !== idx),
                        }));
                      }}
                      title="Remove"
                      className="p-1.5 rounded bg-[#E32636] text-[#FFFFFF]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Compatible Vehicles (Fitment) */}
        <div className="border-t border-[#292E36] pt-5 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-[#FFFFFF]">{t.admin.fitmentSectionTitle}</h3>
            <button
              type="button"
              onClick={() =>
                setForm((p) => ({
                  ...p,
                  fitment: [
                    ...p.fitment,
                    {
                      make: 'Toyota',
                      model: '',
                      years: '2018–2024',
                      yearFrom: 2018,
                      yearTo: 2024,
                      engine: '2.0L',
                    },
                  ],
                }))
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] bg-[#14171C] hover:bg-[#222730] border border-[#292E36] rounded-lg"
            >
              <Plus className="w-3.5 h-3.5 text-[#E32636]" />
              <span>{t.admin.addFitmentBtn}</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {form.fitment.map((fit, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end bg-[#14171C] border border-[#292E36] rounded-xl p-3"
              >
                <div className="sm:col-span-3">
                  <label className="block text-[11px] text-[#A5AAB2] mb-1">{t.admin.makeLabel}</label>
                  <input
                    type="text"
                    list="carmagic-makes-list"
                    value={fit.make}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((p) => ({
                        ...p,
                        fitment: p.fitment.map((item, i) =>
                          i === idx ? { ...item, make: val } : item
                        ),
                      }));
                    }}
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-[11px] text-[#A5AAB2] mb-1">
                    {t.admin.modelLabel}
                  </label>
                  <input
                    type="text"
                    value={fit.model}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((p) => ({
                        ...p,
                        fitment: p.fitment.map((item, i) =>
                          i === idx ? { ...item, model: val } : item
                        ),
                      }));
                    }}
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-[11px] text-[#A5AAB2] mb-1">
                    {t.admin.yearsLabel}
                  </label>
                  <input
                    type="text"
                    value={fit.years}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((p) => ({
                        ...p,
                        fitment: p.fitment.map((item, i) =>
                          i === idx ? { ...item, years: val } : item
                        ),
                      }));
                    }}
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] text-[#A5AAB2] mb-1">
                    {t.admin.engineLabel}
                  </label>
                  <input
                    type="text"
                    value={fit.engine}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((p) => ({
                        ...p,
                        fitment: p.fitment.map((item, i) =>
                          i === idx ? { ...item, engine: val } : item
                        ),
                      }));
                    }}
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    disabled={form.fitment.length <= 1}
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        fitment: p.fitment.filter((_, i) => i !== idx),
                      }))
                    }
                    className="p-2 rounded-lg text-[#FCA5A5] hover:bg-[#E32636]/20 disabled:opacity-30"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            <datalist id="carmagic-makes-list">
              {Array.from(
                new Set([...carBrands.map((b) => b.name), ...Object.keys(VEHICLE_MAKES)])
              ).map((make) => (
                <option key={make} value={make} />
              ))}
            </datalist>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="border-t border-[#292E36] pt-5 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-[#FFFFFF]">{t.admin.specsSectionTitle}</h3>
            <button
              type="button"
              onClick={() =>
                setForm((p) => ({
                  ...p,
                  specs: [
                    ...p.specs,
                    { label: { hy: '', ru: '', en: '' }, value: { hy: '', ru: '', en: '' } },
                  ],
                }))
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] bg-[#14171C] hover:bg-[#222730] border border-[#292E36] rounded-lg"
            >
              <Plus className="w-3.5 h-3.5 text-[#E32636]" />
              <span>{t.admin.addSpecBtn}</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {form.specs.map((spec, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center bg-[#14171C] border border-[#292E36] rounded-xl p-3"
              >
                <div className="sm:col-span-5 grid grid-cols-3 gap-1.5">
                  <input
                    type="text"
                    placeholder={`${t.admin.specLabelPlaceholder} (HY)`}
                    value={spec.label.hy}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((p) => ({
                        ...p,
                        specs: p.specs.map((item, i) =>
                          i === idx ? { ...item, label: { ...item.label, hy: val } } : item
                        ),
                      }));
                    }}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="RU"
                    value={spec.label.ru}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((p) => ({
                        ...p,
                        specs: p.specs.map((item, i) =>
                          i === idx ? { ...item, label: { ...item.label, ru: val } } : item
                        ),
                      }));
                    }}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="EN"
                    value={spec.label.en}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((p) => ({
                        ...p,
                        specs: p.specs.map((item, i) =>
                          i === idx ? { ...item, label: { ...item.label, en: val } } : item
                        ),
                      }));
                    }}
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-6 grid grid-cols-3 gap-1.5">
                  <input
                    type="text"
                    placeholder={`${t.admin.specValuePlaceholder} (HY)`}
                    value={spec.value.hy}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((p) => ({
                        ...p,
                        specs: p.specs.map((item, i) =>
                          i === idx ? { ...item, value: { ...item.value, hy: val } } : item
                        ),
                      }));
                    }}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="RU"
                    value={spec.value.ru}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((p) => ({
                        ...p,
                        specs: p.specs.map((item, i) =>
                          i === idx ? { ...item, value: { ...item.value, ru: val } } : item
                        ),
                      }));
                    }}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="EN"
                    value={spec.value.en}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((p) => ({
                        ...p,
                        specs: p.specs.map((item, i) =>
                          i === idx ? { ...item, value: { ...item.value, en: val } } : item
                        ),
                      }));
                    }}
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        specs: p.specs.filter((_, i) => i !== idx),
                      }))
                    }
                    className="p-2 rounded-lg text-[#FCA5A5] hover:bg-[#E32636]/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] disabled:opacity-60 rounded-lg transition-colors"
          >
            <Check className="w-4 h-4" />
            <span>{t.admin.savePartBtn}</span>
          </button>
          {form.editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-5 py-2.5 text-sm font-medium text-[#D1D5DB] hover:text-[#FFFFFF] bg-[#0B0D10] border border-[#292E36] rounded-lg"
            >
              {t.admin.cancelEditBtn}
            </button>
          )}
        </div>
      </form>

      {/* Catalog Product List */}
      <div className="bg-[#1A1E24] border border-[#292E36] rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-[#292E36] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-display text-base font-bold text-[#FFFFFF]">
            {t.admin.productsListTitle} ({filteredProducts.length})
          </h3>
          <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.admin.searchProductsPlaceholder}
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636]"
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value as 'all' | PartCategory)}
              className="px-3 py-2 text-xs bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] focus:outline-none focus:border-[#E32636]"
            >
              <option value="all">{t.categories.all}</option>
              {ALL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {t.categories[c]}
                </option>
              ))}
            </select>
            <select
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value as 'all' | PartGrade)}
              className="px-3 py-2 text-xs bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] focus:outline-none focus:border-[#E32636]"
            >
              <option value="all">{t.grades.all}</option>
              <option value="oem">{t.grades.oem}</option>
              <option value="aftermarket">{t.grades.aftermarket}</option>
            </select>
          </div>
        </div>

        <div className="px-5 py-3 bg-[#14171C]/70 border-b border-[#292E36] text-xs text-[#FDE68A]">
          {t.admin.demoHintBanner}
        </div>

        <div className="divide-y divide-[#292E36]">
          {paginatedProducts.map((part) => (
            <div
              key={part.id}
              className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs"
            >
              <div className="flex items-start gap-3 min-w-0">
                <img
                  src={part.images?.[0] || CATEGORY_IMAGES[part.category]}
                  alt={part.name[lang]}
                  loading="lazy"
                  decoding="async"
                  className="w-14 h-12 rounded-lg object-cover bg-[#0B0D10] border border-[#292E36] shrink-0"
                />
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="font-display text-sm font-semibold text-[#FFFFFF] truncate">
                      {part.name[lang]}
                    </span>
                    {isDemoPart(part.id) && (
                      <span className="text-[10px] font-semibold text-[#FBBF24] bg-[#FBBF24]/10 border border-[#FBBF24]/30 px-1.5 py-0.5 rounded shrink-0">
                        {t.catalog.demoBadge}
                      </span>
                    )}
                  </div>
                  <div className="text-[#A5AAB2] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="font-mono text-[#D1D5DB]">{part.sku}</span>
                    <span>·</span>
                    <span className="font-mono">OEM: {part.oemNumber}</span>
                    <span>·</span>
                    <span>{part.manufacturer}</span>
                    <span>·</span>
                    <span>{t.categories[part.category]}</span>
                    <span>·</span>
                    <span>{t.grades[part.grade]}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <select
                  value={part.availability}
                  disabled={updatingId === part.id}
                  onChange={(e) =>
                    handleQuickAvailability(part, e.target.value as AvailabilityStatus)
                  }
                  className="px-2.5 py-1.5 text-xs bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] focus:outline-none focus:border-[#E32636]"
                >
                  <option value="available">{t.availability.available}</option>
                  <option value="by_order">{t.availability.by_order}</option>
                  <option value="temporarily_unavailable">
                    {t.availability.temporarily_unavailable}
                  </option>
                </select>

                <button
                  type="button"
                  onClick={() => startEditing(part)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#FFFFFF] bg-[#14171C] hover:bg-[#222730] border border-[#292E36] rounded-lg transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5 text-[#E32636]" />
                  <span>{t.admin.editPartBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate(`/parts/${part.id}`)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#D1D5DB] hover:text-[#FFFFFF] bg-[#14171C] border border-[#292E36] rounded-lg"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                {confirmDeleteId === part.id ? (
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      disabled={updatingId === part.id}
                      onClick={() => handleDelete(part.id)}
                      className="px-2.5 py-1.5 text-xs font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg"
                    >
                      {t.admin.confirmDeletePart}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2 py-1.5 text-xs text-[#A5AAB2] hover:text-[#FFFFFF]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(part.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#FCA5A5] hover:text-[#FFFFFF] bg-[#E32636]/15 hover:bg-[#E32636] rounded-lg transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.admin.deletePartBtn}</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="px-5 py-4 border-t border-[#292E36] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="text-[#A5AAB2] tabular-nums">
              {t.catalog.pageLabel} <strong className="text-[#FFFFFF]">{safePage}</strong>{' '}
              {t.catalog.ofLabel} <strong className="text-[#FFFFFF]">{totalPages}</strong> (
              {filteredProducts.length})
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#D1D5DB] hover:text-[#FFFFFF] disabled:opacity-40"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>{t.catalog.prevPageBtn}</span>
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#D1D5DB] hover:text-[#FFFFFF] disabled:opacity-40"
              >
                <span>{t.catalog.nextPageBtn}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
