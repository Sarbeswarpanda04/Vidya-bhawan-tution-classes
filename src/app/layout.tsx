import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { CHANNEL_INFO } from '@/data/channel';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'https://vidyabhawantutionclasses.vercel.app');
const siteLogo = '/vidyabhawantutionclasseslogo.png';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F9F9F9' },
    { media: '(prefers-color-scheme: dark)', color: '#0F0F0F' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${CHANNEL_INFO.name} | BSE Odisha Class 10 Tuition & YouTube Video Classes`,
  description:
    'Official website of Vidya Bhavan Tuition Classes (Vidya Bhawan Tuition Classes) — Watch Class 10 BSE Odisha Mathematics, Life Science, Physical Science, Geography, History & English classes by Kahnu Sir, Swapna Sankar Sir, Naran Sir, Abinash Sir, and Nirbhaya Sir.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: siteLogo, type: 'image/png', sizes: '512x512' }],
    apple: [{ url: siteLogo }],
  },
  keywords: [
    'Vidya Bhavan Tuition Classes',
    'Vidya Bhawan Tuition Classes',
    'VidyaBhavanTuitionClasses',
    'BSE Odisha Class 10',
    'Odia medium Class 10 tuition',
    'Sarala Saha Samikarana Class 10',
    'Posana Class 10 Life Science',
    'Rasayanika Pratikriya Class 10',
    'Kahnu Sir',
    'Kanhu Sir',
    'Swapna Sankar Sir',
    'Naran Sir',
    'Abinash Sir',
    'Nirbhaya Sir',
  ],
  authors: [{ name: CHANNEL_INFO.name }],
  creator: CHANNEL_INFO.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    title: `${CHANNEL_INFO.name} — Official YouTube Classroom & Faculty Hub`,
    description:
      'Stream Class 10 BSE Odisha video lectures, Shorts, subject playlists, and interactive quizzes from our 5 expert teachers.',
    siteName: CHANNEL_INFO.name,
    images: [
      {
        url: siteLogo,
        width: 500,
        height: 500,
        alt: `${CHANNEL_INFO.name} logo`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CHANNEL_INFO.name} | Class 10 YouTube Tuition`,
    description:
      'Free BSE Odisha Class 10 video classes, playlists & quizzes by Kahnu Sir, Swapna Sankar Sir, Naran Sir, Abinash Sir & Nirbhaya Sir.',
    images: [siteLogo],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
