// src/app/layout.tsx
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

import Header from './components/system/Header/Header';
import MobileHeader from './components/system/Mobile/MobileHeader/MobileHeader';
import Footer from './components/system/Footer/Footer';

/* ======================================================
   Fonts
   ====================================================== */

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

/* ======================================================
   Metadata (Production-Ready Baseline)
   ====================================================== */

export const metadata: Metadata = {
  title: {
    default: 'Intercultural Media Alliance',
    template: '%s | Intercultural Media Alliance',
  },
  description:
    'Intercultural Media Alliance (IMA) is a cultural and educational institution advancing excellence in media, arts, and storytelling across communities.',
  applicationName: 'IMA',
  metadataBase: new URL('https://interculturalmediaalliance.org'),
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/icon.png',
  },
};

/* ======================================================
   Root Layout (HTML-Valid, Hydration-Safe)
   ====================================================== */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {/* Global Chrome 
          Note: Components handle their own Desktop/Mobile 
          visibility internally via CSS Media Queries 
        */}
        <Header />
        <MobileHeader />

        {/* App content */}
        <main id="main-content">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}