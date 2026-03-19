import React from "react";
import { ShoppingCart, MapPin, Search, User, Menu as MenuIcon, LogOut } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export const Navbar: React.FC<{ onMenuToggle: () => void; onLoginClick: () => void }> = ({ onMenuToggle, onLoginClick }) => {
  const { itemCount } = useCart();
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button onClick={onMenuToggle} className="p-1 hover:bg-gray-100 rounded-full md:hidden">
          <MenuIcon size={24} />
        </button>
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#DA291C] rounded-full flex items-center justify-center text-[#FFC72C] font-bold text-2xl">
            M
          </div>
          <span className="font-bold text-xl hidden sm:block">McDonald's</span>
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-8 font-medium">
        <Link to="/" className="hover:text-[#DA291C] transition-colors">Home</Link>
        <Link to="/menu" className="hover:text-[#DA291C] transition-colors">Menu</Link>
        <Link to="/offers" className="hover:text-[#DA291C] transition-colors">Offers</Link>
        <Link to="/stores" className="hover:text-[#DA291C] transition-colors">Stores</Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-1 text-sm text-gray-600">
          <MapPin size={16} className="text-[#DA291C]" />
          <span>Select Location</span>
        </div>
        <Link to="/cart" className="p-2 hover:bg-gray-100 rounded-full relative">
          <ShoppingCart size={24} />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#DA291C] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
              {itemCount}
            </span>
          )}
        </Link>
        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs font-bold leading-none">{user?.name}</span>
              <button onClick={logout} className="text-[10px] text-gray-400 hover:text-[#DA291C] flex items-center gap-1">
                Logout <LogOut size={10} />
              </button>
            </div>
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 font-bold">
              {user?.name?.[0]}
            </div>
          </div>
        ) : (
          <button 
            onClick={onLoginClick}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <User size={24} />
          </button>
        )}
      </div>
    </nav>
  );
};
