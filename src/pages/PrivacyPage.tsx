import { useI18n } from '../i18n/I18nContext';

export function PrivacyPage() {
  const { t } = useI18n();

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 min-w-0">
      <div className="max-w-3xl space-y-8">
        <div className="space-y-2.5 border-b border-[#292E36] pb-6">
          <div className="text-xs font-medium text-[#E32636]">{t.privacyPage.updated}</div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#FFFFFF] tracking-tight">
            {t.privacyPage.title}
          </h1>
          <p className="text-sm sm:text-base text-[#A5AAB2] leading-relaxed">
            {t.privacyPage.intro}
          </p>
        </div>

        <div className="space-y-6">
          {t.privacyPage.sections.map((section) => (
            <section
              key={section.heading}
              className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-6 space-y-2"
            >
              <h2 className="font-display text-base sm:text-lg font-bold text-[#FFFFFF]">
                {section.heading}
              </h2>
              <p className="text-sm text-[#A5AAB2] leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
