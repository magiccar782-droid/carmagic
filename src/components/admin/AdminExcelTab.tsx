import { ChangeEvent, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Upload,
} from 'lucide-react';
import {
  ALL_CATEGORIES,
  AvailabilityStatus,
  PartCategory,
  PartGrade,
  SparePart,
  StoreSettings,
} from '../../data/catalog';
import { useI18n } from '../../i18n/I18nContext';
import {
  downloadImportTemplateXlsx,
  exportProductsToXlsx,
  ImportParseResult,
  parsePartsSpreadsheet,
} from '../../services/excelService';
import { bulkUpsertProducts, saveStoreSettings } from '../../services/firestoreCatalog';

interface AdminExcelTabProps {
  products: SparePart[];
  storeSettings: StoreSettings;
}

export function AdminExcelTab({ products, storeSettings }: AdminExcelTabProps) {
  const { lang, t } = useI18n();

  const [parseResult, setParseResult] = useState<ImportParseResult | null>(null);
  const [selectedFileName, setSelectedFileName] = useState('');
  const [importing, setImporting] = useState(false);
  const [importSuccess, setImportSuccess] = useState('');
  const [importError, setImportError] = useState('');

  // Export filters
  const [expCategory, setExpCategory] = useState<'all' | PartCategory>('all');
  const [expGrade, setExpGrade] = useState<'all' | PartGrade>('all');
  const [expAvailability, setExpAvailability] = useState<'all' | AvailabilityStatus>('all');
  const [expQuery, setExpQuery] = useState('');

  const filteredForExport = useMemo(() => {
    const q = expQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (expCategory !== 'all' && p.category !== expCategory) return false;
      if (expGrade !== 'all' && p.grade !== expGrade) return false;
      if (expAvailability !== 'all' && p.availability !== expAvailability) return false;
      if (!q) return true;
      return [p.sku, p.oemNumber, p.manufacturer, p.name.hy, p.name.ru, p.name.en]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [products, expCategory, expGrade, expAvailability, expQuery]);

  const handleFileSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportSuccess('');
    setImportError('');
    setSelectedFileName(file.name);
    try {
      const result = await parsePartsSpreadsheet(file, products);
      setParseResult(result);
    } catch {
      setImportError(t.admin.errorAuthFailed);
      setParseResult(null);
    }
    e.target.value = '';
  };

  const handleConfirmImport = async () => {
    if (!parseResult || parseResult.missingColumns.length > 0) return;
    const validEntries = parseResult.rows
      .filter((r) => (r.action === 'create' || r.action === 'update') && r.part)
      .map((r) => ({
        part: r.part!,
        isNew: r.action === 'create',
        existingCreatedAt: r.existingCreatedAt,
      }));

    if (validEntries.length === 0) return;

    setImporting(true);
    setImportError('');
    setImportSuccess('');
    try {
      await bulkUpsertProducts(validEntries);
      if (!storeSettings.catalogInitialized) {
        await saveStoreSettings({ ...storeSettings, catalogInitialized: true });
      }
      setImportSuccess(t.admin.importSuccessMsg);
      setParseResult(null);
      setSelectedFileName('');
    } catch {
      setImportError(t.admin.errorAuthFailed);
    } finally {
      setImporting(false);
    }
  };

  const validImportCount = parseResult
    ? parseResult.summary.validNew + parseResult.summary.validUpdate
    : 0;

  return (
    <div className="space-y-8 min-w-0">
      {/* Import Card */}
      <div className="bg-[#1A1E24] border border-[#292E36] rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#FFFFFF] flex items-center gap-2">
              <Upload className="w-4 h-4 text-[#E32636]" />
              <span>{t.admin.excelImportTitle}</span>
            </h2>
            <p className="text-xs text-[#A5AAB2] mt-1">{t.admin.excelImportSub}</p>
          </div>

          <button
            type="button"
            onClick={downloadImportTemplateXlsx}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#14171C] hover:bg-[#222730] border border-[#292E36] rounded-lg shrink-0"
          >
            <Download className="w-3.5 h-3.5 text-[#E32636]" />
            <span>{t.admin.downloadTemplateBtn}</span>
          </button>
        </div>

        <label className="flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-[#292E36] hover:border-[#E32636]/60 rounded-xl bg-[#0B0D10] cursor-pointer transition-colors">
          <FileSpreadsheet className="w-7 h-7 text-[#E32636]" />
          <span className="text-sm font-medium text-[#FFFFFF]">
            {selectedFileName || t.admin.uploadFileLabel}
          </span>
          <span className="text-xs text-[#A5AAB2]">.XLSX / .XLS / .CSV</span>
          <input
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileSelect}
            className="sr-only"
          />
        </label>

        {importSuccess && (
          <div className="flex items-center gap-2 text-xs text-[#34D399] bg-[#34D399]/10 border border-[#34D399]/30 rounded-lg px-3 py-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{importSuccess}</span>
          </div>
        )}

        {importError && (
          <div className="text-xs text-[#FCA5A5] bg-[#E32636]/15 border border-[#E32636]/40 rounded-lg px-3 py-2.5">
            {importError}
          </div>
        )}

        {parseResult && (
          <div className="space-y-4 border-t border-[#292E36] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-base font-bold text-[#FFFFFF]">
                {t.admin.importPreviewTitle}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setParseResult(null);
                  setSelectedFileName('');
                }}
                className="text-xs text-[#A5AAB2] hover:text-[#FFFFFF] underline"
              >
                {t.admin.clearPreviewBtn}
              </button>
            </div>

            {parseResult.missingColumns.length > 0 && (
              <div className="flex items-start gap-2 text-xs text-[#FCA5A5] bg-[#E32636]/15 border border-[#E32636]/40 rounded-lg px-3.5 py-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">{t.admin.missingColumnsError} </span>
                  <span className="font-mono">{parseResult.missingColumns.join(', ')}</span>
                </div>
              </div>
            )}

            {parseResult.duplicateSkusInFile.length > 0 && (
              <div className="flex items-start gap-2 text-xs text-[#FBBF24] bg-[#F59E0B]/10 border border-[#F59E0B]/30 rounded-lg px-3.5 py-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">{t.admin.duplicateSkuWarning} </span>
                  <span className="font-mono">{parseResult.duplicateSkusInFile.join(', ')}</span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#14171C] border border-[#292E36] rounded-xl p-3">
                <div className="text-[11px] text-[#A5AAB2]">{t.admin.summaryTotal}</div>
                <div className="text-lg font-bold text-[#FFFFFF] tabular-nums">
                  {parseResult.summary.total}
                </div>
              </div>
              <div className="bg-[#14171C] border border-[#292E36] rounded-xl p-3">
                <div className="text-[11px] text-[#A5AAB2]">{t.admin.summaryNew}</div>
                <div className="text-lg font-bold text-[#34D399] tabular-nums">
                  {parseResult.summary.validNew}
                </div>
              </div>
              <div className="bg-[#14171C] border border-[#292E36] rounded-xl p-3">
                <div className="text-[11px] text-[#A5AAB2]">{t.admin.summaryUpdate}</div>
                <div className="text-lg font-bold text-[#60A5FA] tabular-nums">
                  {parseResult.summary.validUpdate}
                </div>
              </div>
              <div className="bg-[#14171C] border border-[#292E36] rounded-xl p-3">
                <div className="text-[11px] text-[#A5AAB2]">{t.admin.summaryErrors}</div>
                <div className="text-lg font-bold text-[#E32636] tabular-nums">
                  {parseResult.summary.errors}
                </div>
              </div>
            </div>

            {parseResult.rows.length > 0 && (
              <div className="overflow-x-auto border border-[#292E36] rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#14171C] text-[#A5AAB2] border-b border-[#292E36]">
                    <tr>
                      <th className="px-3 py-2">#</th>
                      <th className="px-3 py-2">Status</th>
                      <th className="px-3 py-2">SKU</th>
                      <th className="px-3 py-2">OEM</th>
                      <th className="px-3 py-2">Name</th>
                      <th className="px-3 py-2">Manufacturer</th>
                      <th className="px-3 py-2">Errors</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#292E36]">
                    {parseResult.rows.slice(0, 50).map((row) => {
                      const localizedName =
                        lang === 'hy'
                          ? row.nameHy
                          : lang === 'ru'
                            ? row.nameRu
                            : row.nameEn;
                      return (
                        <tr key={row.rowNumber} className="bg-[#0B0D10]">
                          <td className="px-3 py-2 font-mono text-[#A5AAB2]">{row.rowNumber}</td>
                          <td className="px-3 py-2">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                                row.action === 'create'
                                  ? 'bg-[#34D399]/15 text-[#34D399]'
                                  : row.action === 'update'
                                    ? 'bg-[#60A5FA]/15 text-[#60A5FA]'
                                    : 'bg-[#E32636]/20 text-[#FCA5A5]'
                              }`}
                            >
                              {row.action === 'create'
                                ? t.admin.actionCreate
                                : row.action === 'update'
                                  ? t.admin.actionUpdate
                                  : t.admin.actionError}
                            </span>
                          </td>
                          <td className="px-3 py-2 font-mono text-[#FFFFFF]">{row.sku || '—'}</td>
                          <td className="px-3 py-2 font-mono text-[#D1D5DB]">
                            {row.oemNumber || '—'}
                          </td>
                          <td className="px-3 py-2 text-[#D1D5DB]">{localizedName || '—'}</td>
                          <td className="px-3 py-2 text-[#D1D5DB]">{row.manufacturer || '—'}</td>
                          <td className="px-3 py-2 text-[#FCA5A5] font-mono">
                            {row.errors.join(', ') || '—'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <button
              type="button"
              disabled={
                importing ||
                validImportCount === 0 ||
                parseResult.missingColumns.length > 0
              }
              onClick={handleConfirmImport}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] disabled:opacity-50 rounded-lg transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {importing
                  ? t.admin.importingBtn
                  : `${t.admin.confirmImportBtn} (${validImportCount})`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Export Card */}
      <div className="bg-[#1A1E24] border border-[#292E36] rounded-2xl p-6 space-y-5">
        <div>
          <h2 className="font-display text-lg font-bold text-[#FFFFFF] flex items-center gap-2">
            <Download className="w-4 h-4 text-[#E32636]" />
            <span>{t.admin.excelExportTitle}</span>
          </h2>
          <p className="text-xs text-[#A5AAB2] mt-1">{t.admin.excelExportSub}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            value={expQuery}
            onChange={(e) => setExpQuery(e.target.value)}
            placeholder={t.admin.searchProductsPlaceholder}
            className="w-full px-3 py-2 text-xs bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636]"
          />
          <select
            value={expCategory}
            onChange={(e) => setExpCategory(e.target.value as 'all' | PartCategory)}
            className="w-full px-3 py-2 text-xs bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] focus:outline-none focus:border-[#E32636]"
          >
            <option value="all">{t.categories.all}</option>
            {ALL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {t.categories[c]}
              </option>
            ))}
          </select>
          <select
            value={expGrade}
            onChange={(e) => setExpGrade(e.target.value as 'all' | PartGrade)}
            className="w-full px-3 py-2 text-xs bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] focus:outline-none focus:border-[#E32636]"
          >
            <option value="all">{t.grades.all}</option>
            <option value="oem">{t.grades.oem}</option>
            <option value="aftermarket">{t.grades.aftermarket}</option>
          </select>
          <select
            value={expAvailability}
            onChange={(e) => setExpAvailability(e.target.value as 'all' | AvailabilityStatus)}
            className="w-full px-3 py-2 text-xs bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] focus:outline-none focus:border-[#E32636]"
          >
            <option value="all">{t.catalog.allAvailability}</option>
            <option value="available">{t.availability.available}</option>
            <option value="by_order">{t.availability.by_order}</option>
            <option value="temporarily_unavailable">
              {t.availability.temporarily_unavailable}
            </option>
          </select>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={products.length === 0}
            onClick={() => exportProductsToXlsx(products, 'carmagic-all-products.xlsx')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] disabled:opacity-50 rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>
              {t.admin.exportAllBtn} ({products.length})
            </span>
          </button>

          <button
            type="button"
            disabled={filteredForExport.length === 0}
            onClick={() =>
              exportProductsToXlsx(filteredForExport, 'carmagic-filtered-products.xlsx')
            }
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#14171C] hover:bg-[#222730] disabled:opacity-50 border border-[#292E36] rounded-lg transition-colors"
          >
            <Download className="w-4 h-4 text-[#E32636]" />
            <span>
              {t.admin.exportFilteredBtn} ({filteredForExport.length})
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
