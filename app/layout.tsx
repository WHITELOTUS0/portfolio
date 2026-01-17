import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Sora } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://glorry.dev'),
  title: {
    default: 'Glorry Sibomana | AI Engineer',
    template: '%s | Glorry Sibomana',
  },
  description:
    'AI Engineer specializing in large language models, vision-language systems, and retrieval-augmented generation. Building multilingual AI solutions for low-resource African languages.',
  keywords: [
    'AI Engineer',
    'Machine Learning',
    'LLM',
    'RAG',
    'Vision-Language Models',
    'African Languages',
    'NLP',
    'Multilingual AI',
  ],
  authors: [{ name: 'Glorry Sibomana' }],
  creator: 'Glorry Sibomana',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://glorry.dev',
    siteName: 'Glorry Sibomana',
    title: 'Glorry Sibomana | AI Engineer',
    description:
      'AI Engineer building multilingual, ethical AI systems for Africa and beyond.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Glorry Sibomana - AI Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Glorry Sibomana | AI Engineer',
    description:
      'AI Engineer building multilingual, ethical AI systems for Africa and beyond.',
    images: ['/og-image.png'],
    creator: '@glorry',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${sora.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
