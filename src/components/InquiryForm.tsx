import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Instagram, MessageCircle, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildInstagramHref,
  buildPhoneHref,
  buildWhatsappHref,
  InquiryChannel,
  SparePart,
} from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { formatTemplate } from '../i18n/translations';
import { submitVinInquiryToFirestore } from '../services/firestoreCatalog';

interface InquiryFormProps {
  selectedPart?: SparePart | null;
  prefilledVehicle?: string;
  initialVin?: string;
  onSuccess?: (referenceId: string) => void;
  compact?: boolean;
}

export function InquiryForm({
  selectedPart,
  prefilledVehicle = '',
  initialVin = '',
  onSuccess,
  compact = false,
}: InquiryFormProps) {
  const { lang, t } = useI18n();
  const { storeSettings } = useStore();
  const f = t.form;

  const [partName, setPartName] = useState('');
  const [vin, setVin] = useState(initialVin);
  const [vehicleInfo, setVehicleInfo] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [channel, setChannel] = useState<InquiryChannel>('whatsapp');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [referenceId, setReferenceId] = useState('');

  useEffect(() => {
    if (selectedPart) {
      setPartName(`${selectedPart.name[lang]} (${t.catalog.skuLabel}: ${selectedPart.sku})`);
    }
  }, [selectedPart, lang, t.catalog.skuLabel]);

  useEffect(() => {
    if (prefilledVehicle && !vehicleInfo) {
      setVehicleInfo(prefilledVehicle);
    }
  }, [prefilledVehicle, vehicleInfo]);

  useEffect(() => {
    if (initialVin) {
      setVin(initialVin.toUpperCase());
    }
  }, [initialVin]);

  useEffect(() => {
    setError('');
  }, [lang]);

  const validateForm = (): string | null => {
    if (!partName.trim() || !phone.trim()) {
      return f.errorRequired;
    }
    const digitsOnly = phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 6 || digitsOnly.length > 20) {
      return f.errorInvalidPhone;
    }
    if (vin.trim() && !/^[A-HJ-NPR-Z0-9]{4,17}$/i.test(vin.trim())) {
      return f.errorInvalidVin;
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const record = await submitVinInquiryToFirestore({
        inquiryType: selectedPart ? 'part' : 'contact',
        vin: vin.trim().toUpperCase(),
        phone: phone.trim(),
        message: notes.trim() || partName.trim(),
        customerName: customerName.trim(),
        partId: selectedPart?.id || '',
        partName: partName.trim(),
        vehicleInfo: vehicleInfo.trim(),
        channel,
      });

      setReferenceId(record.id);
      onSuccess?.(record.id);
    } catch {
      setError(f.errorSubmitFailed);
    } finally {
      setSubmitting(false);
    }
  };

  const phoneHref = buildPhoneHref(storeSettings);
  const instagramHref = buildInstagramHref(storeSettings);

  if (referenceId) {
    return (
      <div className="bg-[#14171C] border border-[#292E36] rounded-xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#34D399] shrink-0 mt-0.5" />
          <div>
            <h4 className="font-display text-lg font-semibold text-[#FFFFFF]">{f.successTitle}</h4>
            <p className="mt-1 text-sm text-[#A5AAB2] leading-relaxed tracking-[0.01em]">
              {f.successBody}
            </p>
          </div>
        </div>

        <div className="bg-[#1A1E24] border border-[#292E36] rounded-lg px-4 py-3 flex items-center justify-between gap-4">
          <span className="text-xs font-medium text-[#A5AAB2]">{f.referenceLabel}</span>
          <span className="font-mono text-xs sm:text-sm font-bold tabular-nums text-[#FFFFFF] break-all">
            {referenceId}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              setReferenceId('');
              setNotes('');
            }}
            className="px-4 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#1A1E24] border border-[#292E36] hover:border-[#4B5563] rounded-lg transition-colors"
          >
            {f.newInquiryBtn}
          </button>

          {phoneHref && (
            <a
              href={phoneHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E32636] hover:underline"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{storeSettings.phoneDisplay}</span>
            </a>
          )}
        </div>
      </div>
    );
  }

  const quickMessageText = formatTemplate(f.whatsappQuickTemplate, {
    part: partName || f.defaultPartLabel,
    vehicle: vehicleInfo || f.defaultVehicleLabel,
  });
  const whatsappHref = buildWhatsappHref(storeSettings, quickMessageText);

  const inputClass =
    'w-full min-w-0 px-3.5 py-2.5 text-sm bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636] focus:ring-1 focus:ring-[#E32636] transition-colors';

  return (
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
        <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">{f.partLabel} *</label>
        <input
          type="text"
          value={partName}
          onChange={(e) => setPartName(e.target.value)}
          placeholder={f.partPlaceholder}
          required
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">{f.vehicleLabel}</label>
          <input
            type="text"
            value={vehicleInfo}
            onChange={(e) => setVehicleInfo(e.target.value)}
            placeholder={f.vehiclePlaceholder}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">{f.vinLabel}</label>
          <input
            type="text"
            value={vin}
            onChange={(e) => setVin(e.target.value.toUpperCase())}
            placeholder={f.vinPlaceholder}
            maxLength={17}
            className={`${inputClass} font-mono uppercase placeholder:font-sans placeholder:normal-case`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">{f.nameLabel}</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder={f.namePlaceholder}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">{f.phoneLabel} *</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={f.phonePlaceholder}
            required
            className={`${inputClass} font-mono tabular-nums placeholder:font-sans`}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">{f.channelLabel}</label>
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0B0D10] border border-[#292E36] rounded-lg">
          {(['whatsapp', 'instagram', 'call'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setChannel(key)}
              className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate ${
                channel === key
                  ? 'bg-[#1A1E24] text-[#FFFFFF] border border-[#292E36]'
                  : 'text-[#A5AAB2] hover:text-[#FFFFFF] border border-transparent'
              }`}
            >
              {f.channelLabels[key]}
            </button>
          ))}
        </div>
      </div>

      {!compact && (
        <div>
          <label className="block text-xs font-medium text-[#A5AAB2] mb-1.5">{f.notesLabel}</label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={f.notesPlaceholder}
            className={inputClass}
          />
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 px-5 text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] disabled:opacity-60 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14171C]"
      >
        {submitting ? f.submittingBtn : f.submitBtn}
      </button>

      <div className="pt-2 border-t border-[#292E36] flex flex-wrap items-center justify-between gap-2 text-xs text-[#A5AAB2]">
        <span>{f.quickMessengers}</span>
        <div className="flex flex-wrap items-center gap-3 font-medium text-[#FFFFFF]">
          {phoneHref && (
            <a
              href={phoneHref}
              className="inline-flex items-center gap-1 hover:text-[#E32636] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E32636]" />
              <span>{f.channelLabels.call}</span>
            </a>
          )}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#E32636] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#34D399]" />
            <span>{f.channelLabels.whatsapp}</span>
          </a>
          <a
            href={instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#E32636] transition-colors"
          >
            <Instagram className="w-3.5 h-3.5 text-[#E32636]" />
            <span>{f.channelLabels.instagram}</span>
          </a>
        </div>
      </div>
    </form>
  );
}
