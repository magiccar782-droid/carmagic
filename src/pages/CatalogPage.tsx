import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { PartCard } from '../components/PartCard';
import { VehicleSelector } from '../components/VehicleSelector';
import { useStore } from '../context/StoreContext';
import {
  ALL_CATEGORIES,
  AvailabilityStatus,
  PartCategory,
  PartGrade,
  SparePart,
} from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';

interface CatalogPageProps {
  onAskPrice: (part: SparePart | null) => void;
}

type SortOption = 'popular' | 'recent' | 'alpha';

const ITEMS_PER_PAGE = 24;
const CATEGORIES: (PartCategory | 'all')[] = ['all', ...ALL_CATEGORIES];
const GRADES: (PartGrade | 'all')[] = ['all', 'oem', 'aftermarket'];
const AVAILABILITY_OPTIONS: (AvailabilityStatus | 'all')[] = [
  'all',
  'available',
  'by_order',
  'temporarily_unavailable',
];

export function CatalogPage({ onAskPrice }: CatalogPageProps) {
  const { lang, t } = useI18n();
  const { products, categories, loadingProducts } = useStore();
  const { search, navigate } = useRouter();

  const urlParams = useMemo(() => new URLSearchParams(search), [search]);

  const [selectedMake, setSelectedMake] = useState(urlParams.get('make') ?? '');
  const [selectedModel, setSelectedModel] = useState(urlParams.get('model') ?? '');
  const [selectedYear, setSelectedYear] = useState(urlParams.get('year') ?? '');
  const [selectedEngine, setSelectedEngine] = useState(urlParams.get('engine') ?? '');
  const [searchQuery, setSearchQuery] = useState(urlParams.get('q') ?? '');
  const [activeCategory, setActiveCategory] = useState<PartCategory | 'all'>(
    (urlParams.get('category') as PartCategory) || 'all'
  );
  const [selectedManufacturer, setSelectedManufacturer] = useState(
    urlParams.get('manufacturer') ?? 'all'
  );
  const [activeGrade, setActiveGrade] = useState<PartGrade | 'all'>(
    (urlParams.get('grade') as PartGrade) || 'all'
  );
  const [selectedAvailability, setSelectedAvailability] = useState<AvailabilityStatus | 'all'>(
    (urlParams.get('availability') as AvailabilityStatus) || 'all'
  );
  const [sortBy, setSortBy] = useState<SortOption>(
    (urlParams.get('sort') as SortOption) || 'popular'
  );
  const [page, setPage] = useState(1);

  useEffect(() => {
    const p = new URLSearchParams(search);
    setSelectedMake(p.get('make') ?? '');
    setSelectedModel(p.get('model') ?? '');
    setSelectedYear(p.get('year') ?? '');
    setSelectedEngine(p.get('engine') ?? '');
    setSearchQuery(p.get('q') ?? '');
    const cat = p.get('category') as PartCategory | null;
    setActiveCategory(cat && CATEGORIES.includes(cat) ? cat : 'all');
    setSelectedManufacturer(p.get('manufacturer') ?? 'all');
    const grade = p.get('grade') as PartGrade | null;
    setActiveGrade(grade && GRADES.includes(grade) ? grade : 'all');
    const avail = p.get('availability') as AvailabilityStatus | null;
    setSelectedAvailability(avail && AVAILABILITY_OPTIONS.includes(avail) ? avail : 'all');
    const sort = p.get('sort') as SortOption | null;
    setSortBy(sort === 'recent' || sort === 'alpha' || sort === 'popular' ? sort : 'popular');
    setPage(1);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [
    searchQuery,
    selectedMake,
    selectedModel,
    selectedYear,
    selectedEngine,
    activeCategory,
    selectedManufacturer,
    activeGrade,
    selectedAvailability,
    sortBy,
  ]);

  const allKnownManufacturers = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.manufacturer))).sort((a, b) =>
      a.localeCompare(b)
    );
  }, [products]);

  const filteredParts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const yearNum = selectedYear ? Number(selectedYear) : NaN;
    const eng = selectedEngine.trim().toLowerCase();

    const list = products.filter((part) => {
      if (activeCategory !== 'all' && part.category !== activeCategory) return false;
      if (
        selectedManufacturer !== 'all' &&
        part.manufacturer.toLowerCase() !== selectedManufacturer.toLowerCase()
      ) {
        return false;
      }
      if (activeGrade !== 'all' && part.grade !== activeGrade) return false;
      if (selectedAvailability !== 'all' && part.availability !== selectedAvailability) {
        return false;
      }
      if (selectedMake || selectedModel || !Number.isNaN(yearNum) || eng) {
        const fits = (part.fitment || []).some((f) => {
          if (selectedMake && f.make !== selectedMake) return false;
          if (selectedModel && f.model !== selectedModel) return false;
          if (!Number.isNaN(yearNum) && (yearNum < f.yearFrom || yearNum > f.yearTo)) {
            return false;
          }
          if (eng) {
            const fitEng = f.engine.toLowerCase();
            const tokens = eng.split(/\s+/).filter((tok) => tok.length >= 2);
            if (
              !fitEng.includes(eng) &&
              !fitEng.includes('all') &&
              !tokens.some((tok) => fitEng.includes(tok))
            ) {
              return false;
            }
          }
          return true;
        });
        if (!fits) return false;
      }
      if (q) {
        const hay = [
          part.sku,
          part.oemNumber,
          ...(part.crossNumbers || []),
          part.manufacturer,
          part.name.en,
          part.name.hy,
          part.name.ru,
          part.shortDescription.en,
          part.shortDescription.hy,
          part.shortDescription.ru,
          ...(part.fitment || []).map((f) => `${f.make} ${f.model} ${f.engine}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'recent') {
      return [...list].sort((a, b) => {
        if (a.isRecent !== b.isRecent) return a.isRecent ? -1 : 1;
        return (b.popularity || 0) - (a.popularity || 0);
      });
    }
    if (sortBy === 'alpha') {
      return [...list].sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));
    }
    return [...list].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }, [
    products,
    searchQuery,
    selectedMake,
    selectedModel,
    selectedYear,
    selectedEngine,
    activeCategory,
    selectedManufacturer,
    activeGrade,
    selectedAvailability,
    sortBy,
    lang,
  ]);

  const activeVehicleLabel = [selectedMake, selectedModel, selectedYear, selectedEngine]
    .filter(Boolean)
    .join(' ');

  const hasActiveFilters = Boolean(
    selectedMake ||
      selectedModel ||
      selectedYear ||
      selectedEngine ||
      searchQuery.trim() ||
      activeCategory !== 'all' ||
      selectedManufacturer !== 'all' ||
      activeGrade !== 'all' ||
      selectedAvailability !== 'all'
  );

  const totalPages = Math.max(1, Math.ceil(filteredParts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginatedParts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredParts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredParts, safePage]);

  const pageNumbers = useMemo(() => {
    const pages: (number | 'ellipsis')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i += 1) pages.push(i);
      return pages;
    }
    pages.push(1);
    if (safePage > 3) pages.push('ellipsis');
    const start = Math.max(2, safePage - 1);
    const end = Math.min(totalPages - 1, safePage + 1);
    for (let i = start; i <= end; i += 1) pages.push(i);
    if (safePage < totalPages - 2) pages.push('ellipsis');
    pages.push(totalPages);
    return pages;
  }, [totalPages, safePage]);

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetAllFilters = () => {
    setSelectedMake('');
    setSelectedModel('');
    setSelectedYear('');
    setSelectedEngine('');
    setSearchQuery('');
    setActiveCategory('all');
    setSelectedManufacturer('all');
    setActiveGrade('all');
    setSelectedAvailability('all');
    setSortBy('popular');
    setPage(1);
    navigate('/catalog');
  };

  const selectClass =
    'w-full min-w-0 px-3 py-2.5 text-xs sm:text-sm bg-[#14171C] border border-[#292E36] rounded-lg text-[#FFFFFF] focus:outline-none focus:border-[#E32636] transition-colors';

  const rangeStart = filteredParts.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const rangeEnd = Math.min(safePage * ITEMS_PER_PAGE, filteredParts.length);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-8 min-w-0">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#FFFFFF] tracking-tight">
            {t.catalog.sectionTitle}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#A5AAB2] leading-relaxed">
            {t.catalog.sectionSub}
          </p>
        </div>

        <div className="text-xs font-medium text-[#A5AAB2] tabular-nums whitespace-nowrap shrink-0">
          {t.catalog.showingCount}:{' '}
          <span className="font-semibold text-[#FFFFFF]">
            {filteredParts.length > ITEMS_PER_PAGE
              ? `${rangeStart}–${rangeEnd} / ${filteredParts.length}`
              : filteredParts.length}
          </span>
        </div>
      </div>

      {/* Connected 5-Step Vehicle Selector */}
      <VehicleSelector
        key={`${selectedMake}|${selectedModel}|${selectedYear}|${selectedEngine}`}
        initialMake={selectedMake}
        initialModel={selectedModel}
        initialYear={selectedYear}
        initialEngine={selectedEngine}
        onSearch={({ make, model, year, engine }) => {
          setSelectedMake(make);
          setSelectedModel(model);
          setSelectedYear(year);
          setSelectedEngine(engine);
        }}
      />

      {/* Advanced Search, Category Tabs, Filters & Sorting */}
      <div className="space-y-4 bg-[#14171C]/60 border border-[#292E36] rounded-2xl p-4 sm:p-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-5 relative min-w-0">
            <Search className="w-4 h-4 text-[#A5AAB2] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              className="w-full min-w-0 pl-10 pr-3.5 py-2.5 text-sm bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636]"
            />
          </div>

          <div className="lg:col-span-3 min-w-0">
            <select
              aria-label={t.catalog.manufacturerLabel}
              value={selectedManufacturer}
              onChange={(e) => setSelectedManufacturer(e.target.value)}
              className={selectClass}
            >
              <option value="all">{t.catalog.allManufacturers}</option>
              {allKnownManufacturers.map((mfr) => (
                <option key={mfr} value={mfr}>
                  {mfr}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2 min-w-0">
            <select
              aria-label={t.catalog.availabilityLabel}
              value={selectedAvailability}
              onChange={(e) =>
                setSelectedAvailability(e.target.value as AvailabilityStatus | 'all')
              }
              className={selectClass}
            >
              <option value="all">{t.catalog.allAvailability}</option>
              <option value="available">{t.availability.available}</option>
              <option value="by_order">{t.availability.by_order}</option>
              <option value="temporarily_unavailable">
                {t.availability.temporarily_unavailable}
              </option>
            </select>
          </div>

          <div className="lg:col-span-2 min-w-0">
            <select
              aria-label={t.catalog.sortLabel}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className={selectClass}
            >
              <option value="popular">{t.catalog.sortPopular}</option>
              <option value="recent">{t.catalog.sortRecent}</option>
              <option value="alpha">{t.catalog.sortAlpha}</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const customCat = cat === 'all' ? undefined : categories.find((c) => c.id === cat);
            const catLabel = cat === 'all' ? t.categories.all : customCat?.name[lang] || t.categories[cat];
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-[#E32636] text-[#FFFFFF] border-[#E32636] font-semibold'
                    : 'bg-[#0B0D10] text-[#A5AAB2] border-[#292E36] hover:text-[#FFFFFF] hover:border-[#3A414D]'
                }`}
              >
                {catLabel}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0B0D10] border border-[#292E36] rounded-lg max-w-full">
            {GRADES.map((grade) => (
              <button
                key={grade}
                type="button"
                onClick={() => setActiveGrade(grade)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeGrade === grade
                    ? 'bg-[#1A1E24] text-[#FFFFFF] border border-[#292E36] font-semibold'
                    : 'text-[#A5AAB2] hover:text-[#FFFFFF] border border-transparent'
                }`}
              >
                {t.grades[grade]}
              </button>
            ))}
          </div>

          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#A5AAB2]">
              {activeVehicleLabel && (
                <span>
                  {t.catalog.activeFitment}{' '}
                  <strong className="text-[#FFFFFF]">{activeVehicleLabel}</strong>
                </span>
              )}
              <button
                type="button"
                onClick={resetAllFilters}
                className="font-semibold text-[#E32636] hover:underline whitespace-nowrap shrink-0"
              >
                {t.catalog.clearFilters}
              </button>
            </div>
          )}
        </div>
      </div>

      {loadingProducts && filteredParts.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="bg-[#1A1E24] border border-[#292E36] rounded-xl h-80 animate-pulse"
            />
          ))}
        </div>
      ) : filteredParts.length === 0 ? (
        <div className="bg-[#1A1E24] border border-[#292E36] rounded-2xl p-8 sm:p-10 text-center max-w-2xl mx-auto space-y-4">
          <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
            {t.catalog.emptyTitle}
          </h3>
          <p className="text-sm text-[#A5AAB2] leading-relaxed">{t.catalog.emptyBody}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/vin-search')}
              className="px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors"
            >
              {t.catalog.requestCustomPart}
            </button>
            <button
              type="button"
              onClick={resetAllFilters}
              className="px-5 py-2.5 text-sm font-medium text-[#FFFFFF] bg-[#14171C] border border-[#292E36] hover:border-[#4B5563] rounded-lg transition-colors"
            >
              {t.catalog.clearFilters}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedParts.map((part) => (
              <PartCard
                key={part.id}
                part={part}
                onSelectPart={(p) => navigate(`/parts/${p.id}`)}
                onAskPrice={(p) => onAskPrice(p)}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#292E36]">
              <div className="text-xs text-[#A5AAB2] tabular-nums">
                {t.catalog.pageLabel} <strong className="text-[#FFFFFF]">{safePage}</strong>{' '}
                {t.catalog.ofLabel} <strong className="text-[#FFFFFF]">{totalPages}</strong>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => handlePageChange(safePage - 1)}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-[#14171C] border border-[#292E36] rounded-lg text-[#D1D5DB] hover:text-[#FFFFFF] hover:border-[#3A414D] disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{t.catalog.prevPageBtn}</span>
                </button>

                {pageNumbers.map((item, idx) =>
                  item === 'ellipsis' ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="px-2 text-xs text-[#6B7280] select-none"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handlePageChange(item)}
                      className={`min-w-[34px] px-2.5 py-2 text-xs font-mono tabular-nums rounded-lg border transition-colors ${
                        item === safePage
                          ? 'bg-[#E32636] border-[#E32636] text-[#FFFFFF] font-semibold'
                          : 'bg-[#14171C] border-[#292E36] text-[#A5AAB2] hover:text-[#FFFFFF] hover:border-[#3A414D]'
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => handlePageChange(safePage + 1)}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-[#14171C] border border-[#292E36] rounded-lg text-[#D1D5DB] hover:text-[#FFFFFF] hover:border-[#3A414D] disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <span>{t.catalog.nextPageBtn}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
