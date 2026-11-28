import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  FileSpreadsheet,
  LayoutDashboard,
  LogOut,
  Package,
  SearchCode,
  Settings,
  Tags,
} from 'lucide-react';
import { useAdminAuth } from '../auth/AdminAuthContext';
import { AdminExcelTab } from '../components/admin/AdminExcelTab';
import { AdminInquiriesTab } from '../components/admin/AdminInquiriesTab';
import { AdminProductsTab } from '../components/admin/AdminProductsTab';
import { AdminSettingsTab } from '../components/admin/AdminSettingsTab';
import { AdminTaxonomyTab } from '../components/admin/AdminTaxonomyTab';
import { useStore } from '../context/StoreContext';
import { VinInquiryRecord } from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';
import {
  formatFirestoreTimestamp,
  subscribeToVinInquiries,
} from '../services/firestoreCatalog';

type AdminTab = 'overview' | 'products' | 'taxonomy' | 'excel' | 'inquiries' | 'settings';

export function AdminDashboardPage() {
  const { t } = useI18n();
  const { user, isAdmin, authReady, logout } = useAdminAuth();
  const { products, firestoreProductsCount, storeSettings } = useStore();
  const { navigate } = useRouter();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [inquiries, setInquiries] = useState<VinInquiryRecord[]>([]);
  const [inquiriesError, setInquiriesError] = useState(false);

  useEffect(() => {
    if (authReady && !isAdmin) {
      navigate('/admin/login');
    }
  }, [authReady, isAdmin, navigate]);

  useEffect(() => {
    if (!authReady || !isAdmin) return;
    setInquiriesError(false);
    const unsub = subscribeToVinInquiries(
      (items) => {
        setInquiries(items);
        setInquiriesError(false);
      },
      () => {
        setInquiriesError(true);
      }
    );
    return () => unsub();
  }, [authReady, isAdmin]);

  const kpis = useMemo(() => {
    const available = products.filter((p) => p.availability === 'available').length;
    const byOrder = products.filter((p) => p.availability === 'by_order').length;
    const unavailable = products.filter(
      (p) => p.availability === 'temporarily_unavailable'
    ).length;
    return {
      totalProducts: products.length,
      available,
      byOrder,
      unavailable,
      totalInquiries: inquiries.length,
    };
  }, [products, inquiries]);

  if (!authReady) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="bg-[#1A1E24] border border-[#292E36] rounded-2xl h-52 animate-pulse" />
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  const tabs: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: t.admin.tabOverview, icon: LayoutDashboard },
    { id: 'products', label: t.admin.tabProducts, icon: Package },
    { id: 'taxonomy', label: t.admin.tabCategoriesBrands, icon: Tags },
    { id: 'excel', label: t.admin.tabExcel, icon: FileSpreadsheet },
    { id: 'inquiries', label: t.admin.tabVinInquiries, icon: SearchCode },
    { id: 'settings', label: t.admin.tabSettings, icon: Settings },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-8 min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#292E36] pb-6">
        <div className="min-w-0">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight">
            {t.admin.dashboardTitle}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#A5AAB2]">{t.admin.dashboardSub}</p>
          {user?.email && (
            <p className="mt-1 text-xs font-mono text-[#34D399] truncate">{user.email}</p>
          )}
        </div>

        <button
          type="button"
          onClick={async () => {
            await logout();
            navigate('/admin/login');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#1A1E24] hover:bg-[#222730] border border-[#292E36] rounded-lg transition-colors self-start sm:self-auto shrink-0"
        >
          <LogOut className="w-3.5 h-3.5 text-[#E32636]" />
          <span>{t.admin.logoutBtn}</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#14171C] border border-[#292E36] rounded-xl">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                active
                  ? 'bg-[#E32636] text-[#FFFFFF]'
                  : 'text-[#A5AAB2] hover:text-[#FFFFFF] hover:bg-[#1A1E24]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
              {item.id === 'inquiries' && inquiries.length > 0 && (
                <span
                  className={`px-1.5 py-0.5 text-[10px] rounded font-mono ${
                    active ? 'bg-[#0B0D10]/30 text-[#FFFFFF]' : 'bg-[#0B0D10] text-[#D1D5DB]'
                  }`}
                >
                  {inquiries.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {inquiriesError && (
        <div
          role="alert"
          className="text-xs text-[#FCA5A5] bg-[#E32636]/15 border border-[#E32636]/40 rounded-lg px-4 py-2.5"
        >
          {t.admin.errorAuthFailed}
        </div>
      )}

      {tab === 'overview' && (
        <div className="space-y-8 min-w-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-5">
              <div className="text-xs text-[#A5AAB2]">{t.admin.kpiTotalProducts}</div>
              <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#FFFFFF]">
                {kpis.totalProducts}
              </div>
            </div>
            <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-5">
              <div className="text-xs text-[#A5AAB2]">{t.admin.kpiAvailableProducts}</div>
              <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#34D399]">
                {kpis.available}
              </div>
            </div>
            <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-5">
              <div className="text-xs text-[#A5AAB2]">{t.admin.kpiByOrderProducts}</div>
              <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#FBBF24]">
                {kpis.byOrder}
              </div>
            </div>
            <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-5">
              <div className="text-xs text-[#A5AAB2]">{t.admin.kpiUnavailableProducts}</div>
              <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#9CA3AF]">
                {kpis.unavailable}
              </div>
            </div>
            <div className="bg-[#1A1E24] border border-[#292E36] rounded-xl p-5">
              <div className="text-xs text-[#A5AAB2]">{t.admin.kpiTotalInquiries}</div>
              <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#E32636]">
                {kpis.totalInquiries}
              </div>
            </div>
          </div>

          <div className="bg-[#1A1E24] border border-[#292E36] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#292E36] flex items-center justify-between gap-4">
              <h2 className="font-display text-base font-bold text-[#FFFFFF]">
                {t.admin.recentInquiriesTitle}
              </h2>
              <button
                type="button"
                onClick={() => setTab('inquiries')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E32636] hover:underline"
              >
                <span>{t.admin.viewAllInquiriesBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {inquiries.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#A5AAB2]">
                {t.admin.noInquiries}
              </div>
            ) : (
              <div className="divide-y divide-[#292E36]">
                {inquiries.slice(0, 6).map((inq) => (
                  <div
                    key={inq.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-[#E32636]/15 text-[#E32636] font-semibold uppercase">
                          {inq.inquiryType}
                        </span>
                        {inq.vin && (
                          <span className="font-mono font-bold text-[#FFFFFF]">{inq.vin}</span>
                        )}
                        <span className="font-mono text-[#34D399]">{inq.phone}</span>
                      </div>
                      <div className="text-[#D1D5DB] truncate">
                        {inq.message || inq.partName || inq.vehicleInfo || inq.id}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="px-2.5 py-1 rounded bg-[#0B0D10] border border-[#292E36] text-[#D1D5DB]">
                        {t.admin.inquiryStatusLabels[inq.status]}
                      </span>
                      {Boolean(inq.createdAt) && (
                        <span className="text-[#A5AAB2] hidden md:inline">
                          {formatFirestoreTimestamp(inq.createdAt)}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'products' && (
        <AdminProductsTab
          products={products}
          firestoreProductsCount={firestoreProductsCount}
          storeSettings={storeSettings}
        />
      )}

      {tab === 'taxonomy' && <AdminTaxonomyTab />}

      {tab === 'excel' && (
        <AdminExcelTab products={products} storeSettings={storeSettings} />
      )}

      {tab === 'inquiries' && <AdminInquiriesTab inquiries={inquiries} />}

      {tab === 'settings' && <AdminSettingsTab storeSettings={storeSettings} />}
    </div>
  );
}
