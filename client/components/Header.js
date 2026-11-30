'use client';
import Link from 'next/link';
import { Phone, ShoppingCart, Sparkles, MessageCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Header() {
    const { totalCount, setIsCartOpen, setIsBookModalOpen } = useCart();
    const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+919876543210';
    const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';
    const whatsappMsg = encodeURIComponent(
        'Hello Swaraj Cleaning Service, I would like to inquire about home/office cleaning.'
    );

    return (
        <header className="sticky top-0 z-40 bg-white shadow-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                {/* Left: Business Name */}
                <Link href="/" className="flex items-center gap-2.5">
                    <div className="bg-teal-600 text-white p-2 rounded-xl shadow-sm">
                        <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                        <span className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight block leading-none">
                            Swaraj <span className="text-teal-600">Cleaning Service</span>
                        </span>
                        <span className="text-xs text-gray-500 hidden sm:block">
                            Sparkling Homes & Offices
                        </span>
                    </div>
                </Link>

                {/* Right: WhatsApp, Call, Book Now, Cart */}
                <div className="flex items-center gap-2 sm:gap-3">
                    {/* WhatsApp Icon */}
                    <a
                        href={`https://wa.me/${whatsapp}?text=${whatsappMsg}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat on WhatsApp"
                        className="p-2.5 rounded-full bg-green-50 text-green-600 hover:bg-green-600 hover:text-white transition"
                        title="WhatsApp Us"
                    >
                        <MessageCircle className="w-5 h-5" />
                    </a>

                    {/* Direct Call Icon */}
                    <a
                        href={`tel:${phone}`}
                        aria-label="Call Us"
                        className="p-2.5 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                        title="Call Now"
                    >
                        <Phone className="w-5 h-5" />
                    </a>

                    {/* Book Now Button */}
                    <button
                        onClick={() => setIsBookModalOpen(true)}
                        className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm shadow-sm transition cursor-pointer"
                    >
                        Book Now
                    </button>

                    {/* Cart Button */}
                    <button
                        onClick={() => setIsCartOpen(true)}
                        aria-label="Open Cart"
                        className="relative p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 transition cursor-pointer"
                    >
                        <ShoppingCart className="w-5 h-5" />
                        {totalCount > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                {totalCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
}
