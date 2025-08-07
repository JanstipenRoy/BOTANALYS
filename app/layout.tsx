// File: app/layout.tsx (Versi Diperbaiki)

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Jarwo AI Chatbox',
  description: 'Chatbot AI canggih oleh Janstipen Roy Mansen',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          // KELAS 'bg-background' TELAH DIHAPUS DARI SINI
          'min-h-screen font-sans antialiased',
          inter.variable
        )}
      >
        {children}
      </body>
    </html>
  );
}