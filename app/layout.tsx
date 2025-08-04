// File: app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google'; // Import font
import './globals.css';
import { cn } from '@/lib/utils'; // Pastikan utilitas cn diimpor

// Konfigurasi font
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
          'min-h-screen bg-background font-sans antialiased',
          inter.variable // Terapkan variabel font
        )}
      >
        {children}
      </body>
    </html>
  );
}