import { FormEvent, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';
import { submitVinInquiryToFirestore } from '../services/firestoreCatalog';
import { activeVinDecoder, normalizeVin, validateVin17 } from '../services/vinDecoder';

export function VinSearchPage() {
  const { lang, t } = useI18n();
  const { search } = useRouter();

  const initialVin = useMemo(() => {
    const p = new URLSearchParams(search);
    return normalizeVin(p.get('vin') ?? '');
  }, [search]);

  const [vin, setVin] = useState(initialVin);
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState('');

  useEffect(() => {
    if (initialVin) {
      setVin(initialVin);
    }
  }, [initialVin]);

  useEffect(() => {
    setError('');
  }, [lang]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const vinCheck = validateVin17(vin);
    if (!vinCheck.valid) {
      setError(t.vinPage.errorInvalidVin);
      return;
    }

    const digitsOnly = phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 6 || digitsOnly.length > 20) {
      setError(t.vinPage.errorInvalidPhone);
      return;
    }

    setSubmitting(true);
    try {
      // Architecture ready for external VIN decoding provider; currently routes to manual admin review
      const decodeResult = await activeVinDecoder.decode(vinCheck.normalized);

      const saved = await submitVinInquiryToFirestore({
        inquiryType: 'vin',
        vin: decodeResult.normalizedVin,
        phone: phone.trim(),
        message: message.trim(),
        partName: message.trim().slice(0, 180) || 'VIN Inquiry',
        channel: 'whatsapp',
      });

      setSubmittedId(saved.id);
    } catch {
      setError(t.vinPage.errorSubmitFailed);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full min-w-0 px-3.5 py-2.5 text-sm bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636] focus:ring-1 focus:ring-[#E32636] transition-colors';

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-10 min-w-0">
      <div className="max-w-2xl space-y-2.5">
        <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#FFFFFF] tracking-tight">
          {t.vinPage.title}
        </h1>
        <p className="text-sm sm:text-base text-[#A5AAB2] leading-relaxed">
          {t.vinPage.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6 min-w-0">
          <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#FFFFFF]">
              {t.vinPage.howItWorksTitle}
            </h2>

            <div className="divide-y divide-[#292E36] border-t border-[#292E36]">
              {t.vinPage.steps.map((step) => (
                <div key={step.title} className="py-4 space-y-1.5">
                  <h3 className="font-display text-sm font-semibold text-[#FFFFFF]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A5AAB2] leading-relaxed">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#14171C] border border-[#292E36] rounded-xl p-6 space-y-2">
            <h3 className="font-display text-sm font-semibold text-[#FFFFFF]">
              {t.vinPage.whereToFindTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#A5AAB2] leading-relaxed">
              {t.vinPage.whereToFindBody}
            </p>
          </div>

          <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-5 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#E32636] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="font-display text-sm font-semibold text-[#FFFFFF]">
                {t.vinPage.manualReviewTitle}
              </h3>
              <p className="text-xs text-[#A5AAB2] leading-relaxed">
                {t.vinPage.manualReviewBody}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0 bg-[#1A1E24] border border-[#292E36] rounded-2xl p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#FFFFFF]">
              {t.vinPage.formTitle}
            </h2>
            <p className="mt-1 text-sm text-[#A5AAB2]">{t.vinPage.formSub}</p>
          </div>

          {submittedId ? (
            <div className="bg-[#14171C] border border-[#292E36] rounded-xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#34D399] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#FFFFFF]">
                    {t.vinPage.successTitle}
                  </h3>
                  <p className="mt-1 text-sm text-[#A5AAB2] leading-relaxed">
                    {t.vinPage.successBody}
                  </p>
                </div>
              </div>

              <div className="bg-[#1A1E24] border border-[#292E36] rounded-lg px-4 py-3 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#A5AAB2]">
                  {t.vinPage.referenceLabel}
                </span>
                <span className="font-mono text-xs sm:text-sm font-bold text-[#FFFFFF] break-all">
                  {submittedId}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmittedId('');
                  setVin('');
                  setMessage('');
                }}
                className="px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors"
              >
                {t.vinPage.newSearchBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div
                  role="alert"
                  className="text-xs font-medium text-[#FCA5A5] bg-[#E32636]/15 border border-[#E32636]/40 rounded-lg px-3.5 py-2.5"
                >
                  {error}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label className="text-xs font-medium text-[#A5AAB2]">
                    {t.vinPage.vinFieldLabel}
                  </label>
                  <span
                    className={`text-xs font-mono tabular-nums ${
                      vin.length === 17 ? 'text-[#34D399]' : 'text-[#A5AAB2]'
                    }`}
                  >
                    {vin.length}/17 {t.vinPage.vinLengthHint}
                  </span>
                </div>
                <input
                  type="text"
                  value={vin}
                  onChange={(e) => setVin(normalizeVin(e.target.value))}
                  placeholder={t.vinPage.vinFieldPlaceholder}
                  maxLength={17}
                  required
                  className={`${inputClass} font-mono uppercase tracking-wider placeholder:font-sans placeholder:normal-case placeholder:tracking-normal`}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">
                  {t.vinPage.phoneFieldLabel}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.vinPage.phoneFieldPlaceholder}
                  required
                  className={`${inputClass} font-mono tabular-nums placeholder:font-sans`}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">
                  {t.vinPage.messageFieldLabel}
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.vinPage.messageFieldPlaceholder}
                  maxLength={1500}
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-5 text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] disabled:opacity-60 rounded-lg transition-colors"
              >
                {submitting ? t.vinPage.submittingBtn : t.vinPage.submitBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
