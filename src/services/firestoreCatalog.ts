import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  ALL_CATEGORIES,
  AvailabilityStatus,
  BRAND_SHOWCASE,
  CATEGORY_IMAGES,
  CarBrandRecord,
  CategoryRecord,
  DEFAULT_STORE_SETTINGS,
  InquiryChannel,
  InquiryType,
  LocalizedText,
  PartCategory,
  PartGrade,
  PartSpec,
  SEED_SPARE_PARTS,
  SparePart,
  StoreSettings,
  VehicleFitment,
  VinInquiryRecord,
  VinInquiryStatus,
} from '../data/catalog';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { TRANSLATIONS } from '../i18n/translations';

const PRODUCTS_COL = 'products';
const CATEGORIES_COL = 'categories';
const CAR_BRANDS_COL = 'carBrands';
const INQUIRIES_COL = 'vinInquiries';
const SETTINGS_DOC = doc(db, 'siteSettings', 'store');
const LEGACY_SETTINGS_DOC = doc(db, 'settings', 'store');

function clampStr(val: unknown, max: number, fallback = ''): string {
  const s = typeof val === 'string' ? val.trim() : fallback;
  return s.slice(0, max);
}

function sanitizeLocalized(obj: Partial<LocalizedText> | undefined, max: number, fallback = ''): LocalizedText {
  const hy = clampStr(obj?.hy, max) || clampStr(obj?.en, max) || clampStr(obj?.ru, max) || clampStr(fallback, max);
  const ru = clampStr(obj?.ru, max) || hy;
  const en = clampStr(obj?.en, max) || hy;
  return { hy, ru, en };
}

export function sanitizeProductId(rawId: string): string {
  const cleaned = rawId.trim().replace(/[^a-zA-Z0-9_\-]/g, '-').replace(/-+/g, '-');
  if (cleaned.length >= 2) return cleaned.slice(0, 64);
  return `cm-part-${Date.now().toString(36)}`;
}

function sanitizeFitment(fitment: VehicleFitment[]): VehicleFitment[] {
  const list = (Array.isArray(fitment) ? fitment : [])
    .filter((f) => f && f.make?.trim() && f.model?.trim())
    .slice(0, 25)
    .map((f) => ({
      make: clampStr(f.make, 60),
      model: clampStr(f.model, 60),
      years: clampStr(f.years || `${f.yearFrom || 2015}–${f.yearTo || 2024}`, 30),
      yearFrom: Number.isFinite(Number(f.yearFrom)) ? Math.round(Number(f.yearFrom)) : 2015,
      yearTo: Number.isFinite(Number(f.yearTo)) ? Math.round(Number(f.yearTo)) : 2024,
      engine: clampStr(f.engine || 'All', 60),
    }));

  if (list.length === 0) {
    list.push({
      make: 'Toyota',
      model: 'Camry',
      years: '2015–2024',
      yearFrom: 2015,
      yearTo: 2024,
      engine: 'All',
    });
  }
  return list;
}

function sanitizeSpecs(specs: PartSpec[]): PartSpec[] {
  return (Array.isArray(specs) ? specs : [])
    .filter((s) => s && (s.label?.hy || s.label?.en || s.label?.ru))
    .slice(0, 25)
    .map((s) => ({
      label: sanitizeLocalized(s.label, 120),
      value: sanitizeLocalized(s.value, 240, '-'),
    }));
}

