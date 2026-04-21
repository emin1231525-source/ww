'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to dashboard or login
    router.replace('/dashboard');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-rail-dark">
      <div className="text-center">
        <div className="animate-pulse">
          <h1 className="text-4xl font-bold text-white mb-2">RailOps</h1>
          <p className="text-gray-400">Eisenbahndienstleistungssystem</p>
          <div className="mt-4 flex justify-center">
            <div className="h-2 w-24 bg-rail-secondary rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
