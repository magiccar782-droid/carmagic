import { useState } from 'react';
import { Check, Phone, Trash2, X } from 'lucide-react';
import { VinInquiryRecord, VinInquiryStatus } from '../../data/catalog';
import { useI18n } from '../../i18n/I18nContext';
import {
  deleteVinInquiry,
  formatFirestoreTimestamp,
  updateVinInquiryStatus,
} from '../../services/firestoreCatalog';

interface AdminInquiriesTabProps {
  inquiries: VinInquiryRecord[];
}

export function AdminInquiriesTab({ inquiries }: AdminInquiriesTabProps) {
  const { lang, t } = useI18n();
  const allStatusLabel = lang === 'hy' ? 'Բոլորը' : lang === 'ru' ? 'Все' : 'All';
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [statusFilter, setStatusFilter] = useState<'all' | VinInquiryStatus>('all');

  const visibleInquiries = inquiries.filter((i) =>
    statusFilter === 'all' ? true : i.status === statusFilter
  );

  const handleStatusChange = async (inq: VinInquiryRecord, nextStatus: VinInquiryStatus) => {
    setUpdatingId(inq.id);
    try {
      const notes = notesDraft[inq.id] !== undefined ? notesDraft[inq.id] : inq.adminNotes || '';
      await updateVinInquiryStatus(inq.id, nextStatus, notes);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSaveNotes = async (inq: VinInquiryRecord) => {
    setUpdatingId(inq.id);
    try {
      const notes = notesDraft[inq.id] !== undefined ? notesDraft[inq.id] : inq.adminNotes || '';
      await updateVinInquiryStatus(inq.id, inq.status, notes);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setUpdatingId(id);
    try {
      await deleteVinInquiry(id);
      setConfirmDeleteId(null);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap gap-1.5 bg-[#14171C] border border-[#292E36] rounded-xl p-1">
          {(['all', 'new', 'processing', 'completed'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                statusFilter === st
                  ? 'bg-[#E32636] text-[#FFFFFF]'
                  : 'text-[#A5AAB2] hover:text-[#FFFFFF]'
              }`}
            >
              {st === 'all'
                ? `${allStatusLabel} (${inquiries.length})`
                : `${t.admin.inquiryStatusLabels[st]} (${
                    inquiries.filter((i) => i.status === st).length
                  })`}
            </button>
          ))}
        </div>
      </div>

      {visibleInquiries.length === 0 ? (
        <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-8 text-center text-sm text-[#A5AAB2]">
          {t.admin.noInquiries}
        </div>
      ) : (
        <div className="space-y-4">
          {visibleInquiries.map((inq) => {
            const currentNotes =
              notesDraft[inq.id] !== undefined ? notesDraft[inq.id] : inq.adminNotes || '';
            return (
              <div
                key={inq.id}
                className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-5 space-y-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2 py-0.5 rounded bg-[#E32636]/15 text-[#E32636] font-semibold uppercase">
                        {inq.inquiryType}
                      </span>
                      <span className="font-mono font-bold text-[#FFFFFF]">{inq.id}</span>
                      {Boolean(inq.createdAt) && (
                        <>
                          <span className="text-[#6B7280]">·</span>
                          <span className="text-[#A5AAB2]">
                            {formatFirestoreTimestamp(inq.createdAt)}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
                      {inq.vin && (
                        <div>
                          <span className="text-[#A5AAB2]">{t.admin.vinLabel}: </span>
                          <span className="font-mono font-bold text-[#FFFFFF] tracking-wider">
                            {inq.vin}
                          </span>
                        </div>
                      )}
                      <div>
                        <span className="text-[#A5AAB2]">{t.admin.customerPhoneLabel}: </span>
                        <a
                          href={`tel:${inq.phone.replace(/[^\d+]/g, '')}`}
                          className="inline-flex items-center gap-1 font-mono font-semibold text-[#34D399] hover:underline"
                        >
                          <Phone className="w-3 h-3" />
                          <span>{inq.phone}</span>
                        </a>
                      </div>
                      {inq.partName && (
                        <div>
                          <span className="text-[#A5AAB2]">{t.form.partLabel}: </span>
                          <span className="text-[#FFFFFF] font-medium">{inq.partName}</span>
                        </div>
                      )}
                      {inq.vehicleInfo && (
                        <div>
                          <span className="text-[#A5AAB2]">{t.form.vehicleLabel}: </span>
                          <span className="text-[#D1D5DB]">{inq.vehicleInfo}</span>
                        </div>
                      )}
                    </div>

                    {inq.message && (
                      <div className="bg-[#0B0D10] border border-[#292E36] rounded-lg px-3.5 py-2.5 text-xs text-[#D1D5DB]">
                        <span className="text-[#A5AAB2] font-medium block mb-0.5">
                          {t.admin.customerMessageLabel}:
                        </span>
                        {inq.message}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <select
                      value={inq.status}
                      disabled={updatingId === inq.id}
                      onChange={(e) =>
                        handleStatusChange(inq, e.target.value as VinInquiryStatus)
                      }
                      className="px-3 py-2 text-xs font-medium bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] focus:outline-none focus:border-[#E32636]"
                    >
                      <option value="new">{t.admin.inquiryStatusLabels.new}</option>
                      <option value="processing">{t.admin.inquiryStatusLabels.processing}</option>
                      <option value="completed">{t.admin.inquiryStatusLabels.completed}</option>
                    </select>

                    {confirmDeleteId === inq.id ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          disabled={updatingId === inq.id}
                          onClick={() => handleDelete(inq.id)}
                          className="px-3 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg"
                        >
                          {t.admin.confirmDeleteInquiry}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="p-2 text-[#A5AAB2] hover:text-[#FFFFFF]"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(inq.id)}
                        className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#FCA5A5] hover:text-[#FFFFFF] bg-[#E32636]/15 hover:bg-[#E32636] rounded-lg transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t.admin.deletePartBtn}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Admin Notes */}
                <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-[#292E36]">
                  <input
                    type="text"
                    value={currentNotes}
                    onChange={(e) =>
                      setNotesDraft((prev) => ({ ...prev, [inq.id]: e.target.value }))
                    }
                    placeholder={t.admin.adminNotesLabel}
                    className="flex-1 px-3 py-2 text-xs bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636]"
                  />
                  <button
                    type="button"
                    disabled={updatingId === inq.id}
                    onClick={() => handleSaveNotes(inq)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#14171C] hover:bg-[#222730] border border-[#292E36] rounded-lg shrink-0"
                  >
                    <Check className="w-3.5 h-3.5 text-[#34D399]" />
                    <span>{t.admin.savePartBtn}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
