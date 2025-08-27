
'use client';

import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import { User, onAuthStateChanged, signOut, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';
import { usePathname, useRouter } from 'next/navigation';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>;
  loginWithGoogle: () => Promise<any>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Public routes that do not require authentication
const PUBLIC_ROUTES = ['/login', '/register', '/'];

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (loading) return;

    const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
    const isAuthRoute = pathname === '/login' || pathname === '/register';

    if (!user && !isPublicRoute) {
      // If user is not logged in and trying to access a protected page,
      // redirect to login.
      router.push('/login');
    } else if (user && isAuthRoute) {
      // If user is logged in and tries to access login/register,
      // redirect to the main app feed.
      router.push('/feed');
    }
  }, [user, loading, pathname, router]);


  const logout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const loginWithGoogle = async () => {
    return signInWithPopup(auth, googleProvider);
  };
  
  const value = { user, loading, logout, loginWithGoogle };
  
  if (loading) {
    return (
       <div className="flex items-center justify-center h-screen">
        <div className="text-2xl font-headline">Loading Arcadia...</div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
