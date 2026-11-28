import { Instagram, MessageCircle, Phone } from 'lucide-react';
import {
  buildInstagramHref,
  buildPhoneHref,
  buildWhatsappHref,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';

export function MobileFloatingContact() {
  const { t } = useI18n();
  const { storeSettings } = useStore();
  const { pathname, navigate } = useRouter();

  if (pathname.startsWith('/admin')) {
    return null;
  }

  const phoneHref = buildPhoneHref(storeSettings);
  const whatsappHref = buildWhatsappHref(storeSettings);
  const instagramHref = buildInstagramHref(storeSettings);

  return (
    <div
      className="md:hidden fixed bottom-3 inset-x-3 z-40 pointer-events-none"
      aria-label="Quick Contact Actions"
    >
      <div className="pointer-events-auto max-w-md mx-auto bg-[#14171C]/95 backdrop-blur-md border border-[#292E36] rounded-2xl p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.75)] grid grid-cols-3 gap-1.5">
        {phoneHref ? (
          <a
            href={phoneHref}
            className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#E32636] hover:bg-[#C61D2C] text-[#FFFFFF] text-xs font-semibold transition-colors truncate"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t.floatingContact.call}</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#E32636] hover:bg-[#C61D2C] text-[#FFFFFF] text-xs font-semibold transition-colors truncate"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t.floatingContact.call}</span>
          </button>
        )}

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#1A1E24] hover:bg-[#222730] border border-[#292E36] text-[#FFFFFF] text-xs font-semibold transition-colors truncate"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#34D399] shrink-0" />
          <span className="truncate">{t.floatingContact.whatsapp}</span>
        </a>

        <a
          href={instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#1A1E24] hover:bg-[#222730] border border-[#292E36] text-[#FFFFFF] text-xs font-semibold transition-colors truncate"
        >
          <Instagram className="w-3.5 h-3.5 text-[#E32636] shrink-0" />
          <span className="truncate">{t.floatingContact.instagram}</span>
        </a>
      </div>
    </div>
  );
}
