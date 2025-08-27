
'use client';

import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import { User } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase';
import { usePathname, useRouter } from 'next/navigation';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  logout: () => Promise<any>;
  loginWithGoogle: () => Promise<any>;
  loginWithEmail: (email: string, password: string) => Promise<any>;
  signUpWithEmail: (email: string, password: string) => Promise<any>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Public routes that do not require authentication
const PUBLIC_ROUTES = ['/login', '/register', '/'];

export function AuthProvider({ children }: PropsWithChildren) {
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };

    getSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [supabase.auth]);

  useEffect(() => {
    if (loading) return;

    const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
    const isAuthRoute = pathname === '/login' || pathname === '/register';

    if (!user && !isPublicRoute) {
      router.push('/login');
    } else if (user && (isAuthRoute || pathname === '/')) {
      router.push('/feed');
    }
  }, [user, loading, pathname, router]);

  const logout = async () => {
    return supabase.auth.signOut();
  };

  const loginWithGoogle = async () => {
    return supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });
  };

  const loginWithEmail = async (email: string, password: string) => {
    return supabase.auth.signInWithPassword({ email, password });
  };
  
  const signUpWithEmail = async (email: string, password: string) => {
    return supabase.auth.signUp({ email, password });
  }

  const value = { user, loading, logout, loginWithGoogle, loginWithEmail, signUpWithEmail };
  
  // No longer show a loading screen here to prevent layout shifts,
  // the individual pages will handle their loading state.
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
