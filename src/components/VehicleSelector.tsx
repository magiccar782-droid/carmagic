import { FormEvent, useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { VEHICLE_CONFIGS, VEHICLE_MAKES } from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';

interface VehicleSelectorProps {
  initialMake?: string;
  initialModel?: string;
  initialYear?: string;
  initialEngine?: string;
  onSearch?: (params: { make: string; model: string; year: string; engine: string }) => void;
}

export function VehicleSelector({
  initialMake = '',
  initialModel = '',
  initialYear = '',
  initialEngine = '',
  onSearch,
}: VehicleSelectorProps) {
  const { t } = useI18n();
  const { carBrands } = useStore();
  const { navigate } = useRouter();

  const [make, setMake] = useState(initialMake);
  const [model, setModel] = useState(initialModel);
  const [year, setYear] = useState(initialYear);
  const [engine, setEngine] = useState(initialEngine);

  // Merge configured Firestore brands with built-in vehicle makes map
  const allBrands = useMemo(() => {
    const names = new Set<string>(carBrands.map((b) => b.name));
    Object.keys(VEHICLE_MAKES).forEach((m) => names.add(m));
    return Array.from(names);
  }, [carBrands]);

  // Step 2: Models dynamically driven by Step 1 (Make)
  const availableModels = useMemo(() => {
    if (!make) return [];
    const matchedBrand = carBrands.find((b) => b.name === make);
    const merged = new Set<string>([
      ...(matchedBrand?.popularModels ?? []),
      ...(VEHICLE_MAKES[make] ?? []),
    ]);
    return Array.from(merged);
  }, [make, carBrands]);

  // Step 3: Manufacturing years dynamically driven by Step 1 + Step 2 (Make + Model)
  const availableYears = useMemo(() => {
    if (!make || !model) return [];
    const cfg = VEHICLE_CONFIGS[make]?.[model];
    const from = cfg ? cfg.yearFrom : 2005;
    const to = cfg ? cfg.yearTo : 2026;
    const list: number[] = [];
    for (let y = to; y >= from; y -= 1) {
      list.push(y);
    }
    return list;
  }, [make, model]);

  // Step 4: Engine types dynamically driven by Step 1 + Step 2 + Step 3
  const availableEngines = useMemo(() => {
    if (!make || !model || !year) return [];
    return VEHICLE_CONFIGS[make]?.[model]?.engines ?? ['All'];
  }, [make, model, year]);

  const handleMakeChange = (nextMake: string) => {
    setMake(nextMake);
    setModel('');
    setYear('');
    setEngine('');
  };

  const handleModelChange = (nextModel: string) => {
    setModel(nextModel);
    setYear('');
    setEngine('');
  };

  const handleYearChange = (nextYear: string) => {
    setYear(nextYear);
    setEngine('');
  };

  const handleReset = () => {
    setMake('');
    setModel('');
    setYear('');
    setEngine('');
  };

  // Step 5: Search matching parts
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ make, model, year, engine });
      return;
    }
    const qs = new URLSearchParams();
    if (make) qs.set('make', make);
    if (model) qs.set('model', model);
    if (year) qs.set('year', year);
    if (engine) qs.set('engine', engine);
    const queryStr = qs.toString();
    navigate(queryStr ? `/catalog?${queryStr}` : '/catalog');
  };

  const selectClass =
    'w-full min-w-0 px-3 py-2.5 text-sm bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] focus:outline-none focus:border-[#E32636] disabled:opacity-45 disabled:cursor-not-allowed transition-colors';

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#1A1E24]/95 backdrop-blur-md border border-[#292E36] rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-sm sm:text-base font-semibold text-[#FFFFFF]">
          {t.hero.selectorTitle}
        </h2>
        {(make || model || year || engine) && (
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-[#A5AAB2] hover:text-[#FFFFFF] transition-colors"
          >
            {t.hero.resetBtn}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">
            {t.hero.step1Label}
          </label>
          <select
            value={make}
            onChange={(e) => handleMakeChange(e.target.value)}
            className={selectClass}
          >
            <option value="">{t.hero.makePlaceholder}</option>
            {allBrands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">
            {t.hero.step2Label}
          </label>
          <select
            value={model}
            onChange={(e) => handleModelChange(e.target.value)}
            disabled={!make}
            className={selectClass}
          >
            <option value="">{t.hero.modelPlaceholder}</option>
            {availableModels.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">
            {t.hero.step3Label}
          </label>
          <select
            value={year}
            onChange={(e) => handleYearChange(e.target.value)}
            disabled={!model}
            className={`${selectClass} tabular-nums`}
          >
            <option value="">{t.hero.yearPlaceholder}</option>
            {availableYears.map((yr) => (
              <option key={yr} value={String(yr)}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">
            {t.hero.step4Label}
          </label>
          <select
            value={engine}
            onChange={(e) => setEngine(e.target.value)}
            disabled={!year}
            className={selectClass}
          >
            <option value="">{t.hero.enginePlaceholder}</option>
            {availableEngines.map((eng) => (
              <option key={eng} value={eng}>
                {eng}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <span className="text-xs text-[#A5AAB2]">{t.hero.noPricePolicy}</span>
        <button
          type="submit"
          className="px-6 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          {t.hero.step5Btn}
        </button>
      </div>
    </form>
  );
}
