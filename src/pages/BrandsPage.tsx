import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { VEHICLE_MAKES } from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';

export function BrandsPage() {
  const { lang, t } = useI18n();
  const { products, carBrands, loadingProducts } = useStore();
  const { navigate } = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'armenia'>('all');

  const brandCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of products) {
      const seenMakes = new Set<string>();
      for (const f of p.fitment || []) {
        if (f.make && !seenMakes.has(f.make)) {
          seenMakes.add(f.make);
          map[f.make] = (map[f.make] || 0) + 1;
        }
      }
    }
    return map;
  }, [products]);

  const filteredBrands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return carBrands.filter((brand) => {
      if (filterMode === 'armenia' && !brand.isPopularInArmenia) return false;
      if (!q) return true;
      const models =
        brand.popularModels?.length > 0
          ? brand.popularModels
          : VEHICLE_MAKES[brand.name] ?? [];
      const hay = [
        brand.name,
        brand.country.hy,
        brand.country.ru,
        brand.country.en,
        ...models,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [carBrands, searchQuery, filterMode]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-8 min-w-0">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2.5">
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#FFFFFF] tracking-tight">
            {t.brandsPage.title}
          </h1>
          <p className="text-sm sm:text-base text-[#A5AAB2] leading-relaxed">
            {t.brandsPage.subtitle}
          </p>
        </div>

        <div className="text-xs font-medium text-[#A5AAB2] tabular-nums whitespace-nowrap shrink-0">
          {t.brandsPage.totalBrandsLabel}:{' '}
          <strong className="text-[#FFFFFF]">{filteredBrands.length}</strong>
        </div>
      </div>

      {/* Brand Search & Popular in Armenia Filter */}
      <div className="bg-[#14171C]/60 border border-[#292E36] rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-[#A5AAB2] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.brandsPage.searchPlaceholder}
            className="w-full min-w-0 pl-10 pr-3.5 py-2.5 text-sm bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636]"
          />
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#0B0D10] border border-[#292E36] rounded-lg shrink-0">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              filterMode === 'all'
                ? 'bg-[#E32636] text-[#FFFFFF] font-semibold'
                : 'text-[#A5AAB2] hover:text-[#FFFFFF]'
            }`}
          >
            {t.brandsPage.allBrandsFilter}
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('armenia')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              filterMode === 'armenia'
                ? 'bg-[#E32636] text-[#FFFFFF] font-semibold'
                : 'text-[#A5AAB2] hover:text-[#FFFFFF]'
            }`}
          >
            {t.brandsPage.popularArmeniaOnly}
          </button>
        </div>
      </div>

      {loadingProducts && carBrands.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-44 bg-[#1A1E24] border border-[#292E36] rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBrands.map((brand) => {
            const models =
              brand.popularModels?.length > 0
                ? brand.popularModels
                : VEHICLE_MAKES[brand.name] ?? [];
            return (
              <div
                key={brand.id || brand.name}
                className="min-w-0 bg-[#1A1E24] border border-[#292E36] rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#FFFFFF]">
                        {brand.name}
                      </h2>
                      <div className="text-xs text-[#A5AAB2] mt-0.5">{brand.country[lang]}</div>
                    </div>
                    <div className="text-xs font-mono tabular-nums text-[#D1D5DB] bg-[#14171C] border border-[#292E36] px-2.5 py-1 rounded-md shrink-0">
                      {brandCounts[brand.name] ?? 0} {t.brandsPage.matchingPartsLabel}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-[#A5AAB2] mb-2">
                      {t.brandsPage.popularModelsLabel}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {models.map((model) => (
                        <button
                          key={model}
                          type="button"
                          onClick={() =>
                            navigate(
                              `/catalog?make=${encodeURIComponent(brand.name)}&model=${encodeURIComponent(model)}`
                            )
                          }
                          className="px-2.5 py-1 text-xs font-medium bg-[#14171C] hover:bg-[#0B0D10] border border-[#292E36] hover:border-[#E32636] text-[#D1D5DB] hover:text-[#FFFFFF] rounded-md transition-colors"
                        >
                          {model}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#292E36]">
                  <button
                    type="button"
                    onClick={() => navigate(`/catalog?make=${encodeURIComponent(brand.name)}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#E32636] hover:underline"
                  >
                    <span>{t.brandsPage.browseBrandBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
