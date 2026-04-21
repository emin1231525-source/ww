import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'RailOps - Eisenbahndienstleistungssystem',
    template: '%s | RailOps',
  },
  description:
    'Enterprise Railway Operations Management System fuer Eisenbahndienstleistungsunternehmen',
  keywords: ['railway', 'operations', 'management', 'Eisenbahn', 'Disposition'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body className={inter.className}>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1B3A6B',
              color: '#fff',
            },
            success: {
              style: {
                background: '#16a34a',
              },
            },
            error: {
              style: {
                background: '#E8001D',
              },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
