import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { PartImage } from '../components/PartImage';
import { useStore } from '../context/StoreContext';
import { ALL_CATEGORIES, CATEGORY_IMAGES, PartCategory } from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';

export function CategoriesPage() {
  const { lang, t } = useI18n();
  const { products, categories } = useStore();
  const { navigate } = useRouter();

  const counts = useMemo(() => {
    const map = {} as Record<PartCategory, number>;
    for (const cat of ALL_CATEGORIES) {
      map[cat] = 0;
    }
    for (const p of products) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [products]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-8 min-w-0">
      <div className="max-w-2xl space-y-2.5">
        <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#FFFFFF] tracking-tight">
          {t.categoriesPage.title}
        </h1>
        <p className="text-sm sm:text-base text-[#A5AAB2] leading-relaxed">
          {t.categoriesPage.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="min-w-0 bg-[#1A1E24] border border-[#292E36] rounded-xl overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/3] w-full bg-[#14171C] overflow-hidden">
              <PartImage
                src={cat.image || CATEGORY_IMAGES[cat.id]}
                alt={cat.name[lang] || t.categories[cat.id]}
                zoomCrop={cat.id === 'suspension' || cat.id === 'other'}
              />
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[#FFFFFF]">
                    {cat.name[lang] || t.categories[cat.id]}
                  </h2>
                  <span className="text-xs font-mono tabular-nums text-[#A5AAB2] shrink-0">
                    {counts[cat.id] ?? 0} {t.home.partsCountSuffix}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#A5AAB2] leading-relaxed">
                  {cat.description[lang] || t.categoriesPage.descriptions[cat.id]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate(`/catalog?category=${cat.id}`)}
                className="w-full py-2.5 px-4 text-xs font-semibold text-[#FFFFFF] bg-[#14171C] hover:bg-[#E32636] border border-[#292E36] hover:border-[#E32636] rounded-lg transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>{t.categoriesPage.browseCategoryBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
