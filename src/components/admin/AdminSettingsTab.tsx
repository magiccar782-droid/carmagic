import { FormEvent, useEffect, useState } from 'react';
import { Check, Settings } from 'lucide-react';
import { StoreSettings } from '../../data/catalog';
import { useI18n } from '../../i18n/I18nContext';
import { saveStoreSettings } from '../../services/firestoreCatalog';

interface AdminSettingsTabProps {
  storeSettings: StoreSettings;
}

export function AdminSettingsTab({ storeSettings }: AdminSettingsTabProps) {
  const { t } = useI18n();

  const [form, setForm] = useState<StoreSettings>(storeSettings);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setForm(storeSettings);
  }, [storeSettings]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    setErrorMsg('');
    try {
      await saveStoreSettings(form);
      setSavedMsg(t.admin.settingsSavedMsg);
    } catch {
      setErrorMsg(t.admin.errorAuthFailed);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full min-w-0 px-3 py-2 text-sm bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636]';

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#1A1E24] border border-[#292E36] rounded-2xl p-6 space-y-6"
    >
      <div>
        <h2 className="font-display text-lg font-bold text-[#FFFFFF] flex items-center gap-2">
          <Settings className="w-4 h-4 text-[#E32636]" />
          <span>{t.admin.settingsTitle}</span>
        </h2>
        <p className="text-xs text-[#A5AAB2] mt-1">{t.admin.settingsSub}</p>
      </div>

      {savedMsg && (
        <div className="text-xs text-[#34D399] bg-[#34D399]/10 border border-[#34D399]/30 rounded-lg px-3 py-2.5">
          {savedMsg}
        </div>
      )}
      {errorMsg && (
        <div className="text-xs text-[#FCA5A5] bg-[#E32636]/15 border border-[#E32636]/40 rounded-lg px-3 py-2.5">
          {errorMsg}
        </div>
      )}

      {/* Primary Contact Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">
            {t.admin.phoneDisplayLabel}
          </label>
          <input
            type="text"
            value={form.phoneDisplay}
            onChange={(e) => setForm((p) => ({ ...p, phoneDisplay: e.target.value }))}
            className={`${inputClass} font-mono`}
          />
        </div>
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">
            {t.admin.whatsappNumberLabel}
          </label>
          <input
            type="text"
            value={form.whatsappNumber}
            onChange={(e) => setForm((p) => ({ ...p, whatsappNumber: e.target.value }))}
            className={`${inputClass} font-mono`}
          />
        </div>
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">
            {t.admin.storeEmailLabel}
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            className={inputClass}
          />
        </div>
      </div>

      {/* Social Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">
            {t.admin.instagramUrlLabel}
          </label>
          <input
            type="text"
            value={form.instagramUrl}
            onChange={(e) => setForm((p) => ({ ...p, instagramUrl: e.target.value }))}
            placeholder="https://instagram.com/..."
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">
            {t.admin.instagramHandleLabel}
          </label>
          <input
            type="text"
            value={form.instagramHandle}
            onChange={(e) => setForm((p) => ({ ...p, instagramHandle: e.target.value }))}
            placeholder="@carmagic"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.facebookLabel}</label>
          <input
            type="text"
            value={form.facebookUrl}
            onChange={(e) => setForm((p) => ({ ...p, facebookUrl: e.target.value }))}
            placeholder="https://facebook.com/..."
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">
            {t.admin.viberNumberLabel}
          </label>
          <input
            type="text"
            value={form.viberNumber}
            onChange={(e) => setForm((p) => ({ ...p, viberNumber: e.target.value }))}
            className={`${inputClass} font-mono`}
          />
        </div>
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.telegramLabel}</label>
          <input
            type="text"
            value={form.telegramUsername}
            onChange={(e) => setForm((p) => ({ ...p, telegramUsername: e.target.value }))}
            className={inputClass}
          />
        </div>
      </div>

      {/* Multilingual Address */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.addressHyLabel}</label>
          <input
            type="text"
            value={form.address.hy}
            onChange={(e) =>
              setForm((p) => ({ ...p, address: { ...p.address, hy: e.target.value } }))
            }
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.addressRuLabel}</label>
          <input
            type="text"
            value={form.address.ru}
            onChange={(e) =>
              setForm((p) => ({ ...p, address: { ...p.address, ru: e.target.value } }))
            }
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.addressEnLabel}</label>
          <input
            type="text"
            value={form.address.en}
            onChange={(e) =>
              setForm((p) => ({ ...p, address: { ...p.address, en: e.target.value } }))
            }
            className={inputClass}
          />
        </div>
      </div>

      {/* Multilingual Working Hours */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.hoursHyLabel}</label>
          <input
            type="text"
            value={form.workingHours.hy}
            onChange={(e) =>
              setForm((p) => ({
                ...p,
                workingHours: { ...p.workingHours, hy: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.hoursRuLabel}</label>
          <input
            type="text"
            value={form.workingHours.ru}
            onChange={(e) =>
              setForm((p) => ({
                ...p,
                workingHours: { ...p.workingHours, ru: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.hoursEnLabel}</label>
          <input
            type="text"
            value={form.workingHours.en}
            onChange={(e) =>
              setForm((p) => ({
                ...p,
                workingHours: { ...p.workingHours, en: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>
      </div>

      {/* Map Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.mapQueryLabel}</label>
          <input
            type="text"
            value={form.mapQuery}
            onChange={(e) => setForm((p) => ({ ...p, mapQuery: e.target.value }))}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs text-[#A5AAB2] mb-1">{t.admin.mapEmbedUrlLabel}</label>
          <input
            type="text"
            value={form.mapEmbedUrl}
            onChange={(e) => setForm((p) => ({ ...p, mapEmbedUrl: e.target.value }))}
            className={inputClass}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] disabled:opacity-60 rounded-lg transition-colors"
      >
        <Check className="w-4 h-4" />
        <span>{saving ? t.admin.savingSettingsBtn : t.admin.saveSettingsBtn}</span>
      </button>
    </form>
  );
}
