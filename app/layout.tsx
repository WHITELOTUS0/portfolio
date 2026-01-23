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
  metadataBase: new URL('https://www.glorrys.com'),
  title: {
    default: 'Glorry Sibomana | AI Engineer & Tech Entrepreneur',
    template: '%s | Glorry Sibomana',
  },
  description:
    'AI Engineer and Tech Entrepreneur specializing in large language models, vision-language systems, and retrieval-augmented generation. Co-founder of Piaxis Tech, Founder of AI Studio Rwanda. Building multilingual AI solutions for Africa.',
  keywords: [
    'AI Engineer',
    'Tech Entrepreneur',
    'Machine Learning',
    'LLM',
    'RAG',
    'Vision-Language Models',
    'African Languages',
    'NLP',
    'Multilingual AI',
    'Fintech',
    'Edge AI',
    'Agentic AI',
    'Rwanda',
    'Uganda',
    'CMU Africa',
  ],
  authors: [{ name: 'Glorry Sibomana' }],
  creator: 'Glorry Sibomana',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.glorrys.com',
    siteName: 'Glorry Sibomana',
    title: 'Glorry Sibomana | AI Engineer & Tech Entrepreneur',
    description:
      'AI Engineer and Tech Entrepreneur building multilingual, ethical AI systems for Africa. Co-founder of Piaxis Tech, Founder of AI Studio Rwanda.',
    images: [
      {
        url: 'https://www.glorrys.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Glorry Sibomana - AI Engineer & Tech Entrepreneur',
        type: 'image/jpeg',
      },
      {
        url: 'https://www.glorrys.com/og-image-square.jpg',
        width: 630,
        height: 630,
        alt: 'Glorry Sibomana - AI Engineer & Tech Entrepreneur',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Glorry Sibomana | AI Engineer & Tech Entrepreneur',
    description:
      'AI Engineer and Tech Entrepreneur building multilingual, ethical AI systems for Africa.',
    images: ['https://www.glorrys.com/og-image.jpg'],
    creator: '@glorry_in_code',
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
  alternates: {
    canonical: 'https://www.glorrys.com',
  },
  verification: {
    google: 'XU8q29bFiz2MZAMMRrdhWUhALqZBkUVj-znz1FeNNik',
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
