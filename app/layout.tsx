import './globals.css';
import type { Metadata } from 'next';
import { Inter, Oswald } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import { CartProvider } from '@/components/providers/cart-provider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ErrorBoundary } from '@/components/ui/error-boundary';
import { CookieConsent } from '@/components/legal/cookie-consent';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const oswald = Oswald({ subsets: ['latin'], variable: '--font-oswald' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: 'SCPNCQ - Streetwear de La Réunion | Si c\'est pas nous c\'est qui ?',
  description: 'Découvrez la marque streetwear SCPNCQ de La Réunion. Vêtements urban, t-shirts lifestyle. Motivation, solidarité, rue, ambition.',
  keywords: 'streetwear, La Réunion, urban, t-shirt, mode, SCPNCQ',
  openGraph: {
    title: 'SCPNCQ - Streetwear de La Réunion',
    description: 'Si c\'est pas nous c\'est qui ? Découvrez nos collections streetwear.',
    type: 'website',
    locale: 'fr_FR',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <body className={`${inter.variable} ${oswald.variable} font-sans antialiased bg-black text-white`}>
        <ErrorBoundary>
          <CartProvider>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </CartProvider>
        </ErrorBoundary>
        <CookieConsent />
        <Toaster />
      </body>
    </html>
  );
}