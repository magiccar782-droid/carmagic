import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy, Instagram, MessageCircle, Phone } from 'lucide-react';
import { PartCard } from '../components/PartCard';
import { PartImage } from '../components/PartImage';
import { useStore } from '../context/StoreContext';
import {
  buildInstagramHref,
  buildPhoneHref,
  buildWhatsappHref,
  CATEGORY_IMAGES,
  isDemoPart,
  SparePart,
} from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { formatTemplate } from '../i18n/translations';
import { useRouter } from '../router';
import { fetchProductById } from '../services/firestoreCatalog';

interface ProductDetailPageProps {
  partId: string;
  onAskPrice: (part: SparePart) => void;
}

export function ProductDetailPage({ partId, onAskPrice }: ProductDetailPageProps) {
  const { lang, t } = useI18n();
  const { products, loadingProducts, storeSettings } = useStore();
  const { navigate } = useRouter();

  const [fetchedPart, setFetchedPart] = useState<SparePart | null>(null);
  const [fetchingSingle, setFetchingSingle] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const partFromStore = useMemo(
    () => products.find((p) => p.id === partId) ?? null,
    [products, partId]
  );

  useEffect(() => {
    setActiveImageIdx(0);
    setCopied(false);
    if (partFromStore) {
      setFetchedPart(null);
      return;
    }
    let cancelled = false;
    setFetchingSingle(true);
    fetchProductById(partId)
      .then((res) => {
        if (!cancelled) setFetchedPart(res);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setFetchingSingle(false);
      });
    return () => {
      cancelled = true;
    };
  }, [partId, partFromStore]);

  const part = partFromStore ?? fetchedPart;

  const galleryImages = useMemo(() => {
    if (!part) return [];
    const list = Array.isArray(part.images) ? part.images.filter(Boolean) : [];
    return list.length > 0 ? list : [CATEGORY_IMAGES[part.category] || CATEGORY_IMAGES.other];
  }, [part]);

  const relatedParts = useMemo(() => {
    if (!part) return [];
    return products
      .filter((p) => p.id !== part.id && p.category === part.category)
      .slice(0, 3);
  }, [products, part]);

  if (!part && (loadingProducts || fetchingSingle)) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="bg-[#1A1E24] border border-[#292E36] rounded-2xl h-96 animate-pulse" />
      </div>
    );
  }

  if (!part) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <div className="bg-[#1A1E24] border border-[#292E36] rounded-2xl p-8 max-w-xl mx-auto text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#FFFFFF]">
            {t.details.notFoundTitle}
          </h1>
          <p className="text-sm text-[#A5AAB2]">{t.details.notFoundBody}</p>
          <button
            type="button"
            onClick={() => navigate('/catalog')}
            className="px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors"
          >
            {t.details.backToCatalog}
          </button>
        </div>
      </div>
    );
  }

  const whatsappMessage = formatTemplate(t.details.whatsappPartTemplate, {
    part: part.name[lang],
    sku: part.sku,
    oem: part.oemNumber,
    manufacturer: part.manufacturer,
  });

  const phoneHref = buildPhoneHref(storeSettings);
  const whatsappHref = buildWhatsappHref(storeSettings, whatsappMessage);
  const instagramHref = buildInstagramHref(storeSettings);

  const handleCopyCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(part.sku || part.oemNumber).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const activeSrc = galleryImages[activeImageIdx] || galleryImages[0];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-12 min-w-0">
      <div>
        <button
          type="button"
          onClick={() => navigate('/catalog')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#A5AAB2] hover:text-[#FFFFFF] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.details.backToCatalog}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Product Image Gallery */}
        <div className="lg:col-span-5 space-y-4 min-w-0">
          <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#14171C] border border-[#292E36]">
            <PartImage
              src={activeSrc}
              alt={part.name[lang]}
              zoomCrop={part.category === 'suspension'}
              priority
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="space-y-2">
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl.slice(0, 32)}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`${part.name[lang]} ${idx + 1}`}
                    className={`aspect-[4/3] rounded-lg overflow-hidden bg-[#14171C] border transition-all ${
                      idx === activeImageIdx
                        ? 'border-[#E32636] ring-2 ring-[#E32636]/40'
                        : 'border-[#292E36] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <PartImage src={imgUrl} alt={`${part.name[lang]} ${idx + 1}`} />
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-[#A5AAB2]">{t.details.galleryHint}</p>
            </div>
          )}

          <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-4 text-xs text-[#A5AAB2] leading-relaxed">
            {t.details.pricePolicyNote}
          </div>
        </div>

        {/* Right Details & Zero-Price Contact Actions */}
        <div className="lg:col-span-7 space-y-6 min-w-0">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#A5AAB2]">
              <span className="font-semibold text-[#E32636]">{t.categories[part.category]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#FFFFFF]">{t.grades[part.grade]}</span>
              <span aria-hidden="true">·</span>
              <span>{part.manufacturer}</span>
              {isDemoPart(part.id) && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[11px] font-medium text-[#FBBF24] border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-2 py-0.5 rounded">
                    {t.catalog.demoBadge}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight break-words">
              {part.name[lang]}
            </h1>

            <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
              {part.shortDescription[lang]}
            </p>

            {isDemoPart(part.id) && (
              <div className="bg-[#14171C] border border-[#FBBF24]/30 rounded-xl px-4 py-2.5 text-xs text-[#FDE68A] leading-relaxed">
                {t.details.demoNotice}
              </div>
            )}
          </div>

          {/* Core Key-Value Metadata (No Price) */}
          <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <div className="text-[#A5AAB2]">
                {t.catalog.skuLabel} · {t.details.oemNumber}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm font-bold text-[#FFFFFF] tabular-nums">
                  {part.sku}
                </span>
                <span className="font-mono text-xs text-[#A5AAB2] tabular-nums">
                  ({part.oemNumber})
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 text-xs text-[#A5AAB2] hover:text-[#FFFFFF] px-2 py-0.5 rounded bg-[#14171C] border border-[#292E36]"
                >
                  {copied ? <Check className="w-3 h-3 text-[#34D399]" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? t.catalog.copied : t.catalog.copyOem}</span>
                </button>
              </div>
            </div>

            <div>
              <div className="text-[#A5AAB2]">{t.details.availability}</div>
              <div
                className={`mt-1 text-sm font-semibold ${
                  part.availability === 'available'
                    ? 'text-[#34D399]'
                    : part.availability === 'by_order'
                    ? 'text-[#FBBF24]'
                    : 'text-[#FCA5A5]'
                }`}
              >
                {t.availability[part.availability]}
              </div>
            </div>

            <div>
              <div className="text-[#A5AAB2]">{t.details.manufacturer}</div>
              <div className="mt-1 text-sm font-medium text-[#FFFFFF]">{part.manufacturer}</div>
            </div>

            <div>
              <div className="text-[#A5AAB2]">{t.details.origin}</div>
              <div className="mt-1 text-sm font-medium text-[#FFFFFF]">
                {part.originCountry?.[lang] || '-'}
              </div>
            </div>

            <div>
              <div className="text-[#A5AAB2]">{t.details.warranty}</div>
              <div className="mt-1 text-sm font-medium text-[#FFFFFF]">
                {part.warranty?.[lang] || '-'}
              </div>
            </div>

            <div>
              <div className="text-[#A5AAB2]">{t.contactPage.phoneLabel}</div>
              <div className="mt-1 text-sm font-mono font-medium text-[#FFFFFF]">
                {storeSettings.phoneDisplay}
              </div>
            </div>

            {part.crossNumbers && part.crossNumbers.length > 0 && (
              <div className="sm:col-span-2 pt-2 border-t border-[#292E36]">
                <div className="text-[#A5AAB2]">{t.details.crossRef}</div>
                <div className="mt-1 font-mono text-xs text-[#D1D5DB] break-all">
                  {part.crossNumbers.join(' · ')}
                </div>
              </div>
            )}
          </div>

          {/* 3 Primary Contact Actions: Call, WhatsApp (prefilled with product name + SKU), Instagram */}
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {phoneHref ? (
                <a
                  href={phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors text-center"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{t.details.callStore}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onAskPrice(part)}
                  title={t.details.placeholderPhoneNote}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors text-center"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{t.details.callStore}</span>
                </button>
              )}

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#FFFFFF] bg-[#1A1E24] border border-[#292E36] hover:border-[#34D399] rounded-lg transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#34D399] shrink-0" />
                <span>{t.details.whatsapp}</span>
              </a>

              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#FFFFFF] bg-[#1A1E24] border border-[#292E36] hover:border-[#E32636] rounded-lg transition-colors text-center"
              >
                <Instagram className="w-4 h-4 text-[#E32636] shrink-0" />
                <span>{t.details.instagram}</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => onAskPrice(part)}
              className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold text-[#D1D5DB] hover:text-[#FFFFFF] bg-[#14171C] border border-[#292E36] hover:border-[#4B5563] rounded-lg transition-colors"
            >
              {t.details.inquireThisPart}
            </button>
          </div>

          {/* Full Description */}
          {part.fullDescription?.[lang] && (
            <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-5 space-y-2">
              <h2 className="font-display text-base font-bold text-[#FFFFFF]">
                {t.details.fullDescriptionTitle}
              </h2>
              <p className="text-sm text-[#D1D5DB] leading-relaxed whitespace-pre-line">
                {part.fullDescription[lang]}
              </p>
            </div>
          )}

          {/* Compatible Vehicles Table */}
          <div className="space-y-3">
            <h2 className="font-display text-base font-bold text-[#FFFFFF]">
              {t.details.compatibleVehicles}
            </h2>
            <div className="overflow-x-auto bg-[#1A1E24] border border-[#292E36] rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#14171C] border-b border-[#292E36] text-[#A5AAB2]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">{t.details.vehicleMakeModel}</th>
                    <th className="py-2.5 px-4 font-medium">{t.details.years}</th>
                    <th className="py-2.5 px-4 font-medium">{t.details.engine}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#292E36] text-[#D1D5DB]">
                  {(part.fitment || []).map((fit, idx) => (
                    <tr key={`${fit.make}-${fit.model}-${idx}`}>
                      <td className="py-2.5 px-4 font-medium text-[#FFFFFF]">
                        {fit.make} {fit.model}
                      </td>
                      <td className="py-2.5 px-4 font-mono tabular-nums">{fit.years}</td>
                      <td className="py-2.5 px-4">{fit.engine}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#A5AAB2] leading-relaxed">
              {t.details.compatibilityDisclaimer}
            </p>
          </div>

          {/* Technical Specifications */}
          {part.specs && part.specs.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-display text-base font-bold text-[#FFFFFF]">
                {t.details.specifications}
              </h2>
              <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl divide-y divide-[#292E36] text-xs">
                {part.specs.map((spec, idx) => (
                  <div key={idx} className="px-4 py-3 flex items-center justify-between gap-4">
                    <span className="text-[#A5AAB2]">{spec.label[lang]}</span>
                    <span className="font-medium text-[#FFFFFF] text-right">{spec.value[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedParts.length > 0 && (
        <div className="pt-8 border-t border-[#292E36] space-y-6">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#FFFFFF]">
            {t.details.relatedTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedParts.map((rel) => (
              <PartCard
                key={rel.id}
                part={rel}
                onSelectPart={(p) => navigate(`/parts/${p.id}`)}
                onAskPrice={(p) => onAskPrice(p)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
