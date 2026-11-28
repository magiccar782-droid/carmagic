import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import { ADMIN_EMAIL, auth, googleProvider } from '../firebase';

interface AdminAuthContextValue {
  user: User | null;
  isAdmin: boolean;
  authReady: boolean;
  authError: string;
  signInWithGoogle: () => Promise<boolean>;
  logout: () => Promise<void>;
  clearAuthError: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

function isAuthorizedAdminUser(currentUser: User | null): currentUser is User {
  if (!currentUser || currentUser.isAnonymous || !currentUser.emailVerified) {
    return false;
  }
  const normalizedEmail = (currentUser.email || '').trim().toLowerCase();
  return normalizedEmail === ADMIN_EMAIL;
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        if (!isAuthorizedAdminUser(currentUser)) {
          setAuthError('unauthorized_account');
          setUser(null);
          await signOut(auth).catch(() => {});
        } else {
          setAuthError('');
          setUser(currentUser);
        }
      } else {
        setUser(null);
      }
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async (): Promise<boolean> => {
    setAuthError('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (!isAuthorizedAdminUser(result.user)) {
        setAuthError('unauthorized_account');
        await signOut(auth).catch(() => {});
        setUser(null);
        return false;
      }
      setUser(result.user);
      return true;
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('popup_closed');
      } else {
        setAuthError('auth_failed');
      }
      return false;
    }
  };

  const logout = async () => {
    setAuthError('');
    await signOut(auth);
    setUser(null);
  };

  const isAdmin = isAuthorizedAdminUser(user);

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        isAdmin,
        authReady,
        authError,
        signInWithGoogle,
        logout,
        clearAuthError: () => setAuthError(''),
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider');
  }
  return ctx;
}
