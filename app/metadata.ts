import { Metadata, Viewport } from 'next';

// Next.js 14+ requires viewport to be exported separately
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0ea5e9',
};

export const metadata: Metadata = {
  title: 'Expense Tracker - Manage Your Personal Finances',
  description: 'Track, manage, and analyze your personal expenses with ease. Filter by category, sort by date, and get insights into your spending habits.',
  keywords: ['expense tracker', 'finance', 'budget', 'money management', 'personal finance'],
  authors: [{ name: 'Expense Tracker Team' }],
  creator: 'Expense Tracker',
  publisher: 'Expense Tracker',
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Expense Tracker',
    title: 'Expense Tracker - Manage Your Personal Finances',
    description: 'Track and manage your personal expenses with ease',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Expense Tracker',
    description: 'Track and manage your personal expenses',
  },
};
