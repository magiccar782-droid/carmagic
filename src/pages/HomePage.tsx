import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import { PartCard } from '../components/PartCard';
import { PartImage } from '../components/PartImage';
import { VehicleSelector } from '../components/VehicleSelector';
import { useStore } from '../context/StoreContext';
import {
  ALL_CATEGORIES,
  buildInstagramHref,
  buildPhoneHref,
  buildWhatsappHref,
  CATEGORY_IMAGES,
  HERO_IMAGE,
  PartCategory,
  SparePart,
} from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';

interface HomePageProps {
  onAskPrice: (part: SparePart | null) => void;
}

export function HomePage({ onAskPrice }: HomePageProps) {
  const { lang, t } = useI18n();
  const { products, categories, carBrands, storeSettings } = useStore();
  const { navigate } = useRouter();
  const [quickVin, setQuickVin] = useState('');

  const featuredParts = useMemo(
    () => products.filter((p) => p.isFeatured).slice(0, 6),
    [products]
  );

  const recentParts = useMemo(
    () => products.filter((p) => p.isRecent).slice(0, 3),
    [products]
  );

  const oemParts = useMemo(
    () => products.filter((p) => p.grade === 'oem').slice(0, 3),
    [products]
  );

  const aftermarketParts = useMemo(
    () => products.filter((p) => p.grade === 'aftermarket').slice(0, 3),
    [products]
  );

  const homeBrands = useMemo(() => {
    const popularFirst = [...carBrands].sort((a, b) => {
      const aPop = a.isPopularInArmenia ? 1 : 0;
      const bPop = b.isPopularInArmenia ? 1 : 0;
      return bPop - aPop;
    });
    return popularFirst.slice(0, 16);
  }, [carBrands]);

  const homeCategories = useMemo(() => categories.slice(0, 12), [categories]);

  const categoryCounts = useMemo(() => {
    const map = {} as Record<PartCategory, number>;
    for (const cat of ALL_CATEGORIES) {
      map[cat] = 0;
    }
    for (const p of products) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [products]);

  const handleQuickVinSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = quickVin.trim().toUpperCase();
    navigate(cleaned ? `/vin-search?vin=${encodeURIComponent(cleaned)}` : '/vin-search');
  };

  const whyIcons = [ShieldCheck, Search, Phone, Truck];
  const phoneHref = buildPhoneHref(storeSettings);
  const whatsappHref = buildWhatsappHref(storeSettings);
  const instagramHref = buildInstagramHref(storeSettings);

  return (
    <div className="min-w-0">
      {/* Hero Section */}
      <section className="relative bg-[#0B0D10] border-b border-[#292E36] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt={t.hero.imageAlt}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0B0D10]/85 via-[#0B0D10]/75 to-[#0B0D10]"
          />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-10">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold tracking-wide text-[#E32636]">
              {t.hero.eyebrow}
            </p>
            <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.1] tracking-tight text-[#FFFFFF] text-balance">
              {t.hero.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#D1D5DB] leading-relaxed max-w-2xl">
              {t.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate('/catalog')}
                className="px-6 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors inline-flex items-center gap-2"
              >
                <span>{t.hero.primaryBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/vin-search')}
                className="px-6 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#1A1E24]/90 hover:bg-[#222730] border border-[#292E36] rounded-lg transition-colors"
              >
                {t.hero.secondaryBtn}
              </button>
            </div>
          </div>

          <VehicleSelector />
        </div>
      </section>

      {/* Popular Car Brands */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight">
              {t.home.brandsTitle}
            </h2>
            <p className="mt-2 text-sm text-[#A5AAB2] leading-relaxed">{t.home.brandsSub}</p>
          </div>
          <a
            href="/brands"
            onClick={(e) => {
              e.preventDefault();
              navigate('/brands');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E32636] hover:underline whitespace-nowrap shrink-0"
          >
            <span>{t.home.viewAllBrands}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {homeBrands.map((brand) => (
            <button
              key={brand.id || brand.name}
              type="button"
              onClick={() => navigate(`/catalog?make=${encodeURIComponent(brand.name)}`)}
              className="group min-w-0 text-left bg-[#1A1E24] border border-[#292E36] hover:border-[#E32636]/70 rounded-xl p-4 transition-all hover:-translate-y-0.5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-bold text-[#FFFFFF] group-hover:text-[#E32636] transition-colors truncate">
                  {brand.name}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#A5AAB2] group-hover:text-[#E32636] shrink-0 transition-colors" />
              </div>
              <div className="text-xs text-[#A5AAB2]">{brand.country[lang]}</div>
              <div className="text-xs text-[#D1D5DB] line-clamp-1">
                {(brand.popularModels || []).slice(0, 2).join(' · ')}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Product Categories */}
      <section className="bg-[#14171C] border-y border-[#292E36]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight">
                {t.home.categoriesTitle}
              </h2>
              <p className="mt-2 text-sm text-[#A5AAB2] leading-relaxed">{t.home.categoriesSub}</p>
            </div>
            <a
              href="/categories"
              onClick={(e) => {
                e.preventDefault();
                navigate('/categories');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E32636] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{t.home.viewAllCategories}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {homeCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate(`/catalog?category=${cat.id}`)}
                className="group min-w-0 text-left bg-[#1A1E24] border border-[#292E36] hover:border-[#3A414D] rounded-xl overflow-hidden flex items-stretch transition-all hover:-translate-y-0.5"
              >
                <div className="w-28 sm:w-32 shrink-0 bg-[#0B0D10] overflow-hidden">
                  <PartImage
                    src={cat.image || CATEGORY_IMAGES[cat.id]}
                    alt={cat.name[lang] || t.categories[cat.id]}
                    zoomCrop={cat.id === 'suspension' || cat.id === 'other'}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex-1 min-w-0 flex flex-col justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-semibold text-[#FFFFFF] group-hover:text-[#E32636] transition-colors">
                      {cat.name[lang] || t.categories[cat.id]}
                    </h3>
                    <p className="mt-1 text-xs text-[#A5AAB2] line-clamp-2">
                      {cat.description[lang] || t.categoriesPage.descriptions[cat.id]}
                    </p>
                  </div>
                  <div className="text-xs font-mono tabular-nums text-[#D1D5DB]">
                    {categoryCounts[cat.id] ?? 0} {t.home.partsCountSuffix}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredParts.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight">
                {t.home.featuredTitle}
              </h2>
              <p className="mt-2 text-sm text-[#A5AAB2]">{t.home.featuredSub}</p>
            </div>
            <a
              href="/catalog"
              onClick={(e) => {
                e.preventDefault();
                navigate('/catalog');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E32636] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{t.home.viewAllCatalog}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredParts.map((part) => (
              <PartCard
                key={part.id}
                part={part}
                onSelectPart={(p) => navigate(`/parts/${p.id}`)}
                onAskPrice={(p) => onAskPrice(p)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recently Added Products */}
      {recentParts.length > 0 && (
        <section className="bg-[#14171C] border-y border-[#292E36]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight">
                  {t.home.recentTitle}
                </h2>
                <p className="mt-2 text-sm text-[#A5AAB2]">{t.home.recentSub}</p>
              </div>
              <a
                href="/catalog"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/catalog');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E32636] hover:underline whitespace-nowrap shrink-0"
              >
                <span>{t.home.viewAllCatalog}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentParts.map((part) => (
                <PartCard
                  key={part.id}
                  part={part}
                  onSelectPart={(p) => navigate(`/parts/${p.id}`)}
                  onAskPrice={(p) => onAskPrice(p)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* OEM & Aftermarket Showcases */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-14">
        {oemParts.length > 0 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight">
                  {t.home.oemTitle}
                </h2>
                <p className="mt-2 text-sm text-[#A5AAB2]">{t.home.oemSub}</p>
              </div>
              <a
                href="/catalog?grade=oem"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/catalog?grade=oem');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E32636] hover:underline whitespace-nowrap shrink-0"
              >
                <span>{t.grades.oem}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {oemParts.map((part) => (
                <PartCard
                  key={part.id}
                  part={part}
                  onSelectPart={(p) => navigate(`/parts/${p.id}`)}
                  onAskPrice={(p) => onAskPrice(p)}
                />
              ))}
            </div>
          </div>
        )}

        {aftermarketParts.length > 0 && (
          <div className="pt-8 border-t border-[#292E36] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight">
                  {t.home.aftermarketTitle}
                </h2>
                <p className="mt-2 text-sm text-[#A5AAB2]">{t.home.aftermarketSub}</p>
              </div>
              <a
                href="/catalog?grade=aftermarket"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/catalog?grade=aftermarket');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E32636] hover:underline whitespace-nowrap shrink-0"
              >
                <span>{t.grades.aftermarket}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aftermarketParts.map((part) => (
                <PartCard
                  key={part.id}
                  part={part}
                  onSelectPart={(p) => navigate(`/parts/${p.id}`)}
                  onAskPrice={(p) => onAskPrice(p)}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Why Choose CarMagic */}
      <section className="bg-[#14171C] border-y border-[#292E36]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight">
              {t.home.whyTitle}
            </h2>
            <p className="mt-2 text-sm text-[#A5AAB2] leading-relaxed">{t.home.whySub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.home.whyItems.map((item, idx) => {
              const Icon = whyIcons[idx] || Wrench;
              return (
                <div
                  key={item.title}
                  className="min-w-0 bg-[#1A1E24] border border-[#292E36] rounded-xl p-5 space-y-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#E32636]/15 border border-[#E32636]/30 flex items-center justify-center text-[#E32636]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A5AAB2] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VIN Search Banner */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="bg-[#1A1E24] border border-[#292E36] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2.5 min-w-0">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight">
              {t.home.vinBannerTitle}
            </h2>
            <p className="text-sm text-[#A5AAB2] leading-relaxed">{t.home.vinBannerSub}</p>
          </div>

          <form
            onSubmit={handleQuickVinSubmit}
            className="lg:col-span-5 flex flex-col sm:flex-row gap-2.5 min-w-0"
          >
            <input
              type="text"
              value={quickVin}
              onChange={(e) => setQuickVin(e.target.value.toUpperCase())}
              placeholder={t.home.vinQuickPlaceholder}
              maxLength={17}
              className="flex-1 min-w-0 px-3.5 py-3 text-sm font-mono uppercase bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:font-sans placeholder:normal-case placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636]"
            />
            <button
              type="submit"
              className="px-5 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {t.home.vinQuickBtn}
            </button>
          </form>
        </div>
      </section>

      {/* Contact & Store Information (Editable from Admin Settings) */}
      <section className="bg-[#14171C] border-t border-[#292E36]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight">
                {t.home.storesTitle}
              </h2>
              <p className="mt-2 text-sm text-[#A5AAB2]">{t.home.storesSub}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-4 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              {t.home.goToContact}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="min-w-0 bg-[#1A1E24] border border-[#292E36] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E32636]">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{t.contactPage.addressLabel}</span>
              </div>
              <p className="text-sm text-[#FFFFFF] leading-relaxed break-words">
                {storeSettings.address[lang]}
              </p>
            </div>

            <div className="min-w-0 bg-[#1A1E24] border border-[#292E36] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E32636]">
                <Clock className="w-4 h-4 shrink-0" />
                <span>{t.contactPage.hoursLabel}</span>
              </div>
              <p className="text-sm text-[#FFFFFF] leading-relaxed tabular-nums break-words">
                {storeSettings.workingHours[lang]}
              </p>
            </div>

            <div className="min-w-0 bg-[#1A1E24] border border-[#292E36] rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E32636]">
                <Phone className="w-4 h-4 shrink-0" />
                <span>{t.contactPage.phoneLabel}</span>
              </div>
              {phoneHref ? (
                <a
                  href={phoneHref}
                  className="block font-mono text-sm font-bold text-[#FFFFFF] hover:text-[#E32636] transition-colors"
                >
                  {storeSettings.phoneDisplay}
                </a>
              ) : (
                <div className="font-mono text-sm text-[#D1D5DB]">{storeSettings.phoneDisplay}</div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium text-[#FFFFFF]">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#34D399] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#34D399]" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#E32636] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#E32636]" />
                  <span>{storeSettings.instagramHandle || 'Instagram'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
