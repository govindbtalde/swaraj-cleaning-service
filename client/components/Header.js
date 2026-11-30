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
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
                {/* Brand Name / Logo */}
                <a href="/" className="flex flex-col leading-tight min-w-0">
                    <span className="text-sm sm:text-xl font-bold text-teal-700 truncate">
                        Swaraj Cleaning Service
                    </span>
                    <span className="hidden sm:block text-xs text-slate-500">
                        Sparkling Homes & Offices
                    </span>
                </a>

                {/* Right Actions */}
                <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
                    <a
                        href="#services"
                        className="text-xs sm:text-sm font-medium text-slate-700 hover:text-teal-700 px-2 py-1.5"
                    >
                        Services
                    </a>
                    <a
                        href="#booking"
                        className="bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg whitespace-nowrap"
                    >
                        Book Now
                    </a>
                </div>
            </div>
        </header>

    );
}
