'use client';
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Trash2, LogOut } from 'lucide-react';

interface BookingItem {
    title: string;
    qty: number;
    price: number;
}

interface Booking {
    id: number;
    customer_name: string;
    phone: string;
    address: string;
    service_date?: string;
    selected_items: string | BookingItem[];
    total_amount: number;
    status: string;
}

interface Banner {
    id: number;
    title: string;
    subtitle: string;
}

interface Category {
    id: number;
    title: string;
    description?: string;
    starting_price: number | string;
    image_url?: string;
    is_active?: boolean;
}

interface AddonService {
    id: number;
    title: string;
    price: number;
}

interface TopService {
    id: number;
    title: string;
    price: number;
    rating: number;
}

interface Testimonial {
    id: number;
    customer_name: string;
    location?: string;
    review_text: string;
}

export default function AdminDashboard() {
    const [token, setToken] = useState('');
    const [loginForm, setLoginForm] = useState({ username: '', password: '' });
    const [activeTab, setActiveTab] = useState('bookings');

    const [bookings, setBookings] = useState<Booking[]>([]);
    const [banners, setBanners] = useState<Banner[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [addons, setAddons] = useState<AddonService[]>([]);
    const [topServices, setTopServices] = useState<TopService[]>([]);
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

    const [newBanner, setNewBanner] = useState({
        title: '',
        subtitle: '',
        image_url: '',
        button_text: 'Book Now',
    });
    const [newAddon, setNewAddon] = useState({
        title: '',
        description: '',
        price: '',
        image_url: '',
    });
    const [newTop, setNewTop] = useState({
        title: '',
        price: '',
        rating: '5.0',
        image_url: '',
    });
    const [newReview, setNewReview] = useState({
        customer_name: '',
        location: '',
        rating: 5,
        review_text: '',
    });

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

    const handleLogout = useCallback(() => {
        localStorage.removeItem('swaraj_admin_token');
        setToken('');
    }, []);

    const fetchAllData = useCallback(
        async (authToken: string) => {
            const headers = { headers: { Authorization: `Bearer ${authToken}` } };
            try {
                const [bRes, banRes, catRes, addRes, topRes, revRes] = await Promise.all([
                    axios.get(`${API_URL}/api/admin/bookings`, headers),
                    axios.get(`${API_URL}/api/admin/banners`, headers),
                    axios.get(`${API_URL}/api/admin/categories`, headers),
                    axios.get(`${API_URL}/api/admin/addon-services`, headers),
                    axios.get(`${API_URL}/api/admin/top-services`, headers),
                    axios.get(`${API_URL}/api/admin/testimonials`, headers),
                ]);
                setBookings(bRes.data);
                setBanners(banRes.data);
                setCategories(catRes.data);
                setAddons(addRes.data);
                setTopServices(topRes.data);
                setTestimonials(revRes.data);
            } catch (err: unknown) {
                if (axios.isAxiosError(err) && err.response?.status === 401) {
                    handleLogout();
                }
            }
        },
        [API_URL, handleLogout]
    );

    useEffect(() => {
        const saved = localStorage.getItem('swaraj_admin_token');
        if (saved) setToken(saved);
    }, []);

    useEffect(() => {
        if (token) fetchAllData(token);
    }, [token, fetchAllData]);

    const authHeaders = { headers: { Authorization: `Bearer ${token}` } };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${API_URL}/api/admin/login`, loginForm);
            localStorage.setItem('swaraj_admin_token', res.data.token);
            setToken(res.data.token);
        } catch {
            alert('Invalid username or password');
        }
    };

    const handleImageUpload = async (file: File, callback: (url: string) => void) => {
        const formData = new FormData();
        formData.append('image', file);
        const res = await axios.post(`${API_URL}/api/admin/upload`, formData, {
            headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
        });
        callback(res.data.imageUrl);
    };

    if (!token) {
        return (
            <div className="max-w-md mx-auto my-20 bg-white p-8 rounded-2xl shadow-lg border">
                <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Swaraj Admin Login</h1>
                <p className="text-sm text-gray-500 mb-6">Manage landing page banners, prices & leads</p>
                <form onSubmit={handleLogin} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Username (admin)"
                        required
                        value={loginForm.username}
                        onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                        className="w-full border rounded-lg px-4 py-2.5"
                    />
                    <input
                        type="password"
                        placeholder="Password (swaraj123)"
                        required
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                        className="w-full border rounded-lg px-4 py-2.5"
                    />
                    <button className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl cursor-pointer">
                        Login
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                    Swaraj Cleaning Admin Panel
                </h1>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-red-100 cursor-pointer"
                >
                    <LogOut className="w-4 h-4" /> Logout
                </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-2 mb-8 border-b pb-4">
                {[
                    { id: 'bookings', label: `Customer Leads (${bookings.length})` },
                    { id: 'banners', label: 'Hero Banners' },
                    { id: 'categories', label: '3 Main Packages' },
                    { id: 'addons', label: 'Pick What You Need' },
                    { id: 'top', label: 'Top Services' },
                    { id: 'reviews', label: 'Customer Feedback' },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${activeTab === tab.id
                                ? 'bg-teal-600 text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-100 border'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* TAB 1: BOOKINGS / LEADS */}
            {activeTab === 'bookings' && (
                <div className="bg-white rounded-2xl shadow-sm border overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 border-b text-gray-600">
                            <tr>
                                <th className="p-4">Customer</th>
                                <th className="p-4">Phone</th>
                                <th className="p-4">Address & Date</th>
                                <th className="p-4">Selected Services</th>
                                <th className="p-4">Total</th>
                                <th className="p-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {bookings.map((b) => {
                                const items: BookingItem[] =
                                    typeof b.selected_items === 'string'
                                        ? JSON.parse(b.selected_items)
                                        : b.selected_items;
                                return (
                                    <tr key={b.id}>
                                        <td className="p-4 font-bold">{b.customer_name}</td>
                                        <td className="p-4 text-teal-600 font-semibold">{b.phone}</td>
                                        <td className="p-4">
                                            <div>{b.address}</div>
                                            {b.service_date && (
                                                <span className="text-xs text-gray-400">
                                                    Date: {b.service_date.split('T')[0]}
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4">
                                            {items?.map((i, idx) => (
                                                <div key={idx} className="text-xs">
                                                    • {i.title} (x{i.qty}) - ₹{i.price}
                                                </div>
                                            ))}
                                        </td>
                                        <td className="p-4 font-bold">₹{b.total_amount}</td>
                                        <td className="p-4">
                                            <select
                                                value={b.status}
                                                onChange={async (e) => {
                                                    await axios.put(
                                                        `${API_URL}/api/admin/bookings/${b.id}/status`,
                                                        { status: e.target.value },
                                                        authHeaders
                                                    );
                                                    fetchAllData(token);
                                                }}
                                                className="border rounded-lg px-2 py-1 text-xs font-semibold"
                                            >
                                                <option>Pending</option>
                                                <option>Confirmed</option>
                                                <option>Completed</option>
                                                <option>Cancelled</option>
                                            </select>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            {/* TAB 2: HERO BANNERS */}
            {activeTab === 'banners' && (
                <div className="space-y-6">
                    <form
                        onSubmit={async (e) => {
                            e.preventDefault();
                            await axios.post(`${API_URL}/api/admin/banners`, newBanner, authHeaders);
                            setNewBanner({ title: '', subtitle: '', image_url: '', button_text: 'Book Now' });
                            fetchAllData(token);
                        }}
                        className="bg-white p-6 rounded-2xl border grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
                    >
                        <div>
                            <label className="text-xs font-bold text-gray-600">Banner Heading</label>
                            <input
                                required
                                value={newBanner.title}
                                onChange={(e) => setNewBanner({ ...newBanner, title: e.target.value })}
                                className="w-full border rounded-lg px-3 py-2 text-sm mt-1"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-600">Subtitle</label>
                            <input
                                value={newBanner.subtitle}
                                onChange={(e) => setNewBanner({ ...newBanner, subtitle: e.target.value })}
                                className="w-full border rounded-lg px-3 py-2 text-sm mt-1"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-600 block">Banner Image *</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    e.target.files?.[0] &&
                                    handleImageUpload(e.target.files[0], (url) =>
                                        setNewBanner({ ...newBanner, image_url: url })
                                    )
                                }
                                className="text-xs mt-1"
                            />
                        </div>
                        <button
                            disabled={!newBanner.image_url}
                            className="bg-teal-600 text-white font-bold py-2 px-4 rounded-lg text-sm disabled:opacity-50 cursor-pointer"
                        >
                            + Add Banner
                        </button>
                    </form>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {banners.map((b) => (
                            <div
                                key={b.id}
                                className="bg-white p-4 rounded-xl border flex justify-between items-center"
                            >
                                <div>
                                    <h4 className="font-bold">{b.title}</h4>
                                    <p className="text-xs text-gray-500">{b.subtitle}</p>
                                </div>
                                <button
                                    onClick={async () => {
                                        await axios.delete(`${API_URL}/api/admin/banners/${b.id}`, authHeaders);
                                        fetchAllData(token);
                                    }}
                                    className="text-red-500 p-2 cursor-pointer"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* TAB 3: 3 MAIN PACKAGES */}
            {activeTab === 'categories' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {categories.map((cat) => (
                        <div key={cat.id} className="bg-white p-6 rounded-2xl border space-y-3">
                            <input
                                value={cat.title}
                                onChange={(e) =>
                                    setCategories(
                                        categories.map((c) => (c.id === cat.id ? { ...c, title: e.target.value } : c))
                                    )
                                }
                                className="w-full border rounded-lg px-3 py-2 font-bold"
                            />
                            <textarea
                                rows={2}
                                value={cat.description || ''}
                                onChange={(e) =>
                                    setCategories(
                                        categories.map((c) =>
                                            c.id === cat.id ? { ...c, description: e.target.value } : c
                                        )
                                    )
                                }
                                className="w-full border rounded-lg px-3 py-2 text-sm"
                            />
                            <div>
                                <label className="text-xs text-gray-500">Starting Price (₹)</label>
                                <input
                                    type="number"
                                    value={cat.starting_price}
                                    onChange={(e) =>
                                        setCategories(
                                            categories.map((c) =>
                                                c.id === cat.id ? { ...c, starting_price: e.target.value } : c
                                            )
                                        )
                                    }
                                    className="w-full border rounded-lg px-3 py-2 font-bold text-teal-600"
                                />
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 block">Upload Card Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                        e.target.files?.[0] &&
                                        handleImageUpload(e.target.files[0], (url) =>
                                            setCategories(
                                                categories.map((c) => (c.id === cat.id ? { ...c, image_url: url } : c))
                                            )
                                        )
                                    }
                                    className="text-xs mt-1"
                                />
                            </div>
                            <button
                                onClick={async () => {
                                    await axios.put(
                                        `${API_URL}/api/admin/categories/${cat.id}`,
                                        { ...cat, is_active: true },
                                        authHeaders
                                    );
                                    alert('Updated!');
                                }}
                                className="w-full bg-teal-600 text-white font-bold py-2 rounded-lg text-sm cursor-pointer"
                            >
                                Save Changes
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* TAB 4: PICK ONLY WHAT YOU NEED */}
            {activeTab === 'addons' && (
                <div className="space-y-6">
                    <form
                        onSubmit={async (e) => {
                            e.preventDefault();
                            await axios.post(`${API_URL}/api/admin/addon-services`, newAddon, authHeaders);
                            setNewAddon({ title: '', description: '', price: '', image_url: '' });
                            fetchAllData(token);
                        }}
                        className="bg-white p-6 rounded-2xl border grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
                    >
                        <input
                            required
                            placeholder="Service Title (e.g. Sofa Cleaning)"
                            value={newAddon.title}
                            onChange={(e) => setNewAddon({ ...newAddon, title: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm"
                        />
                        <input
                            placeholder="Short Description"
                            value={newAddon.description}
                            onChange={(e) => setNewAddon({ ...newAddon, description: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm"
                        />
                        <input
                            required
                            type="number"
                            placeholder="Price (₹)"
                            value={newAddon.price}
                            onChange={(e) => setNewAddon({ ...newAddon, price: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm"
                        />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                e.target.files?.[0] &&
                                handleImageUpload(e.target.files[0], (url) =>
                                    setNewAddon({ ...newAddon, image_url: url })
                                )
                            }
                            className="text-xs"
                        />
                        <button
                            disabled={!newAddon.image_url}
                            className="bg-teal-600 text-white font-bold py-2 px-4 rounded-lg text-sm disabled:opacity-50 cursor-pointer"
                        >
                            + Add Service
                        </button>
                    </form>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {addons.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white p-4 rounded-xl border flex justify-between items-center"
                            >
                                <div>
                                    <h4 className="font-bold">{item.title}</h4>
                                    <p className="text-teal-600 font-bold text-sm">₹{item.price}</p>
                                </div>
                                <button
                                    onClick={async () => {
                                        await axios.delete(
                                            `${API_URL}/api/admin/addon-services/${item.id}`,
                                            authHeaders
                                        );
                                        fetchAllData(token);
                                    }}
                                    className="text-red-500 p-2 cursor-pointer"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* TAB 5: TOP SERVICES */}
            {activeTab === 'top' && (
                <div className="space-y-6">
                    <form
                        onSubmit={async (e) => {
                            e.preventDefault();
                            await axios.post(`${API_URL}/api/admin/top-services`, newTop, authHeaders);
                            setNewTop({ title: '', price: '', rating: '5.0', image_url: '' });
                            fetchAllData(token);
                        }}
                        className="bg-white p-6 rounded-2xl border grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
                    >
                        <input
                            required
                            placeholder="Title (e.g. 2BHK Deep Clean)"
                            value={newTop.title}
                            onChange={(e) => setNewTop({ ...newTop, title: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm"
                        />
                        <input
                            required
                            type="number"
                            placeholder="Price (₹)"
                            value={newTop.price}
                            onChange={(e) => setNewTop({ ...newTop, price: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm"
                        />
                        <input
                            type="number"
                            step="0.1"
                            max="5"
                            placeholder="Rating (e.g. 4.9)"
                            value={newTop.rating}
                            onChange={(e) => setNewTop({ ...newTop, rating: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm"
                        />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                e.target.files?.[0] &&
                                handleImageUpload(e.target.files[0], (url) =>
                                    setNewTop({ ...newTop, image_url: url })
                                )
                            }
                            className="text-xs"
                        />
                        <button
                            disabled={!newTop.image_url}
                            className="bg-teal-600 text-white font-bold py-2 px-4 rounded-lg text-sm disabled:opacity-50 cursor-pointer"
                        >
                            + Add Top Service
                        </button>
                    </form>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {topServices.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white p-4 rounded-xl border flex justify-between items-center"
                            >
                                <div>
                                    <h4 className="font-bold">{item.title}</h4>
                                    <p className="text-sm text-gray-600">
                                        ₹{item.price} • ⭐ {item.rating}
                                    </p>
                                </div>
                                <button
                                    onClick={async () => {
                                        await axios.delete(`${API_URL}/api/admin/top-services/${item.id}`, authHeaders);
                                        fetchAllData(token);
                                    }}
                                    className="text-red-500 p-2 cursor-pointer"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* TAB 6: CUSTOMER REVIEWS */}
            {activeTab === 'reviews' && (
                <div className="space-y-6">
                    <form
                        onSubmit={async (e) => {
                            e.preventDefault();
                            await axios.post(`${API_URL}/api/admin/testimonials`, newReview, authHeaders);
                            setNewReview({ customer_name: '', location: '', rating: 5, review_text: '' });
                            fetchAllData(token);
                        }}
                        className="bg-white p-6 rounded-2xl border grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
                    >
                        <input
                            required
                            placeholder="Customer Name"
                            value={newReview.customer_name}
                            onChange={(e) => setNewReview({ ...newReview, customer_name: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm"
                        />
                        <input
                            placeholder="City / Area"
                            value={newReview.location}
                            onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm"
                        />
                        <input
                            required
                            placeholder="Review Text"
                            value={newReview.review_text}
                            onChange={(e) => setNewReview({ ...newReview, review_text: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm"
                        />
                        <button className="bg-teal-600 text-white font-bold py-2 px-4 rounded-lg text-sm cursor-pointer">
                            + Add Review
                        </button>
                    </form>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {testimonials.map((rev) => (
                            <div
                                key={rev.id}
                                className="bg-white p-4 rounded-xl border flex justify-between items-center"
                            >
                                <div>
                                    <h4 className="font-bold">
                                        {rev.customer_name} ({rev.location})
                                    </h4>
                                    <p className="text-xs text-gray-600 mt-1">{rev.review_text}</p>
                                </div>
                                <button
                                    onClick={async () => {
                                        await axios.delete(
                                            `${API_URL}/api/admin/testimonials/${rev.id}`,
                                            authHeaders
                                        );
                                        fetchAllData(token);
                                    }}
                                    className="text-red-500 p-2 cursor-pointer"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
