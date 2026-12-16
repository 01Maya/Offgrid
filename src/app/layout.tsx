import type { Metadata, Viewport } from 'next';
import { Anybody, Instrument_Serif } from 'next/font/google';
import './globals.css';

const display = Anybody({ subsets: ['latin'], axes: ['wdth'], display: 'swap', variable: '--f-display' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], display: 'swap', variable: '--f-serif' });

export const metadata: Metadata = {
  title: 'OFFGRID',
  description: 'Luggage for the places the signal doesn’t reach.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
