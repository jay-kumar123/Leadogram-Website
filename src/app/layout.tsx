import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Leadogram | Ad Management Platform for Meta Ads and WhatsApp',
  description:
    'Create and manage Facebook and Instagram ads, track leads, and handle WhatsApp conversations from one workspace. Built for business owners and agencies.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={poppins.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
