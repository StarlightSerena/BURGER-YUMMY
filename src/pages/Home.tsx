import React, { useEffect, useState } from "react";
import { fetchMenu, fetchOffers } from "../services/api";
import { MenuItem, Offer } from "../types";
import { FoodCard } from "../components/FoodCard";
import { OfferCard } from "../components/OfferCard";
import { ChevronRight, ArrowRight, Smartphone, MapPin, Clock } from "lucide-react";
import { motion } from "motion/react";

export const Home: React.FC = () => {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [menuData, offersData] = await Promise.all([fetchMenu(), fetchOffers()]);
        setMenu(menuData);
        setOffers(offersData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center text-2xl font-bold text-[#DA291C]">Loading...</div>;

  const popularItems = menu.filter((item) => item.popular);

  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1920&q=80"
          alt="McDonald's Hero"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex flex-col justify-center px-6 md:px-20 text-white">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-7xl font-black mb-4 leading-tight"
          >
            Craving McDonald's?<br />
            <span className="text-[#FFC72C]">Get it in minutes!</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-2xl mb-8 max-w-xl text-gray-200"
          >
            Hot, fresh, and delivered right to your doorstep. Experience the magic of the Golden Arches.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <button className="bg-[#DA291C] hover:bg-[#B22222] text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg transition-all flex items-center gap-2">
              Order Now <ArrowRight size={20} />
            </button>
            <button className="bg-white hover:bg-gray-100 text-black font-bold py-4 px-10 rounded-full text-lg shadow-lg transition-all">
              View Menu
            </button>
          </motion.div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="px-4 md:px-20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-black">Limited Time Offers 🔥</h2>
          <button className="text-[#DA291C] font-bold flex items-center gap-1 hover:underline">
            View All <ChevronRight size={20} />
          </button>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </section>

      {/* Quick Order Section */}
      <section className="px-4 md:px-20">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-black">Popular Items 🍔</h2>
          <button className="text-[#DA291C] font-bold flex items-center gap-1 hover:underline">
            See Full Menu <ChevronRight size={20} />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Location & Delivery Info */}
      <section className="bg-[#FFC72C] py-12 px-4 md:px-20 mx-4 md:mx-20 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="p-4 bg-white rounded-2xl text-[#DA291C]">
            <MapPin size={32} />
          </div>
          <h3 className="text-xl font-bold">Nearby Stores</h3>
          <p className="text-sm text-black/70">Find the closest McDonald's and get your food faster than ever.</p>
        </div>
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="p-4 bg-white rounded-2xl text-[#DA291C]">
            <Clock size={32} />
          </div>
          <h3 className="text-xl font-bold">Fast Delivery</h3>
          <p className="text-sm text-black/70">Average delivery time is 25-30 minutes. Hot and fresh guaranteed.</p>
        </div>
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="p-4 bg-white rounded-2xl text-[#DA291C]">
            <Smartphone size={32} />
          </div>
          <h3 className="text-xl font-bold">App Exclusive Deals</h3>
          <p className="text-sm text-black/70">Download our app and get ₹50 off on your first order above ₹299.</p>
        </div>
      </section>

      {/* App Promotion */}
      <section className="bg-gray-100 py-16 px-4 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1">
          <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            Order on the go with our <span className="text-[#DA291C]">Mobile App</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-xl">
            Get exclusive rewards, track your order in real-time, and reorder your favorites with just one tap.
          </p>
          <div className="flex gap-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" className="h-12 cursor-pointer" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-12 cursor-pointer" />
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=400&q=80"
            alt="Mobile App"
            className="w-64 md:w-80 rounded-[3rem] shadow-2xl border-8 border-white"
          />
        </div>
      </section>
    </div>
  );
};
