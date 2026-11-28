import { FormEvent, useMemo, useState } from 'react';
import { Car, Check, Edit3, FolderTree, Plus, Search, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CarBrandRecord, CategoryRecord, CATEGORY_IMAGES } from '../../data/catalog';
import { useI18n } from '../../i18n/I18nContext';
import {
  deleteCarBrandFromFirestore,
  sanitizeProductId,
  saveCarBrandToFirestore,
  saveCategoryToFirestore,
} from '../../services/firestoreCatalog';

export function AdminTaxonomyTab() {
  const { lang, t } = useI18n();
  const { categories, carBrands } = useStore();

  // Category Edit State
  const [editingCat, setEditingCat] = useState<CategoryRecord | null>(null);
  const [catSaving, setCatSaving] = useState(false);
  const [catFeedback, setCatFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  // Brand Add / Edit State
  const [editingBrandId, setEditingBrandId] = useState<string | null>(null);
  const [brandName, setBrandName] = useState('');
  const [brandCountryHy, setBrandCountryHy] = useState('');
  const [brandCountryRu, setBrandCountryRu] = useState('');
  const [brandCountryEn, setBrandCountryEn] = useState('');
  const [brandModelsRaw, setBrandModelsRaw] = useState('');
  const [brandSaving, setBrandSaving] = useState(false);
  const [confirmDeleteBrandId, setConfirmDeleteBrandId] = useState<string | null>(null);
  const [brandSearch, setBrandSearch] = useState('');
  const [brandFeedback, setBrandFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const filteredBrands = useMemo(() => {
    const q = brandSearch.trim().toLowerCase();
    if (!q) return carBrands;
    return carBrands.filter((brand) =>
      [
        brand.name,
        brand.country.hy,
        brand.country.ru,
        brand.country.en,
        ...(brand.popularModels || []),
      ]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [carBrands, brandSearch]);

  const inputClass =
    'w-full min-w-0 px-3 py-2 text-sm bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636]';

  const handleSaveCategory = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingCat) return;
    setCatFeedback(null);
    if (!editingCat.name.hy.trim() && !editingCat.name.en.trim() && !editingCat.name.ru.trim()) {
      setCatFeedback({ type: 'error', text: t.form.errorRequired });
      return;
    }

    setCatSaving(true);
    try {
      await saveCategoryToFirestore(editingCat);
      setCatFeedback({ type: 'success', text: t.admin.categorySavedMsg });
      setEditingCat(null);
    } catch {
      setCatFeedback({ type: 'error', text: t.admin.errorAuthFailed });
    } finally {
      setCatSaving(false);
    }
  };

  const resetBrandForm = () => {
    setEditingBrandId(null);
    setBrandName('');
    setBrandCountryHy('');
    setBrandCountryRu('');
    setBrandCountryEn('');
    setBrandModelsRaw('');
  };

  const startEditBrand = (brand: CarBrandRecord) => {
    setBrandFeedback(null);
    setEditingBrandId(brand.id);
    setBrandName(brand.name);
    setBrandCountryHy(brand.country.hy || '');
    setBrandCountryRu(brand.country.ru || '');
    setBrandCountryEn(brand.country.en || '');
    setBrandModelsRaw((brand.popularModels || []).join(', '));
  };

  const handleSaveBrand = async (e: FormEvent) => {
    e.preventDefault();
    setBrandFeedback(null);
    const trimmedName = brandName.trim();
    const models = brandModelsRaw
      .split(/[,;|]/)
      .map((m) => m.trim())
      .filter(Boolean)
      .slice(0, 30);

    if (!trimmedName || models.length === 0) {
      setBrandFeedback({ type: 'error', text: t.form.errorRequired });
      return;
    }

    const countryHy = brandCountryHy.trim() || brandCountryEn.trim() || brandCountryRu.trim() || trimmedName;
    const countryRu = brandCountryRu.trim() || brandCountryEn.trim() || countryHy;
    const countryEn = brandCountryEn.trim() || countryHy;

    const record: CarBrandRecord = {
      id: editingBrandId || sanitizeProductId(trimmedName.toLowerCase()),
      name: trimmedName,
      country: { hy: countryHy, ru: countryRu, en: countryEn },
      popularModels: models,
    };

    setBrandSaving(true);
    try {
      await saveCarBrandToFirestore(record);
      setBrandFeedback({ type: 'success', text: t.admin.brandSavedMsg });
      resetBrandForm();
    } catch {
      setBrandFeedback({ type: 'error', text: t.admin.errorAuthFailed });
    } finally {
      setBrandSaving(false);
    }
  };

  const handleDeleteBrand = async (brandId: string) => {
    setBrandSaving(true);
    setBrandFeedback(null);
    try {
      await deleteCarBrandFromFirestore(brandId);
      if (editingBrandId === brandId) resetBrandForm();
      setConfirmDeleteBrandId(null);
      setBrandFeedback({ type: 'success', text: t.admin.brandDeletedMsg });
    } catch {
      setBrandFeedback({ type: 'error', text: t.admin.errorAuthFailed });
    } finally {
      setBrandSaving(false);
    }
  };

  return (
    <div className="space-y-8 min-w-0">
      {/* 1. Compatible Car Brands Management */}
      <div className="bg-[#1A1E24] border border-[#292E36] rounded-2xl p-6 space-y-6">
        <div>
          <h2 className="font-display text-lg font-bold text-[#FFFFFF] flex items-center gap-2">
            <Car className="w-4 h-4 text-[#E32636]" />
            <span>{t.admin.brandsSectionTitle}</span>
          </h2>
          <p className="text-xs text-[#A5AAB2] mt-1">{t.admin.brandsSectionSub}</p>
        </div>

        {brandFeedback && (
          <div
            className={`text-xs rounded-lg px-3 py-2.5 border ${
              brandFeedback.type === 'success'
                ? 'text-[#34D399] bg-[#34D399]/10 border-[#34D399]/30'
                : 'text-[#FCA5A5] bg-[#E32636]/15 border-[#E32636]/40'
            }`}
          >
            {brandFeedback.text}
          </div>
        )}

        <form
          onSubmit={handleSaveBrand}
          className="bg-[#14171C] border border-[#292E36] rounded-xl p-4 sm:p-5 space-y-4"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-[#FFFFFF] flex items-center gap-2">
              {editingBrandId ? (
                <Edit3 className="w-3.5 h-3.5 text-[#E32636]" />
              ) : (
                <Plus className="w-3.5 h-3.5 text-[#E32636]" />
              )}
              <span>{editingBrandId ? t.admin.editBrandTitle : t.admin.addBrandTitle}</span>
            </h3>
            {editingBrandId && (
              <button
                type="button"
                onClick={resetBrandForm}
                className="px-3 py-1 text-xs text-[#D1D5DB] hover:text-[#FFFFFF] bg-[#0B0D10] border border-[#292E36] rounded-lg"
              >
                {t.admin.cancelEditBtn}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.brandNameLabel}</label>
              <input
                type="text"
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Porsche"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs text-[#A5AAB2] mb-1">
                {t.admin.brandCountryHyLabel}
              </label>
              <input
                type="text"
                value={brandCountryHy}
                onChange={(e) => setBrandCountryHy(e.target.value)}
                placeholder="Գերմանիա"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs text-[#A5AAB2] mb-1">
                {t.admin.brandCountryRuLabel}
              </label>
              <input
                type="text"
                value={brandCountryRu}
                onChange={(e) => setBrandCountryRu(e.target.value)}
                placeholder="Германия"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs text-[#A5AAB2] mb-1">
                {t.admin.brandCountryEnLabel}
              </label>
              <input
                type="text"
                value={brandCountryEn}
                onChange={(e) => setBrandCountryEn(e.target.value)}
                placeholder="Germany"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.brandModelsLabel}</label>
            <input
              type="text"
              required
              value={brandModelsRaw}
              onChange={(e) => setBrandModelsRaw(e.target.value)}
              placeholder="Cayenne, Macan, Panamera"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={brandSaving}
            className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] disabled:opacity-60 rounded-lg transition-colors"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{t.admin.saveBrandBtn}</span>
          </button>
        </form>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={brandSearch}
              onChange={(e) => setBrandSearch(e.target.value)}
              placeholder={t.brandsPage.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636]"
            />
          </div>
          <div className="text-xs text-[#A5AAB2] tabular-nums">
            {t.brandsPage.totalBrandsLabel}:{' '}
            <strong className="text-[#FFFFFF]">{filteredBrands.length}</strong> / {carBrands.length}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredBrands.map((brand) => (
            <div
              key={brand.id || brand.name}
              className="bg-[#14171C] border border-[#292E36] rounded-xl p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-bold text-[#FFFFFF] truncate">
                    {brand.name}
                  </span>
                  <span className="text-xs text-[#A5AAB2] shrink-0">{brand.country[lang]}</span>
                </div>
                <div className="text-xs text-[#D1D5DB] break-words">
                  {(brand.popularModels || []).join(' · ')}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#292E36]">
                <button
                  type="button"
                  onClick={() => startEditBrand(brand)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#FFFFFF] bg-[#1A1E24] hover:bg-[#222730] border border-[#292E36] rounded-lg"
                >
                  <Edit3 className="w-3.5 h-3.5 text-[#E32636]" />
                  <span>{t.admin.editPartBtn}</span>
                </button>

                {confirmDeleteBrandId === brand.id ? (
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      disabled={brandSaving}
                      onClick={() => handleDeleteBrand(brand.id)}
                      className="px-2.5 py-1.5 text-xs font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg"
                    >
                      {t.admin.confirmDeleteBrand}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteBrandId(null)}
                      className="p-1.5 text-[#A5AAB2] hover:text-[#FFFFFF]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteBrandId(brand.id)}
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
      </div>

      {/* 2. Product Categories Management */}
      <div className="bg-[#1A1E24] border border-[#292E36] rounded-2xl p-6 space-y-6">
        <div>
          <h2 className="font-display text-lg font-bold text-[#FFFFFF] flex items-center gap-2">
            <FolderTree className="w-4 h-4 text-[#E32636]" />
            <span>{t.admin.categoriesSectionTitle}</span>
          </h2>
          <p className="text-xs text-[#A5AAB2] mt-1">{t.admin.categoriesSectionSub}</p>
        </div>

        {catFeedback && (
          <div
            className={`text-xs rounded-lg px-3 py-2.5 border ${
              catFeedback.type === 'success'
                ? 'text-[#34D399] bg-[#34D399]/10 border-[#34D399]/30'
                : 'text-[#FCA5A5] bg-[#E32636]/15 border-[#E32636]/40'
            }`}
          >
            {catFeedback.text}
          </div>
        )}

        {editingCat && (
          <form
            onSubmit={handleSaveCategory}
            className="bg-[#14171C] border border-[#E32636]/40 rounded-xl p-4 sm:p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-[#FFFFFF] flex items-center gap-2">
                <Edit3 className="w-3.5 h-3.5 text-[#E32636]" />
                <span>{editingCat.name[lang]}</span>
                <span className="font-mono text-xs text-[#A5AAB2]">({editingCat.id})</span>
              </div>
              <button
                type="button"
                onClick={() => setEditingCat(null)}
                className="px-3 py-1 text-xs text-[#D1D5DB] hover:text-[#FFFFFF] bg-[#0B0D10] border border-[#292E36] rounded-lg"
              >
                {t.admin.cancelEditBtn}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs text-[#A5AAB2] mb-1">
                  {t.admin.categoryNameHyLabel}
                </label>
                <input
                  type="text"
                  required
                  value={editingCat.name.hy}
                  onChange={(e) =>
                    setEditingCat((c) => (c ? { ...c, name: { ...c.name, hy: e.target.value } } : c))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-[#A5AAB2] mb-1">
                  {t.admin.categoryNameRuLabel}
                </label>
                <input
                  type="text"
                  value={editingCat.name.ru}
                  onChange={(e) =>
                    setEditingCat((c) => (c ? { ...c, name: { ...c.name, ru: e.target.value } } : c))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-[#A5AAB2] mb-1">
                  {t.admin.categoryNameEnLabel}
                </label>
                <input
                  type="text"
                  value={editingCat.name.en}
                  onChange={(e) =>
                    setEditingCat((c) => (c ? { ...c, name: { ...c.name, en: e.target.value } } : c))
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs text-[#A5AAB2] mb-1">
                  {t.admin.categoryDescHyLabel}
                </label>
                <textarea
                  rows={2}
                  value={editingCat.description.hy}
                  onChange={(e) =>
                    setEditingCat((c) =>
                      c ? { ...c, description: { ...c.description, hy: e.target.value } } : c
                    )
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-[#A5AAB2] mb-1">
                  {t.admin.categoryDescRuLabel}
                </label>
                <textarea
                  rows={2}
                  value={editingCat.description.ru}
                  onChange={(e) =>
                    setEditingCat((c) =>
                      c ? { ...c, description: { ...c.description, ru: e.target.value } } : c
                    )
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-[#A5AAB2] mb-1">
                  {t.admin.categoryDescEnLabel}
                </label>
                <textarea
                  rows={2}
                  value={editingCat.description.en}
                  onChange={(e) =>
                    setEditingCat((c) =>
                      c ? { ...c, description: { ...c.description, en: e.target.value } } : c
                    )
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs text-[#A5AAB2] mb-1">
                  {t.admin.categoryOrderLabel}
                </label>
                <input
                  type="number"
                  min={1}
                  max={999}
                  value={editingCat.order}
                  onChange={(e) =>
                    setEditingCat((c) =>
                      c ? { ...c, order: Number(e.target.value) || 1 } : c
                    )
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-xs text-[#A5AAB2] mb-1">
                  {t.admin.categoryImageLabel}
                </label>
                <input
                  type="text"
                  value={editingCat.image}
                  onChange={(e) =>
                    setEditingCat((c) => (c ? { ...c, image: e.target.value } : c))
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={catSaving}
              className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] disabled:opacity-60 rounded-lg transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{t.admin.savePartBtn}</span>
            </button>
          </form>
        )}

        <div className="divide-y divide-[#292E36] border border-[#292E36] rounded-xl overflow-hidden bg-[#14171C]">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={cat.image || CATEGORY_IMAGES[cat.id]}
                  alt={cat.name[lang]}
                  className="w-12 h-10 rounded-lg object-cover bg-[#0B0D10] border border-[#292E36] shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[#A5AAB2]">#{cat.order}</span>
                    <span className="font-display text-sm font-semibold text-[#FFFFFF] truncate">
                      {cat.name[lang]}
                    </span>
                    <span className="font-mono text-[11px] text-[#6B7280]">({cat.id})</span>
                  </div>
                  <p className="text-[#A5AAB2] truncate mt-0.5">{cat.description[lang]}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCatFeedback(null);
                  setEditingCat({
                    ...cat,
                    name: { ...cat.name },
                    description: { ...cat.description },
                  });
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#FFFFFF] bg-[#1A1E24] hover:bg-[#222730] border border-[#292E36] rounded-lg shrink-0 self-start sm:self-auto"
              >
                <Edit3 className="w-3.5 h-3.5 text-[#E32636]" />
                <span>{t.admin.editPartBtn}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
