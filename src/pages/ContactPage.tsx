import { Clock, ExternalLink, Instagram, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { InquiryForm } from '../components/InquiryForm';
import { useStore } from '../context/StoreContext';
import {
  buildInstagramHref,
  buildPhoneHref,
  buildTelegramHref,
  buildViberHref,
  buildWhatsappHref,
} from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';

export function ContactPage() {
  const { lang, t } = useI18n();
  const { storeSettings } = useStore();

  const phoneHref = buildPhoneHref(storeSettings);
  const whatsappHref = buildWhatsappHref(storeSettings);
  const instagramHref = buildInstagramHref(storeSettings);
  const viberHref = buildViberHref(storeSettings);
  const telegramHref = buildTelegramHref(storeSettings);

  const mapQueryTrimmed = (storeSettings.mapQuery || '').trim();
  const mapEmbedTrimmed = (storeSettings.mapEmbedUrl || '').trim();
  const resolvedIframeSrc = mapEmbedTrimmed.startsWith('https://')
    ? mapEmbedTrimmed
    : mapQueryTrimmed
    ? `https://maps.google.com/maps?q=${encodeURIComponent(mapQueryTrimmed)}&output=embed`
    : '';
  const openInMapsHref = mapQueryTrimmed
    ? `https://maps.google.com/?q=${encodeURIComponent(mapQueryTrimmed)}`
    : '';

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-10 min-w-0">
      <div className="max-w-2xl space-y-2.5">
        <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#FFFFFF] tracking-tight">
          {t.contactPage.title}
        </h1>
        <p className="text-sm sm:text-base text-[#A5AAB2] leading-relaxed">
          {t.contactPage.subtitle}
        </p>
      </div>

      {/* Primary Contact Actions: Phone Call, WhatsApp, Instagram */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {phoneHref ? (
          <a
            href={phoneHref}
            className="bg-[#1A1E24] border border-[#292E36] hover:border-[#E32636] rounded-xl p-5 flex items-center gap-4 transition-colors min-w-0"
          >
            <div className="w-11 h-11 rounded-xl bg-[#E32636]/15 border border-[#E32636]/30 flex items-center justify-center text-[#E32636] shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-[#A5AAB2]">{t.contactPage.phoneLabel}</div>
              <div className="font-mono text-sm font-bold text-[#FFFFFF] truncate">
                {storeSettings.phoneDisplay}
              </div>
            </div>
          </a>
        ) : (
          <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-5 flex items-center gap-4 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#E32636]/15 border border-[#E32636]/30 flex items-center justify-center text-[#E32636] shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-[#A5AAB2]">{t.contactPage.phoneLabel}</div>
              <div className="font-mono text-sm font-semibold text-[#D1D5DB] truncate">
                {storeSettings.phoneDisplay}
              </div>
            </div>
          </div>
        )}

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#1A1E24] border border-[#292E36] hover:border-[#34D399] rounded-xl p-5 flex items-center gap-4 transition-colors min-w-0"
        >
          <div className="w-11 h-11 rounded-xl bg-[#34D399]/15 border border-[#34D399]/30 flex items-center justify-center text-[#34D399] shrink-0">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs text-[#A5AAB2]">{t.contactPage.whatsappLabel}</div>
            <div className="font-mono text-sm font-bold text-[#FFFFFF] truncate">
              {storeSettings.whatsappNumber || storeSettings.phoneDisplay}
            </div>
          </div>
        </a>

        <a
          href={instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#1A1E24] border border-[#292E36] hover:border-[#E32636] rounded-xl p-5 flex items-center gap-4 transition-colors min-w-0"
        >
          <div className="w-11 h-11 rounded-xl bg-[#E32636]/15 border border-[#E32636]/30 flex items-center justify-center text-[#E32636] shrink-0">
            <Instagram className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs text-[#A5AAB2]">{t.contactPage.instagramLabel}</div>
            <div className="text-sm font-bold text-[#FFFFFF] truncate">
              {storeSettings.instagramHandle || 'Instagram'}
            </div>
          </div>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6 min-w-0">
          {/* Address, Working Hours & Additional Channels */}
          <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#FFFFFF]">
              {t.contactPage.directChannelsTitle}
            </h2>

            <div className="space-y-3 text-sm text-[#D1D5DB]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E32636] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-[#A5AAB2]">{t.contactPage.addressLabel}</div>
                  <div className="text-[#FFFFFF] break-words">{storeSettings.address[lang]}</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#A5AAB2] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-[#A5AAB2]">{t.contactPage.hoursLabel}</div>
                  <div className="text-[#FFFFFF] tabular-nums break-words">
                    {storeSettings.workingHours[lang]}
                  </div>
                </div>
              </div>

              {storeSettings.email && (
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#E32636] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#A5AAB2]">{t.contactPage.emailLabel}</div>
                    <a
                      href={`mailto:${storeSettings.email}`}
                      className="text-[#FFFFFF] hover:text-[#E32636] transition-colors break-all"
                    >
                      {storeSettings.email}
                    </a>
                  </div>
                </div>
              )}
            </div>

            {(viberHref || telegramHref || storeSettings.facebookUrl) && (
              <div className="pt-3 border-t border-[#292E36] flex flex-wrap gap-3 text-xs font-medium text-[#FFFFFF]">
                {viberHref && (
                  <a
                    href={viberHref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14171C] border border-[#292E36] hover:border-[#E32636]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#E32636]" />
                    <span>{t.details.viber}</span>
                  </a>
                )}
                {telegramHref && (
                  <a
                    href={telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14171C] border border-[#292E36] hover:border-[#E32636]"
                  >
                    <Send className="w-3.5 h-3.5 text-[#E32636]" />
                    <span>{t.details.telegram}</span>
                  </a>
                )}
                {storeSettings.facebookUrl && (
                  <a
                    href={storeSettings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14171C] border border-[#292E36] hover:border-[#E32636]"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#E32636]" />
                    <span>Facebook</span>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Configurable Map Section */}
          <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#292E36] flex items-center justify-between gap-3">
              <h2 className="font-display text-sm font-bold text-[#FFFFFF]">
                {t.contactPage.mapTitle}
              </h2>
              {openInMapsHref && (
                <a
                  href={openInMapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#E32636] hover:underline shrink-0"
                >
                  <span>{t.contactPage.openMapBtn}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            {resolvedIframeSrc ? (
              <div className="aspect-[16/10] w-full bg-[#14171C]">
                <iframe
                  title={t.contactPage.mapTitle}
                  src={resolvedIframeSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="p-6 text-center space-y-2.5 bg-[#14171C]/70">
                <div className="w-10 h-10 rounded-xl bg-[#1A1E24] border border-[#292E36] flex items-center justify-center text-[#E32636] mx-auto">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="font-display text-sm font-semibold text-[#FFFFFF]">
                  {t.contactPage.mapPlaceholderTitle}
                </div>
                <p className="text-xs text-[#A5AAB2] leading-relaxed">
                  {t.contactPage.mapPlaceholderBody}
                </p>
              </div>
            )}
          </div>

          <div className="bg-[#14171C] border border-[#292E36] rounded-xl p-5 space-y-1.5">
            <h3 className="font-display text-sm font-bold text-[#FFFFFF]">
              {t.stores.regionDeliveryTitle}
            </h3>
            <p className="text-xs text-[#A5AAB2] leading-relaxed">
              {t.stores.regionDeliveryBody}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0 bg-[#1A1E24] border border-[#292E36] rounded-2xl p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#FFFFFF]">
              {t.contactPage.formTitle}
            </h2>
            <p className="mt-1 text-sm text-[#A5AAB2]">{t.contactPage.formSub}</p>
          </div>
          <InquiryForm />
        </div>
      </div>
    </div>
  );
}
