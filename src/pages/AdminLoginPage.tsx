import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '../auth/AdminAuthContext';
import { ADMIN_EMAIL } from '../firebase';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';

export function AdminLoginPage() {
  const { t } = useI18n();
  const { isAdmin, authReady, authError, signInWithGoogle, clearAuthError } = useAdminAuth();
  const { navigate } = useRouter();
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (authReady && isAdmin) {
      navigate('/admin');
    }
  }, [authReady, isAdmin, navigate]);

  const handleGoogleSignIn = async () => {
    clearAuthError();
    setSubmitting(true);
    try {
      const ok = await signInWithGoogle();
      if (ok) {
        navigate('/admin');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const errorText =
    authError === 'unauthorized_account'
      ? t.admin.errorUnauthorizedAccount
      : authError === 'popup_closed'
      ? t.admin.errorPopupClosed
      : authError === 'auth_failed'
      ? t.admin.errorAuthFailed
      : '';

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20 min-w-0">
      <div className="max-w-md mx-auto bg-[#1A1E24] border border-[#292E36] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#E32636]/15 border border-[#E32636]/30 flex items-center justify-center text-[#E32636] shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-[#FFFFFF]">
              {t.admin.loginTitle}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#A5AAB2] leading-relaxed">
              {t.admin.loginSubtitle}
            </p>
          </div>
        </div>

        <div className="bg-[#14171C] border border-[#292E36] rounded-xl p-4 space-y-1">
          <div className="text-xs text-[#A5AAB2]">{t.admin.authorizedEmailLabel}</div>
          <div className="font-mono text-sm font-semibold text-[#FFFFFF] break-all">
            {ADMIN_EMAIL}
          </div>
        </div>

        {errorText && (
          <div
            role="alert"
            className="text-xs font-medium text-[#FCA5A5] bg-[#E32636]/15 border border-[#E32636]/40 rounded-lg px-3.5 py-2.5"
          >
            {errorText}
          </div>
        )}

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={submitting || !authReady}
          className="w-full py-3 px-5 text-sm font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] disabled:opacity-60 rounded-lg transition-colors flex items-center justify-center gap-2.5"
        >
          <span>{submitting ? t.admin.signingInBtn : t.admin.googleLoginBtn}</span>
        </button>
      </div>
    </div>
  );
}
