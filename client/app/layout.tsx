import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartAndBookingModals from '@/components/CartAndBookingModals';
import FloatingContact from '@/components/FloatingContact';


export const metadata: Metadata = {
  title: 'Swaraj Cleaning Service | Home & Office Deep Cleaning',
  description: 'Book professional home, office, and customised cleaning services online.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <FloatingContact />
        <CartProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CartAndBookingModals />
        </CartProvider>
      </body>
    </html>
  );
}
