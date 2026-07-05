// ═══════════════════════════════════════════════════════
// THE GATE — Layer 3, the one question the whole app asks.
//
// v1 is a MOCK: signing in just writes a flag to the device.
// Every locked screen asks `isSubscribed`; nothing else knows
// how the answer is produced. When real billing arrives
// (Phase 5: Supabase Auth + RevenueCat), only `signIn` changes.
// ═══════════════════════════════════════════════════════

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const STORAGE_KEY = 'ctrla.isSubscribed';

type AuthState = {
  /** null while the flag is still loading from disk. */
  isSubscribed: boolean | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isSubscribed, setIsSubscribed] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        setIsSubscribed(stored === 'true');
      } catch {
        setIsSubscribed(false);
      }
      // The root layout hides the splash once fonts AND this flag are ready.
    })();
  }, []);

  const signIn = async () => {
    await AsyncStorage.setItem(STORAGE_KEY, 'true');
    setIsSubscribed(true);
  };

  const signOut = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setIsSubscribed(false);
  };

  return (
    <AuthContext.Provider value={{ isSubscribed, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
