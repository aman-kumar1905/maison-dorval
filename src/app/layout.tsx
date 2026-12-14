import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import { ShopProvider } from '@/context/ShopContext';
import SmoothScroll from '@/components/common/SmoothScroll';
import CartDrawer from '@/components/modals/CartDrawer';
import WishlistDrawer from '@/components/modals/WishlistDrawer';
import QuickViewModal from '@/components/modals/QuickViewModal';
import VIPAppointmentModal from '@/components/modals/VIPAppointmentModal';
import SearchModal from '@/components/modals/SearchModal';
import CheckoutModal from '@/components/modals/CheckoutModal';

export const metadata: Metadata = {
  title: "MAISON D'ORVAL | Haute Joaillerie Paris • Place Vendôme",
  description:
    'French High Jewellery Maison established in 1894 on Place Vendôme. Sovereign 18-karat responsibly sourced gold, Type IIa certified solitaire diamonds, and bespoke bridal suites.',
  keywords: [
    'Haute Joaillerie',
    'Luxury Jewellery',
    'Place Vendôme',
    'Diamond Rings',
    'Gold Necklaces',
    'Bridal Jewellery',
    'Maison D’Orval',
    'Bespoke Jewellery Paris',
  ],
  authors: [{ name: "Maison D'Orval" }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#070709',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-[#070709] text-[#faf7f2] font-sans antialiased selection:bg-[#c5a059] selection:text-[#070709]">
        <ShopProvider>
          <SmoothScroll>
            {children}
            <CartDrawer />
            <WishlistDrawer />
            <QuickViewModal />
            <VIPAppointmentModal />
            <SearchModal />
            <CheckoutModal />
          </SmoothScroll>
        </ShopProvider>
        <Script
          src="https://ai-lead-engine-widget.vercel.app/widget.js"
          strategy="afterInteractive"
          data-api-url="https://ai-lead-engine-backend.onrender.com"
          data-client-id="demo_jewellery"
        />
      </body>
    </html>
  );
}
