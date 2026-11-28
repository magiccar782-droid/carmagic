import { ArrowRight, Clock, Instagram, MapPin, MessageCircle, Phone, ShieldCheck, Wrench } from 'lucide-react';
import { PartImage } from '../components/PartImage';
import { useStore } from '../context/StoreContext';
import {
  CATEGORY_IMAGES,
  buildInstagramHref,
  buildPhoneHref,
  buildWhatsappHref,
} from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';

export function AboutPage() {
  const { lang, t } = useI18n();
  const { navigate } = useRouter();
  const { storeSettings } = useStore();

  const phoneHref = buildPhoneHref(storeSettings);
  const whatsappHref = buildWhatsappHref(storeSettings);
  const instagramHref = buildInstagramHref(storeSettings);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-12 min-w-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4 min-w-0">
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#FFFFFF] tracking-tight">
            {t.aboutPage.title}
          </h1>
          <p className="text-base text-[#D1D5DB] leading-relaxed">{t.aboutPage.subtitle}</p>
          <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-6 space-y-2.5">
            <h2 className="font-display text-lg font-bold text-[#FFFFFF]">
              {t.aboutPage.missionTitle}
            </h2>
            <p className="text-sm text-[#A5AAB2] leading-relaxed">{t.aboutPage.missionBody}</p>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#14171C] border border-[#292E36]">
            <PartImage src={CATEGORY_IMAGES.body} alt={t.aboutPage.title} />
          </div>
        </div>
      </div>

      {/* OEM vs Aftermarket Guide */}
      <div className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-[#FFFFFF] tracking-tight">
          {t.aboutPage.oemVsAftermarketTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="min-w-0 bg-[#1A1E24] border border-[#292E36] rounded-xl p-6 space-y-3">
            <div className="w-9 h-9 rounded-lg bg-[#E32636]/15 border border-[#E32636]/30 flex items-center justify-center text-[#E32636]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
              {t.aboutPage.oemTitle}
            </h3>
            <p className="text-sm text-[#A5AAB2] leading-relaxed">{t.aboutPage.oemBody}</p>
            <button
              type="button"
              onClick={() => navigate('/catalog?grade=oem')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E32636] hover:underline pt-1"
            >
              <span>{t.grades.oem}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="min-w-0 bg-[#1A1E24] border border-[#292E36] rounded-xl p-6 space-y-3">
            <div className="w-9 h-9 rounded-lg bg-[#E32636]/15 border border-[#E32636]/30 flex items-center justify-center text-[#E32636]">
              <Wrench className="w-4 h-4" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
              {t.aboutPage.aftermarketTitle}
            </h3>
            <p className="text-sm text-[#A5AAB2] leading-relaxed">
              {t.aboutPage.aftermarketBody}
            </p>
            <button
              type="button"
              onClick={() => navigate('/catalog?grade=aftermarket')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E32636] hover:underline pt-1"
            >
              <span>{t.grades.aftermarket}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Store Information */}
      <div className="bg-[#14171C] border border-[#292E36] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#FFFFFF]">
            {t.aboutPage.armeniaCoverageTitle}
          </h2>
          <p className="text-sm text-[#A5AAB2] leading-relaxed">
            {t.aboutPage.armeniaCoverageBody}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E32636]">
              <MapPin className="w-3.5 h-3.5" />
              <span>{t.contactPage.addressLabel}</span>
            </div>
            <div className="text-sm font-medium text-[#FFFFFF]">
              {storeSettings.address[lang]}
            </div>
            <div className="flex items-center gap-2 text-xs text-[#A5AAB2] pt-1">
              <Clock className="w-3.5 h-3.5 text-[#E32636]" />
              <span>{storeSettings.workingHours[lang]}</span>
            </div>
          </div>

          <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-5 flex flex-col justify-between gap-3">
            <div className="text-xs font-semibold text-[#A5AAB2]">
              {t.contactPage.directChannelsTitle}
            </div>
            <div className="flex flex-wrap gap-2">
              {phoneHref ? (
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#E32636] hover:bg-[#C61D2C] text-xs font-semibold text-[#FFFFFF] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span className="font-mono">{storeSettings.phoneDisplay}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0B0D10] border border-[#292E36] text-xs font-semibold text-[#D1D5DB] hover:text-[#FFFFFF]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E32636]" />
                  <span>{storeSettings.phoneDisplay}</span>
                </button>
              )}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0B0D10] hover:bg-[#222730] border border-[#292E36] text-xs font-semibold text-[#FFFFFF] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#34D399]" />
                <span>{t.contactPage.whatsappLabel}</span>
              </a>
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0B0D10] hover:bg-[#222730] border border-[#292E36] text-xs font-semibold text-[#FFFFFF] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#E32636]" />
                <span>{t.contactPage.instagramLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
