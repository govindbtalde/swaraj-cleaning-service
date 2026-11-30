'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Star, Plus, Building2, Home as HomeIcon, Sliders } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface Banner {
  id: number | string;
  title: string;
  subtitle: string;
  image_url: string;
  button_text?: string;
}

interface Category {
  id: number;
  title: string;
  description: string;
  starting_price: number;
  image_url?: string;
}

interface AddonService {
  id: number;
  title: string;
  description: string;
  price: number;
  image_url: string;
}

interface TopService {
  id: number;
  title: string;
  price: number;
  rating: number;
  image_url: string;
}

interface Testimonial {
  id: number | string;
  customer_name: string;
  location?: string;
  rating: number;
  review_text: string;
}

export default function HomePage() {
  const [data, setData] = useState<{
    banners: Banner[];
    categories: Category[];
    addonServices: AddonService[];
    topServices: TopService[];
    testimonials: Testimonial[];
  }>({
    banners: [],
    categories: [],
    addonServices: [],
    topServices: [],
    testimonials: [],
  });
  const [loading, setLoading] = useState(true);
  const { addToCart, setIsBookModalOpen } = useCart();

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

  useEffect(() => {
    axios
      .get(`${API_URL}/api/home`)
      .then((res) => setData(res.data))
      .catch((err) => console.error('Error loading homepage:', err))
      .finally(() => setLoading(false));
  }, [API_URL]);

  const getImg = (url?: string, fallback = '') => {
    if (!url) return fallback;
    return url.startsWith('http') ? url : `${API_URL}${url}`;
  };

  const categoryIcons = [HomeIcon, Building2, Sliders];

  if (loading) {
    return (
      <div className="h-[70vh] flex items-center justify-center text-teal-600 font-bold text-lg">
        Loading Swaraj Cleaning Service...
      </div>
    );
  }

  return (
    <div className="space-y-16">
      {/* 1. HERO BANNER SLIDER */}
      <section className="w-full">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 4000 }}
          pagination={{ clickable: true }}
          navigation
          loop={data.banners.length > 1}
          className="w-full h-[340px] sm:h-[460px] bg-teal-900"
        >
          {(data.banners.length > 0
            ? data.banners
            : [
              {
                id: 'default-1',
                title: 'Sparkling Clean Homes & Offices',
                subtitle:
                  'Trusted, affordable & eco-friendly deep cleaning by Swaraj Cleaning Service.',
                image_url:
                  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80',
                button_text: 'Book Now',
              },
            ]
          ).map((banner) => (
            <SwiperSlide key={banner.id}>
              <div className="relative w-full h-full">
                <img
                  src={getImg(
                    banner.image_url,
                    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80'
                  )}
                  alt={banner.title}
                  className="w-full h-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent flex items-center">
                  <div className="max-w-7xl mx-auto px-6 sm:px-10 w-full">
                    <div className="max-w-xl text-white space-y-4">
                      <span className="inline-block bg-teal-500/90 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                        Swaraj Cleaning Service
                      </span>
                      <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
                        {banner.title}
                      </h1>
                      <p className="text-xs sm:text-base md:text-lg text-slate-100 mt-2 sm:mt-4 max-w-xl">{banner.subtitle}</p>
                      <button
                        onClick={() => setIsBookModalOpen(true)}
                        className="bg-teal-500 hover:bg-teal-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg transition cursor-pointer"
                      >
                        {banner.button_text || 'Book Now'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* 2. THREE MAIN SERVICE CARDS (Full House, Office, Customised Cleaning) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900">
            Our Core Cleaning Packages
          </h2>

          <p className="text-gray-500 mt-1">Choose a complete cleaning package tailored for you</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.categories.map((cat, idx) => {
            const IconComponent = categoryIcons[idx % categoryIcons.length];
            return (
              <div
                key={cat.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-100 flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 bg-teal-50 relative overflow-hidden">
                    {cat.image_url ? (
                      <img
                        src={getImg(cat.image_url)}
                        alt={cat.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-teal-500 to-emerald-600 text-white">
                        <IconComponent className="w-16 h-16 opacity-90" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900">{cat.title}</h3>
                    <p className="text-gray-600 text-sm mt-2">{cat.description}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-gray-50">
                  <div>
                    <span className="text-xs text-gray-400 block">Starts at</span>
                    <span className="text-xl font-extrabold text-teal-600">
                      ₹{cat.starting_price}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      addToCart({
                        key: `cat-${cat.id}`,
                        title: cat.title,
                        price: cat.starting_price,
                      })
                    }
                    className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. PICK ONLY WHAT YOU NEED SLIDER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Pick Only What You Need
          </h2>
          <p className="text-gray-500 mt-1">
            Add single room or appliance deep-cleaning services to your cart
          </p>
        </div>

        {data.addonServices.length === 0 ? (
          <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-8 text-center text-gray-500">
            No items added yet. Log in to <span className="font-semibold">/admin</span> to add
            services here!
          </div>
        ) : (
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1.2}
            navigation
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.5 },
            }}
          >
            {data.addonServices.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-gray-100 overflow-hidden flex flex-col h-full">
                  <img
                    src={getImg(
                      item.image_url,
                      'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80'
                    )}
                    alt={item.title}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">{item.title}</h3>
                      <p className="text-gray-500 text-sm mt-1 line-clamp-2">{item.description}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t flex items-center justify-between">
                      <span className="text-lg font-extrabold text-teal-600">₹{item.price}</span>
                      <button
                        onClick={() =>
                          addToCart({
                            key: `addon-${item.id}`,
                            title: item.title,
                            price: item.price,
                          })
                        }
                        className="bg-teal-50 hover:bg-teal-600 text-teal-700 hover:text-white font-semibold px-3.5 py-1.5 rounded-lg text-sm transition cursor-pointer"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </section>

      {/* 4. TOP SERVICES SLIDER */}
      <section className="bg-teal-50/70 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Top Services</h2>
            <p className="text-gray-500 mt-1">Most booked and highest-rated cleaning services</p>
          </div>

          {data.topServices.length === 0 ? (
            <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-8 text-center text-gray-500">
              No top services added yet. Add them from <span className="font-semibold">/admin</span>!
            </div>
          ) : (
            <Swiper
              modules={[Navigation]}
              spaceBetween={20}
              slidesPerView={1.2}
              navigation
              breakpoints={{
                640: { slidesPerView: 2.2 },
                1024: { slidesPerView: 4 },
              }}
            >
              {data.topServices.map((service) => (
                <SwiperSlide key={service.id}>
                  <div className="bg-white rounded-2xl shadow-sm hover:shadow-md overflow-hidden border border-gray-100">
                    <div className="relative">
                      <img
                        src={getImg(
                          service.image_url,
                          'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
                        )}
                        alt={service.title}
                        className="w-full h-44 object-cover"
                      />
                      <span className="absolute top-3 right-3 bg-white/95 px-2.5 py-1 rounded-full text-xs font-bold text-gray-800 flex items-center gap-1 shadow">
                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        {service.rating}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 truncate">{service.title}</h3>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-lg font-extrabold text-teal-600">
                          ₹{service.price}
                        </span>
                        <button
                          onClick={() =>
                            addToCart({
                              key: `top-${service.id}`,
                              title: service.title,
                              price: service.price,
                            })
                          }
                          className="bg-teal-600 hover:bg-teal-700 text-white px-3.5 py-1.5 rounded-lg text-sm font-semibold transition cursor-pointer"
                        >
                          Book
                        </button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      </section>

      {/* 5. CUSTOMER FEEDBACK SLIDER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            What Our Customers Say
          </h2>
          <p className="text-gray-500 mt-1">Real reviews from happy homes & offices</p>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4500 }}
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {(data.testimonials.length > 0
            ? data.testimonials
            : [
              {
                id: 't1',
                customer_name: 'Rahul Deshmukh',
                location: 'Pimpri-Chinchwad',
                rating: 5,
                review_text:
                  'Swaraj Cleaning Service did an amazing deep cleaning of our 2BHK flat. Very punctual and polite staff!',
              },
              {
                id: 't2',
                customer_name: 'Sneha Kulkarni',
                location: 'Wakad',
                rating: 5,
                review_text:
                  'Booked kitchen and sofa cleaning. Everything looks brand new and fresh. Highly recommended!',
              },
              {
                id: 't3',
                customer_name: 'Amit Joshi',
                location: 'Pune',
                rating: 5,
                review_text:
                  'Great pricing and professional equipment. Best cleaning service experience so far.',
              },
            ]
          ).map((review) => (
            <SwiperSlide key={review.id}>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: review.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm italic">&ldquo;{review.review_text}&rdquo;</p>
                </div>
                <div className="mt-4 pt-3 border-t">
                  <p className="font-bold text-gray-900 text-sm">{review.customer_name}</p>
                  {review.location && <p className="text-xs text-gray-400">{review.location}</p>}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </div>
  );
}
