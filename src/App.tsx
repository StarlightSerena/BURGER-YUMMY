import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Menu } from "./pages/Menu";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { CartProvider } from "./context/CartContext";
import { motion, AnimatePresence } from "motion/react";
import { X, Home as HomeIcon, Utensils, Tag, MapPin, Search } from "lucide-react";

const Sidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[60]"
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 h-full w-80 bg-white z-[70] shadow-2xl p-6 flex flex-col gap-8"
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#DA291C] rounded-full flex items-center justify-center text-[#FFC72C] font-bold text-2xl">
                  M
                </div>
                <span className="font-bold text-xl">McDonald's</span>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <Link
                to="/"
                onClick={onClose}
                className={`flex items-center gap-4 p-4 rounded-xl font-bold transition-all ${
                  location.pathname === "/" ? "bg-red-50 text-[#DA291C]" : "hover:bg-gray-50"
                }`}
              >
                <HomeIcon size={24} /> Home
              </Link>
              <Link
                to="/menu"
                onClick={onClose}
                className={`flex items-center gap-4 p-4 rounded-xl font-bold transition-all ${
                  location.pathname === "/menu" ? "bg-red-50 text-[#DA291C]" : "hover:bg-gray-50"
                }`}
              >
                <Utensils size={24} /> Menu
              </Link>
              <Link
                to="/offers"
                onClick={onClose}
                className={`flex items-center gap-4 p-4 rounded-xl font-bold transition-all ${
                  location.pathname === "/offers" ? "bg-red-50 text-[#DA291C]" : "hover:bg-gray-50"
                }`}
              >
                <Tag size={24} /> Offers
              </Link>
              <Link
                to="/stores"
                onClick={onClose}
                className={`flex items-center gap-4 p-4 rounded-xl font-bold transition-all ${
                  location.pathname === "/stores" ? "bg-red-50 text-[#DA291C]" : "hover:bg-gray-50"
                }`}
              >
                <MapPin size={24} /> Stores
              </Link>
            </div>

            <div className="mt-auto p-6 bg-gray-50 rounded-3xl text-center flex flex-col gap-4">
              <p className="text-sm font-medium">Download the app for exclusive deals!</p>
              <button className="bg-[#DA291C] text-white font-bold py-3 rounded-full shadow-lg">
                Get the App
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

import { AIChatbot } from "./components/AIChatbot";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { LoginModal } from "./components/LoginModal";

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-[#FFC72C] selection:text-black">
            <Navbar onMenuToggle={() => setIsSidebarOpen(true)} onLoginClick={() => setIsLoginOpen(true)} />
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
            
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>

            <Footer />
            <AIChatbot />

          {/* Sticky Order Button for Mobile */}
          <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full px-6">
            <Link
              to="/menu"
              className="w-full bg-[#DA291C] text-white font-bold py-4 rounded-full shadow-2xl flex items-center justify-center gap-2 text-lg"
            >
              <Search size={20} /> Order Now
            </Link>
          </div>
        </div>
      </Router>
    </CartProvider>
    </AuthProvider>
  );
}

