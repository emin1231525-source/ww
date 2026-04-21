'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from './Sidebar';
import Header from './Header';
import authService from '@/lib/auth';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(authService.getStoredUser());

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.replace('/auth/login');
      return;
    }

    // Load current user if not already stored
    if (!user) {
      authService
        .me()
        .then((u) => {
          authService.storeUser(u);
          setUser(u);
        })
        .catch(() => {
          authService.clearTokens?.();
          router.replace('/auth/login');
        });
    }
  }, [router, user]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-rail-dark">
        <div className="text-white animate-pulse">Laden...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-rail-light overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        user={user}
      />

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          user={user}
        />

        <main className="flex-1 overflow-y-auto p-6 bg-rail-light">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
