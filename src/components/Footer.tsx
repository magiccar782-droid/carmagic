import { Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildInstagramHref, buildPhoneHref } from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';
import { CarMagicLogo } from './CarMagicLogo';

export function Footer() {
  const { lang, t } = useI18n();
  const { storeSettings } = useStore();
  const { navigate } = useRouter();

  const linkClass = 'text-xs text-[#A5AAB2] hover:text-[#FFFFFF] transition-colors';

  const go = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(path);
  };

  const phoneHref = buildPhoneHref(storeSettings);
  const instagramHref = buildInstagramHref(storeSettings);

  return (
    <footer className="bg-[#14171C] border-t border-[#292E36] pb-20 md:pb-0">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3 min-w-0">
            <CarMagicLogo size="sm" />
            <p className="text-xs text-[#A5AAB2] leading-relaxed max-w-sm">
              {t.footer.policyNote}
            </p>
            <div className="space-y-1.5 text-xs text-[#D1D5DB]">
              <div className="flex items-center gap-2 min-w-0">
                <Phone className="w-3.5 h-3.5 text-[#E32636] shrink-0" />
                {phoneHref ? (
                  <a href={phoneHref} className="font-mono tabular-nums hover:text-[#E32636] transition-colors truncate">
                    {storeSettings.phoneDisplay}
                  </a>
                ) : (
                  <span className="font-mono tabular-nums text-[#A5AAB2] truncate">
                    {storeSettings.phoneDisplay}
                  </span>
                )}
              </div>
              <div className="flex items-start gap-2 min-w-0">
                <MapPin className="w-3.5 h-3.5 text-[#A5AAB2] shrink-0 mt-0.5" />
                <span className="text-[#A5AAB2] break-words">{storeSettings.address[lang]}</span>
              </div>
              <div className="flex items-start gap-2 min-w-0">
                <Clock className="w-3.5 h-3.5 text-[#A5AAB2] shrink-0 mt-0.5" />
                <span className="text-[#A5AAB2] break-words">{storeSettings.workingHours[lang]}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <div className="text-xs font-semibold text-[#FFFFFF]">{t.footer.pagesHeading}</div>
            <ul className="space-y-2">
              <li><a href="/catalog" onClick={go('/catalog')} className={linkClass}>{t.nav.catalog}</a></li>
              <li><a href="/brands" onClick={go('/brands')} className={linkClass}>{t.nav.brands}</a></li>
              <li><a href="/categories" onClick={go('/categories')} className={linkClass}>{t.nav.categories}</a></li>
              <li><a href="/vin-search" onClick={go('/vin-search')} className={linkClass}>{t.nav.vinSearch}</a></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            <div className="text-xs font-semibold text-[#FFFFFF]">{t.footer.supportHeading}</div>
            <ul className="space-y-2">
              <li><a href="/about" onClick={go('/about')} className={linkClass}>{t.nav.about}</a></li>
              <li><a href="/contact" onClick={go('/contact')} className={linkClass}>{t.nav.contact}</a></li>
              <li><a href="/privacy" onClick={go('/privacy')} className={linkClass}>{t.nav.privacy}</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#292E36] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#A5AAB2]">
          <span>{t.footer.rights}</span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#E32636]" />
              <span>{storeSettings.instagramHandle || 'Instagram'}</span>
            </a>
            {storeSettings.email && <span>{storeSettings.email}</span>}
          </div>
        </div>
      </div>
    </footer>
  );
}
