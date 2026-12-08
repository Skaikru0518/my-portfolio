import type { Metadata } from 'next';
import { Familjen_Grotesk } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/providers/theme-provider';

const familjen = Familjen_Grotesk({
  variable: '--font-familjen',
  subsets: ['latin', 'latin-ext'],
});

const title = 'Péter Dobi, full-stack developer';
const description =
  'Immunologist turned full-stack developer. Péter Dobi builds web, desktop and mobile software at VandsLAB in Hungary.';

export const metadata: Metadata = {
  title,
  description,
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.ico',
  },
  authors: [{ name: 'Péter Dobi' }],
  openGraph: {
    title,
    description,
    url: 'https://skaikru-portfolio.vercel.app',
    siteName: 'Péter Dobi',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={familjen.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
