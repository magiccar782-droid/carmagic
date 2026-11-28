import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  ALL_CATEGORIES,
  BRAND_SHOWCASE,
  CATEGORY_IMAGES,
  CarBrandRecord,
  CategoryRecord,
  DEFAULT_STORE_SETTINGS,
  SEED_SPARE_PARTS,
  SparePart,
  StoreSettings,
} from '../data/catalog';
import { TRANSLATIONS } from '../i18n/translations';
import {
  sanitizeProductId,
  subscribeToCarBrands,
  subscribeToCategories,
  subscribeToProducts,
  subscribeToStoreSettings,
} from '../services/firestoreCatalog';

const DEFAULT_CATEGORIES: CategoryRecord[] = ALL_CATEGORIES.map((id, index) => ({
  id,
  name: {
    hy: TRANSLATIONS.hy.categories[id],
    ru: TRANSLATIONS.ru.categories[id],
    en: TRANSLATIONS.en.categories[id],
  },
  description: {
    hy: TRANSLATIONS.hy.categoriesPage.descriptions[id],
    ru: TRANSLATIONS.ru.categoriesPage.descriptions[id],
    en: TRANSLATIONS.en.categoriesPage.descriptions[id],
  },
  image: CATEGORY_IMAGES[id],
  order: index + 1,
}));

const DEFAULT_CAR_BRANDS: CarBrandRecord[] = BRAND_SHOWCASE.map((brand) => ({
  id: sanitizeProductId(brand.name.toLowerCase()),
  name: brand.name,
  country: brand.country,
  popularModels: brand.popularModels,
  isPopularInArmenia: brand.isPopularInArmenia,
}));

const POPULAR_BRAND_NAMES = new Set(
  BRAND_SHOWCASE.filter((b) => b.isPopularInArmenia).map((b) => b.name.toLowerCase())
);

interface StoreContextValue {
  products: SparePart[];
  firestoreProductsCount: number;
  loadingProducts: boolean;
  categories: CategoryRecord[];
  carBrands: CarBrandRecord[];
  storeSettings: StoreSettings;
  loadingSettings: boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [firestoreProducts, setFirestoreProducts] = useState<SparePart[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [firestoreCategories, setFirestoreCategories] = useState<CategoryRecord[]>([]);
  const [firestoreBrands, setFirestoreBrands] = useState<CarBrandRecord[]>([]);
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(DEFAULT_STORE_SETTINGS);
  const [loadingSettings, setLoadingSettings] = useState(true);

  useEffect(() => {
    const unsubProducts = subscribeToProducts(
      (items) => {
        setFirestoreProducts(items);
        setLoadingProducts(false);
      },
      () => {
        setLoadingProducts(false);
      }
    );

    const unsubCategories = subscribeToCategories(
      (items) => setFirestoreCategories(items),
      () => {}
    );

    const unsubBrands = subscribeToCarBrands(
      (items) => setFirestoreBrands(items),
      () => {}
    );

    const unsubSettings = subscribeToStoreSettings((settings) => {
      setStoreSettings(settings);
      setLoadingSettings(false);
    });

    return () => {
      unsubProducts();
      unsubCategories();
      unsubBrands();
      unsubSettings();
    };
  }, []);

  const products =
    firestoreProducts.length > 0 || storeSettings.catalogInitialized
      ? firestoreProducts
      : SEED_SPARE_PARTS;

  const categories =
    firestoreCategories.length > 0 ? firestoreCategories : DEFAULT_CATEGORIES;

  const carBrands =
    firestoreBrands.length > 0
      ? firestoreBrands.map((b) => ({
          ...b,
          isPopularInArmenia:
            b.isPopularInArmenia ?? POPULAR_BRAND_NAMES.has(b.name.toLowerCase()),
        }))
      : DEFAULT_CAR_BRANDS;

  return (
    <StoreContext.Provider
      value={{
        products,
        firestoreProductsCount: firestoreProducts.length,
        loadingProducts,
        categories,
        carBrands,
        storeSettings,
        loadingSettings,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}