function buildProductWritePayload(part: SparePart, isCreate: boolean, existingCreatedAt?: unknown) {
  const category: PartCategory = ALL_CATEGORIES.includes(part.category) ? part.category : 'other';
  const grade: PartGrade = part.grade === 'oem' ? 'oem' : 'aftermarket';
  const validAvailability: AvailabilityStatus[] = ['available', 'by_order', 'temporarily_unavailable'];
  const availability: AvailabilityStatus = validAvailability.includes(part.availability)
    ? part.availability
    : 'available';

  const id = sanitizeProductId(part.id);
  const images = (Array.isArray(part.images) ? part.images : [])
    .map((u) => clampStr(u, 200000))
    .filter(Boolean)
    .slice(0, 6);
  if (images.length === 0) {
    images.push(CATEGORY_IMAGES[category]);
  }

  const crossNumbers = (Array.isArray(part.crossNumbers) ? part.crossNumbers : [])
    .map((c) => clampStr(c, 64))
    .filter(Boolean)
    .slice(0, 15);

  const name = sanitizeLocalized(part.name, 180, part.sku || 'Spare Part');
  const shortDescription = sanitizeLocalized(
    part.shortDescription,
    500,
    `${part.manufacturer || 'CarMagic'} — ${name.hy}`
  );
  const fullDescription = sanitizeLocalized(part.fullDescription, 2500, shortDescription.hy);

  return {
    id,
    sku: clampStr(part.sku || id.toUpperCase(), 64, 'CM-SKU'),
    oemNumber: clampStr(part.oemNumber || part.sku, 64, 'N/A'),
    crossNumbers,
    name,
    shortDescription,
    fullDescription,
    category,
    grade,
    manufacturer: clampStr(part.manufacturer, 80, 'CarMagic'),
    originCountry: sanitizeLocalized(part.originCountry, 100, part.manufacturer || 'OEM'),
    warranty: sanitizeLocalized(part.warranty, 100, '12 months'),
    availability,
    images,
    fitment: sanitizeFitment(part.fitment),
    specs: sanitizeSpecs(part.specs),
    isFeatured: Boolean(part.isFeatured),
    isRecent: Boolean(part.isRecent),
    popularity: Number.isFinite(Number(part.popularity)) ? Number(part.popularity) : 80,
    createdAt: isCreate ? serverTimestamp() : existingCreatedAt || serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

export function subscribeToProducts(
  onData: (products: SparePart[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const q = query(collection(db, PRODUCTS_COL));
  return onSnapshot(
    q,
    (snapshot) => {
      const list: SparePart[] = snapshot.docs.map((d) => d.data() as SparePart);
      onData(list);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, PRODUCTS_COL);
      }
    }
  );
}

export async function fetchProductById(productId: string): Promise<SparePart | null> {
  const safeId = sanitizeProductId(productId);
  const path = `${PRODUCTS_COL}/${safeId}`;
  try {
    const snap = await getDoc(doc(db, PRODUCTS_COL, safeId));
    if (!snap.exists()) return null;
    return snap.data() as SparePart;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveProductToFirestore(
  part: SparePart,
  isCreate: boolean
): Promise<SparePart> {
  const id = sanitizeProductId(part.id);
  const path = `${PRODUCTS_COL}/${id}`;
  try {
    let existingCreatedAt = part.createdAt;
    if (!isCreate && !existingCreatedAt) {
      const existingSnap = await getDoc(doc(db, PRODUCTS_COL, id));
      if (existingSnap.exists()) {
        existingCreatedAt = existingSnap.data().createdAt;
      } else {
        isCreate = true;
      }
    }
    const payload = buildProductWritePayload({ ...part, id }, isCreate, existingCreatedAt);
    await setDoc(doc(db, PRODUCTS_COL, id), payload);
    return { ...part, id };
  } catch (error) {
    handleFirestoreError(error, isCreate ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteProductFromFirestore(productId: string): Promise<void> {
  const safeId = sanitizeProductId(productId);
  const path = `${PRODUCTS_COL}/${safeId}`;
  try {
    await deleteDoc(doc(db, PRODUCTS_COL, safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function bulkUpsertProducts(
  items: { part: SparePart; isNew: boolean; existingCreatedAt?: unknown }[]
): Promise<void> {
  if (items.length === 0) return;
  const CHUNK_SIZE = 350;
  try {
    for (let i = 0; i < items.length; i += CHUNK_SIZE) {
      const batch = writeBatch(db);
      const slice = items.slice(i, i + CHUNK_SIZE);
      for (const entry of slice) {
        const id = sanitizeProductId(entry.part.id);
        const payload = buildProductWritePayload(
          { ...entry.part, id },
          entry.isNew,
          entry.existingCreatedAt
        );
        batch.set(doc(db, PRODUCTS_COL, id), payload);
      }
      await batch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, PRODUCTS_COL);
  }
}

const BATCH_CHUNK_SIZE = 350;

interface QueuedBatchWrite {
  ref: ReturnType<typeof doc>;
  data: Record<string, unknown>;
}

async function commitQueuedWrites(
  writes: QueuedBatchWrite[],
  onProgress?: (done: number, total: number) => void
): Promise<void> {
  const total = writes.length;
  if (total === 0) {
    onProgress?.(0, 0);
    return;
  }
  onProgress?.(0, total);
  for (let i = 0; i < total; i += BATCH_CHUNK_SIZE) {
    const batch = writeBatch(db);
    const slice = writes.slice(i, i + BATCH_CHUNK_SIZE);
    for (const item of slice) {
      batch.set(item.ref, item.data);
    }
    await batch.commit();
    onProgress?.(Math.min(i + slice.length, total), total);
  }
}

export async function seedStarterCatalog(
  currentSettings: StoreSettings,
  onProgress?: (done: number, total: number) => void
): Promise<number> {
  try {
    const [existingProductsSnap, existingCatsSnap, existingBrandsSnap] = await Promise.all([
      getDocs(collection(db, PRODUCTS_COL)),
      getDocs(collection(db, CATEGORIES_COL)),
      getDocs(collection(db, CAR_BRANDS_COL)),
    ]);

    const existingProdIds = new Set(existingProductsSnap.docs.map((d) => d.id));
    const existingSkus = new Set(
      existingProductsSnap.docs
        .map((d) => String(d.data()?.sku || '').trim().toUpperCase())
        .filter(Boolean)
    );
    const existingCatIds = new Set(existingCatsSnap.docs.map((d) => d.id));
    const existingBrandIds = new Set(existingBrandsSnap.docs.map((d) => d.id));

    const writes: QueuedBatchWrite[] = [];

    for (const part of SEED_SPARE_PARTS) {
      const id = sanitizeProductId(part.id);
      const skuNorm = (part.sku || '').trim().toUpperCase();
      if (!existingProdIds.has(id) && (!skuNorm || !existingSkus.has(skuNorm))) {
        const payload = buildProductWritePayload({ ...part, id }, true);
        writes.push({ ref: doc(db, PRODUCTS_COL, id), data: payload });
        existingProdIds.add(id);
        if (skuNorm) existingSkus.add(skuNorm);
      }
    }

    ALL_CATEGORIES.forEach((catId, index) => {
      if (!existingCatIds.has(catId)) {
        writes.push({
          ref: doc(db, CATEGORIES_COL, catId),
          data: {
            id: catId,
            name: {
              hy: TRANSLATIONS.hy.categories[catId],
              ru: TRANSLATIONS.ru.categories[catId],
              en: TRANSLATIONS.en.categories[catId],
            },
            description: {
              hy: TRANSLATIONS.hy.categoriesPage.descriptions[catId],
              ru: TRANSLATIONS.ru.categoriesPage.descriptions[catId],
              en: TRANSLATIONS.en.categoriesPage.descriptions[catId],
            },
            image: CATEGORY_IMAGES[catId],
            order: index + 1,
            updatedAt: serverTimestamp(),
          },
        });
        existingCatIds.add(catId);
      }
    });

    BRAND_SHOWCASE.forEach((brand) => {
      const id = sanitizeProductId(brand.name.toLowerCase());
      if (!existingBrandIds.has(id)) {
        writes.push({
          ref: doc(db, CAR_BRANDS_COL, id),
          data: {
            id,
            name: brand.name,
            country: brand.country,
            popularModels: brand.popularModels.slice(0, 30),
            updatedAt: serverTimestamp(),
          },
        });
        existingBrandIds.add(id);
      }
    });

    await commitQueuedWrites(writes, onProgress);

    if (!currentSettings.catalogInitialized) {
      await saveStoreSettings({ ...currentSettings, catalogInitialized: true });
    }
    return writes.length;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, PRODUCTS_COL);
  }
}

export function subscribeToCategories(
  onData: (categories: CategoryRecord[]) => void,
  onError?: (err: unknown) => void
): () => void {
  return onSnapshot(
    query(collection(db, CATEGORIES_COL)),
    (snapshot) => {
      const list = snapshot.docs
        .map((d) => d.data() as CategoryRecord)
        .sort((a, b) => (a.order || 0) - (b.order || 0));
      onData(list);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, CATEGORIES_COL);
    }
  );
}

async function ensureCategoriesSeeded(): Promise<void> {
  const snap = await getDocs(collection(db, CATEGORIES_COL));
  const existingCatIds = new Set(snap.docs.map((d) => d.id));
  const writes: QueuedBatchWrite[] = [];
  ALL_CATEGORIES.forEach((catId, index) => {
    if (!existingCatIds.has(catId)) {
      writes.push({
        ref: doc(db, CATEGORIES_COL, catId),
        data: {
          id: catId,
          name: {
            hy: TRANSLATIONS.hy.categories[catId],
            ru: TRANSLATIONS.ru.categories[catId],
            en: TRANSLATIONS.en.categories[catId],
          },
          description: {
            hy: TRANSLATIONS.hy.categoriesPage.descriptions[catId],
            ru: TRANSLATIONS.ru.categoriesPage.descriptions[catId],
            en: TRANSLATIONS.en.categoriesPage.descriptions[catId],
          },
          image: CATEGORY_IMAGES[catId],
          order: index + 1,
          updatedAt: serverTimestamp(),
        },
      });
    }
  });
  await commitQueuedWrites(writes);
}

async function ensureCarBrandsSeeded(): Promise<void> {
  const snap = await getDocs(collection(db, CAR_BRANDS_COL));
  const existingBrandIds = new Set(snap.docs.map((d) => d.id));
  const writes: QueuedBatchWrite[] = [];
  BRAND_SHOWCASE.forEach((brand) => {
    const id = sanitizeProductId(brand.name.toLowerCase());
    if (!existingBrandIds.has(id)) {
      writes.push({
        ref: doc(db, CAR_BRANDS_COL, id),
        data: {
          id,
          name: brand.name,
          country: brand.country,
          popularModels: brand.popularModels.slice(0, 30),
          updatedAt: serverTimestamp(),
        },
      });
    }
  });
  await commitQueuedWrites(writes);
}

export async function saveCategoryToFirestore(category: CategoryRecord): Promise<void> {
  const safeId = sanitizeProductId(category.id) as PartCategory;
  const path = `${CATEGORIES_COL}/${safeId}`;
  try {
    await ensureCategoriesSeeded();
    await setDoc(doc(db, CATEGORIES_COL, safeId), {
      id: safeId,
      name: sanitizeLocalized(category.name, 120, safeId),
      description: sanitizeLocalized(category.description, 400, ''),
      image: clampStr(category.image || CATEGORY_IMAGES[safeId] || CATEGORY_IMAGES.other, 500),
      order: Number.isFinite(Number(category.order)) ? Number(category.order) : 99,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeToCarBrands(
  onData: (brands: CarBrandRecord[]) => void,
  onError?: (err: unknown) => void
): () => void {
  return onSnapshot(
    query(collection(db, CAR_BRANDS_COL)),
    (snapshot) => {
      const list = snapshot.docs
        .map((d) => d.data() as CarBrandRecord)
        .sort((a, b) => a.name.localeCompare(b.name));
      onData(list);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, CAR_BRANDS_COL);
    }
  );
}

export async function saveCarBrandToFirestore(brand: CarBrandRecord): Promise<void> {
  const safeId = sanitizeProductId(brand.id || brand.name.toLowerCase());
  const path = `${CAR_BRANDS_COL}/${safeId}`;
  const models = (Array.isArray(brand.popularModels) ? brand.popularModels : [])
    .map((m) => clampStr(m, 80))
    .filter(Boolean)
    .slice(0, 30);
  if (models.length === 0) models.push('Standard');

  try {
    await ensureCarBrandsSeeded();
    await setDoc(doc(db, CAR_BRANDS_COL, safeId), {
      id: safeId,
      name: clampStr(brand.name, 80, safeId),
      country: sanitizeLocalized(brand.country, 100, brand.name),
      popularModels: models,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCarBrandFromFirestore(brandId: string): Promise<void> {
  const safeId = sanitizeProductId(brandId);
  const path = `${CAR_BRANDS_COL}/${safeId}`;
  try {
    await ensureCarBrandsSeeded();
    await deleteDoc(doc(db, CAR_BRANDS_COL, safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitVinInquiryToFirestore(input: {
  inquiryType: InquiryType;
  vin: string;
  phone: string;
  message: string;
  customerName?: string;
  partId?: string;
  partName?: string;
  vehicleInfo?: string;
  channel?: InquiryChannel;
}): Promise<VinInquiryRecord> {
  const id = `cm-inq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const path = `${INQUIRIES_COL}/${id}`;

  const validChannels: InquiryChannel[] = ['call', 'whatsapp', 'instagram', 'viber', 'telegram'];
  const channel: InquiryChannel =
    input.channel && validChannels.includes(input.channel) ? input.channel : 'whatsapp';

  const payload = {
    id,
    inquiryType: input.inquiryType,
    vin: clampStr(input.vin.toUpperCase(), 17),
    phone: clampStr(input.phone, 32),
    message: clampStr(input.message, 1500),
    customerName: clampStr(input.customerName, 120),
    partId: clampStr(input.partId, 64),
    partName: clampStr(input.partName, 200),
    vehicleInfo: clampStr(input.vehicleInfo, 160),
    channel,
    status: 'new' as VinInquiryStatus,
    adminNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, INQUIRIES_COL, id), payload);
    return {
      ...payload,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeToVinInquiries(
  onData: (inquiries: VinInquiryRecord[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const q = query(collection(db, INQUIRIES_COL), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs.map((d) => d.data() as VinInquiryRecord);
      onData(list);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, INQUIRIES_COL);
      }
    }
  );
}

export async function updateVinInquiryStatus(
  inquiryId: string,
  status: VinInquiryStatus,
  adminNotes = ''
): Promise<void> {
  const safeId = sanitizeProductId(inquiryId);
  const path = `${INQUIRIES_COL}/${safeId}`;
  try {
    await updateDoc(doc(db, INQUIRIES_COL, safeId), {
      status,
      adminNotes: clampStr(adminNotes, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteVinInquiry(inquiryId: string): Promise<void> {
  const safeId = sanitizeProductId(inquiryId);
  const path = `${INQUIRIES_COL}/${safeId}`;
  try {
    await deleteDoc(doc(db, INQUIRIES_COL, safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeToStoreSettings(
  onData: (settings: StoreSettings) => void
): () => void {
  return onSnapshot(
    SETTINGS_DOC,
    async (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data() as Partial<StoreSettings>;
        onData({
          ...DEFAULT_STORE_SETTINGS,
          ...data,
          address: {
            ...DEFAULT_STORE_SETTINGS.address,
            ...(data.address || {}),
          },
          workingHours: {
            ...DEFAULT_STORE_SETTINGS.workingHours,
            ...(data.workingHours || {}),
          },
        });
      } else {
        try {
          const legacySnap = await getDoc(LEGACY_SETTINGS_DOC);
          if (legacySnap.exists()) {
            const legacy = legacySnap.data() as Partial<StoreSettings>;
            onData({
              ...DEFAULT_STORE_SETTINGS,
              ...legacy,
              address: { ...DEFAULT_STORE_SETTINGS.address, ...(legacy.address || {}) },
              workingHours: {
                ...DEFAULT_STORE_SETTINGS.workingHours,
                ...(legacy.workingHours || {}),
              },
            });
            return;
          }
        } catch {
          // Ignore legacy read fallback errors
        }
        onData(DEFAULT_STORE_SETTINGS);
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, 'siteSettings/store');
    }
  );
}

export async function saveStoreSettings(settings: StoreSettings): Promise<void> {
  const payload = {
    phoneDisplay: clampStr(settings.phoneDisplay, 40),
    whatsappNumber: clampStr(settings.whatsappNumber, 40),
    instagramUrl: clampStr(settings.instagramUrl, 300),
    instagramHandle: clampStr(settings.instagramHandle, 80),
    viberNumber: clampStr(settings.viberNumber, 40),
    telegramUsername: clampStr(settings.telegramUsername, 80),
    facebookUrl: clampStr(settings.facebookUrl, 300),
    email: clampStr(settings.email, 120),
    address: {
      hy: clampStr(settings.address?.hy, 250),
      ru: clampStr(settings.address?.ru, 250),
      en: clampStr(settings.address?.en, 250),
    },
    workingHours: {
      hy: clampStr(settings.workingHours?.hy, 160),
      ru: clampStr(settings.workingHours?.ru, 160),
      en: clampStr(settings.workingHours?.en, 160),
    },
    mapQuery: clampStr(settings.mapQuery, 300),
    mapEmbedUrl: clampStr(settings.mapEmbedUrl, 600),
    catalogInitialized: Boolean(settings.catalogInitialized),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(SETTINGS_DOC, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteSettings/store');
  }
}

export function formatFirestoreTimestamp(ts: unknown): string {
  if (!ts) return '';
  if (ts instanceof Timestamp) {
    return ts.toDate().toLocaleString();
  }
  if (typeof ts === 'object' && ts !== null && 'seconds' in ts) {
    const sec = Number((ts as { seconds: number }).seconds);
    if (Number.isFinite(sec)) {
      return new Date(sec * 1000).toLocaleString();
    }
  }
  if (typeof ts === 'string') {
    const d = new Date(ts);
    return Number.isNaN(d.getTime()) ? ts : d.toLocaleString();
  }
  return '';
}
