'use client';
import { useState } from 'react';
import axios from 'axios';
import { X, Plus, Minus, CheckCircle2, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartAndBookingModals() {
    const {
        cart,
        updateQty,
        clearCart,
        totalAmount,
        isCartOpen,
        setIsCartOpen,
        isBookModalOpen,
        setIsBookModalOpen,
    } = useCart();

    const [form, setForm] = useState({
        customer_name: '',
        phone: '',
        address: '',
        service_date: '',
    });
    const [loading, setLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

    const handleSubmit = async (e, isFromCart = false) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = {
                ...form,
                selected_items: isFromCart
                    ? cart
                    : [{ title: 'Quick Callback / General Cleaning Inquiry', price: 0, qty: 1 }],
                total_amount: isFromCart ? totalAmount : 0,
            };
            const res = await axios.post(`${API_URL}/api/bookings`, payload);
            setSuccessMsg(res.data.message);
            if (isFromCart) clearCart();
            setForm({ customer_name: '', phone: '', address: '', service_date: '' });
        } catch (err) {
            alert('Failed to submit booking. Please check your connection.');
        } finally {
            setLoading(false);
        }
    };

    const closeAll = () => {
        setIsCartOpen(false);
        setIsBookModalOpen(false);
        setSuccessMsg('');
    };

    return (
        <>
            {/* CART DRAWER */}
            {isCartOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
                    <div className="bg-white w-full max-w-md h-full flex flex-col justify-between p-6 overflow-y-auto shadow-2xl">
                        <div>
                            <div className="flex items-center justify-between border-b pb-4">
                                <h2 className="text-xl font-bold text-gray-900">Your Cleaning Cart</h2>
                                <button onClick={closeAll} className="p-1 text-gray-500 hover:text-gray-800">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            {successMsg ? (
                                <div className="my-10 text-center space-y-3">
                                    <CheckCircle2 className="w-14 h-14 text-green-600 mx-auto" />
                                    <h3 className="text-lg font-bold text-gray-900">Booking Confirmed!</h3>
                                    <p className="text-gray-600 text-sm">{successMsg}</p>
                                    <button
                                        onClick={closeAll}
                                        className="mt-4 bg-teal-600 text-white px-6 py-2 rounded-lg font-medium"
                                    >
                                        Done
                                    </button>
                                </div>
                            ) : cart.length === 0 ? (
                                <p className="text-center text-gray-500 my-16">
                                    Your cart is empty. Pick services from the homepage to get started!
                                </p>
                            ) : (
                                <>
                                    <div className="divide-y my-4">
                                        {cart.map((item) => (
                                            <div key={item.key} className="py-3 flex items-center justify-between gap-3">
                                                <div>
                                                    <h4 className="font-semibold text-gray-900 text-sm">{item.title}</h4>
                                                    <p className="text-teal-600 font-bold text-sm">₹{item.price}</p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => updateQty(item.key, -1)}
                                                        className="p-1 rounded bg-gray-100 hover:bg-gray-200"
                                                    >
                                                        {item.qty === 1 ? <Trash2 className="w-4 h-4 text-red-500" /> : <Minus className="w-4 h-4" />}
                                                    </button>
                                                    <span className="font-semibold text-sm w-5 text-center">{item.qty}</span>
                                                    <button
                                                        onClick={() => updateQty(item.key, 1)}
                                                        className="p-1 rounded bg-gray-100 hover:bg-gray-200"
                                                    >
                                                        <Plus className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="bg-teal-50 p-4 rounded-xl flex justify-between items-center mb-5">
                                        <span className="font-semibold text-gray-800">Estimated Total</span>
                                        <span className="text-xl font-extrabold text-teal-700">₹{totalAmount}</span>
                                    </div>

                                    <form onSubmit={(e) => handleSubmit(e, true)} className="space-y-3">
                                        <h3 className="font-bold text-gray-900 text-sm">Enter Details to Confirm</h3>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Full Name *"
                                            value={form.customer_name}
                                            onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                                            className="w-full border rounded-lg px-3 py-2 text-sm text-gray-900"
                                        />
                                        <input
                                            type="tel"
                                            required
                                            placeholder="Mobile / WhatsApp Number *"
                                            value={form.phone}
                                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                            className="w-full border rounded-lg px-3 py-2 text-sm text-gray-900"
                                        />
                                        <input
                                            type="date"
                                            value={form.service_date}
                                            onChange={(e) => setForm({ ...form, service_date: e.target.value })}
                                            className="w-full border rounded-lg px-3 py-2 text-sm text-gray-900"
                                        />
                                        <textarea
                                            required
                                            rows={2}
                                            placeholder="Complete Address *"
                                            value={form.address}
                                            onChange={(e) => setForm({ ...form, address: e.target.value })}
                                            className="w-full border rounded-lg px-3 py-2 text-sm text-gray-900"
                                        />
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition cursor-pointer"
                                        >
                                            {loading ? 'Submitting...' : 'Confirm Booking'}
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* QUICK BOOK NOW MODAL */}
            {isBookModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl relative">
                        <button
                            onClick={closeAll}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {successMsg ? (
                            <div className="py-8 text-center space-y-3">
                                <CheckCircle2 className="w-14 h-14 text-green-600 mx-auto" />
                                <h3 className="text-xl font-bold text-gray-900">Request Received!</h3>
                                <p className="text-gray-600 text-sm">{successMsg}</p>
                                <button
                                    onClick={closeAll}
                                    className="mt-3 bg-teal-600 text-white px-6 py-2 rounded-lg font-medium"
                                >
                                    Close
                                </button>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-xl font-extrabold text-gray-900">Book a Cleaning Service</h2>
                                <p className="text-sm text-gray-500 mb-4">
                                    Fill in your details and Swaraj Cleaning Service will call you right back.
                                </p>
                                <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-3">
                                    <input
                                        type="text"
                                        required
                                        placeholder="Your Name *"
                                        value={form.customer_name}
                                        onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                                        className="w-full border rounded-lg px-3.5 py-2.5 text-sm text-gray-900"
                                    />
                                    <input
                                        type="tel"
                                        required
                                        placeholder="Phone Number *"
                                        value={form.phone}
                                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                        className="w-full border rounded-lg px-3.5 py-2.5 text-sm text-gray-900"
                                    />
                                    <input
                                        type="date"
                                        value={form.service_date}
                                        onChange={(e) => setForm({ ...form, service_date: e.target.value })}
                                        className="w-full border rounded-lg px-3.5 py-2.5 text-sm text-gray-900"
                                    />
                                    <textarea
                                        required
                                        rows={3}
                                        placeholder="Address & Service Needed (e.g., 2BHK Deep Cleaning) *"
                                        value={form.address}
                                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                                        className="w-full border rounded-lg px-3.5 py-2.5 text-sm text-gray-900"
                                    />
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition cursor-pointer"
                                    >
                                        {loading ? 'Sending...' : 'Request Free Callback'}
                                    </button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
