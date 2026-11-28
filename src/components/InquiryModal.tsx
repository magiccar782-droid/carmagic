import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SparePart } from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { InquiryForm } from './InquiryForm';

interface InquiryModalProps {
  open: boolean;
  selectedPart: SparePart | null;
  prefilledVehicle: string;
  onClose: () => void;
}

export function InquiryModal({
  open,
  selectedPart,
  prefilledVehicle,
  onClose,
}: InquiryModalProps) {
  const { t } = useI18n();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D10]/80 backdrop-blur-sm p-4 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl bg-[#1A1E24] rounded-2xl border border-[#292E36] shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#292E36] bg-[#14171C]">
              <div>
                <h2 id="inquiry-modal-title" className="font-display text-lg font-bold text-[#FFFFFF]">
                  {t.details.inquireThisPart}
                </h2>
                <p className="text-xs text-[#A5AAB2] mt-0.5">{t.hero.noPricePolicy}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.details.close}
                className="p-2 rounded-lg text-[#A5AAB2] hover:text-[#FFFFFF] hover:bg-[#1A1E24] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 max-h-[82vh] overflow-y-auto">
              <InquiryForm
                selectedPart={selectedPart}
                prefilledVehicle={prefilledVehicle}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
