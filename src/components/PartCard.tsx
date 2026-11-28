import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { motion } from 'motion/react';
import { AvailabilityStatus, getPrimaryImage, isDemoPart, SparePart } from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { PartImage } from './PartImage';

interface PartCardProps {
  part: SparePart;
  onSelectPart: (part: SparePart) => void;
  onAskPrice: (part: SparePart) => void;
}

function getAvailabilityColor(status: AvailabilityStatus): string {
  if (status === 'available') return 'text-[#34D399]';
  if (status === 'by_order') return 'text-[#FBBF24]';
  return 'text-[#FCA5A5]';
}

export function PartCard({ part, onSelectPart, onAskPrice }: PartCardProps) {
  const { lang, t } = useI18n();
  const [copied, setCopied] = useState(false);

  const fitsSummary = (part.fitment || [])
    .slice(0, 2)
    .map((f) => `${f.make} ${f.model}`)
    .join(', ');
  const moreCount = (part.fitment || []).length > 2 ? ` +${part.fitment.length - 2}` : '';

  const handleCopyCode = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(part.oemNumber || part.sku).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="group min-w-0 bg-[#1A1E24] border border-[#292E36] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3A414D] hover:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.65)]"
    >
      <a
        href={`/parts/${part.id}`}
        onClick={(e) => {
          e.preventDefault();
          onSelectPart(part);
        }}
        className="relative aspect-[4/3] w-full bg-[#14171C] overflow-hidden block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636]"
      >
        <PartImage
          src={getPrimaryImage(part)}
          alt={part.name[lang]}
          zoomCrop={part.category === 'suspension'}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#1A1E24]/70 to-transparent"
        />
      </a>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4 min-w-0">
        <div className="space-y-2.5 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A5AAB2] tracking-[0.01em] min-w-0">
            <span className="font-semibold text-[#E32636] truncate">
              {t.categories[part.category]}
            </span>
            <span aria-hidden="true">·</span>
            <span className={part.grade === 'oem' ? 'font-semibold text-[#FFFFFF]' : 'font-medium text-[#D1D5DB]'}>
              {t.grades[part.grade]}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{part.manufacturer}</span>
          </div>

          <h3 className="font-display text-base font-semibold leading-snug text-[#FFFFFF] tracking-[0.01em]">
            <a
              href={`/parts/${part.id}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectPart(part);
              }}
              className="hover:text-[#E32636] transition-colors focus-visible:outline-none focus-visible:underline"
            >
              {part.name[lang]}
            </a>
          </h3>

          <div className="flex items-center justify-between gap-2 pt-0.5 min-w-0">
            <div className="min-w-0 space-y-0.5 text-xs text-[#A5AAB2]">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="shrink-0">{t.catalog.skuLabel}:</span>
                <span className="font-mono tabular-nums font-medium text-[#D1D5DB] truncate">
                  {part.sku}
                </span>
              </div>
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="shrink-0">{t.catalog.oemCodeLabel}:</span>
                <span className="font-mono tabular-nums font-medium text-[#FFFFFF] truncate">
                  {part.oemNumber}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              title={t.catalog.copyOem}
              className="inline-flex items-center gap-1 text-xs text-[#A5AAB2] hover:text-[#FFFFFF] px-2 py-1 rounded-md hover:bg-[#14171C] transition-colors shrink-0 whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#34D399]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? t.catalog.copied : t.catalog.copyOem}</span>
            </button>
          </div>

          <p className="text-xs text-[#A5AAB2] leading-relaxed line-clamp-2 tracking-[0.01em]">
            <span className="font-medium text-[#FFFFFF]">{t.catalog.fitsLabel} </span>
            {fitsSummary}
            {moreCount}
          </p>
        </div>

        <div className="pt-3.5 border-t border-[#292E36] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`text-xs font-medium truncate ${getAvailabilityColor(part.availability)}`}>
              {t.availability[part.availability]}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              {isDemoPart(part.id) && (
                <span className="text-[11px] font-medium text-[#A5AAB2] border border-[#292E36] bg-[#14171C] px-1.5 py-0.5 rounded">
                  {t.catalog.demoBadge}
                </span>
              )}
              {part.isRecent && (
                <span className="text-[11px] font-semibold text-[#E32636]">
                  {t.catalog.recentTag}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onSelectPart(part)}
              className="min-h-[40px] py-2 px-2.5 text-xs font-medium text-[#FFFFFF] bg-[#14171C] hover:bg-[#0B0D10] border border-[#292E36] hover:border-[#4B5563] rounded-lg transition-colors truncate"
            >
              {t.catalog.viewDetailsBtn}
            </button>
            <button
              type="button"
              onClick={() => onAskPrice(part)}
              className="min-h-[40px] py-2 px-2.5 text-xs font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1E24]"
            >
              {t.catalog.askPriceBtn}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
