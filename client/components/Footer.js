import Link from 'next/link';
import { Phone, MessageCircle, MapPin, Sparkles } from 'lucide-react';

export default function Footer() {
    const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+919876543210';
    const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';

    return (
        <footer className="bg-gray-900 text-gray-300 pt-14 pb-8 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-gray-800 pb-10">
                <div>
                    <div className="flex items-center gap-2 text-white mb-3">
                        <Sparkles className="w-6 h-6 text-teal-400" />
                        <span className="text-xl font-extrabold">Swaraj Cleaning Service</span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Professional, eco-friendly, and reliable home and office deep cleaning services.
                        Trained staff, modern equipment, and 100% satisfaction guaranteed.
                    </p>
                </div>

                <div>
                    <h3 className="text-white font-bold mb-3">Our Services</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li>Full House Deep Cleaning</li>
                        <li>Office & Commercial Cleaning</li>
                        <li>Kitchen & Bathroom Sanitization</li>
                        <li>Sofa, Mattress & Carpet Shampooing</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-bold mb-3">Contact Us</h3>
                    <ul className="space-y-2.5 text-sm">
                        <li>
                            <a href={`tel:${phone}`} className="flex items-center gap-2 hover:text-teal-400">
                                <Phone className="w-4 h-4 text-teal-400" /> {phone}
                            </a>
                        </li>
                        <li>
                            <a
                                href={`https://wa.me/${whatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-green-400"
                            >
                                <MessageCircle className="w-4 h-4 text-green-400" /> Chat on WhatsApp
                            </a>
                        </li>
                        <li className="flex items-center gap-2 text-gray-400">
                            <MapPin className="w-4 h-4 text-teal-400" /> Maharashtra, India
                        </li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
                <p>© {new Date().getFullYear()} Swaraj Cleaning Service. All rights reserved.</p>
                <Link href="/admin" className="hover:text-gray-300 mt-2 sm:mt-0">
                    Admin Login
                </Link>
            </div>
        </footer>
    );
}
