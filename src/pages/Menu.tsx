import React, { useEffect, useState } from "react";
import { fetchMenu } from "../services/api";
import { MenuItem } from "../types";
import { FoodCard } from "../components/FoodCard";
import { CATEGORIES } from "../constants";
import { Search, Filter, Leaf } from "lucide-react";
import { motion } from "motion/react";

export const Menu: React.FC = () => {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [filteredMenu, setFilteredMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isVegOnly, setIsVegOnly] = useState(false);

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const data = await fetchMenu();
        setMenu(data);
        setFilteredMenu(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadMenu();
  }, []);

  useEffect(() => {
    let filtered = menu;
    if (activeCategory !== "All") {
      filtered = filtered.filter((item) => item.category === activeCategory);
    }
    if (searchQuery) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (isVegOnly) {
      filtered = filtered.filter((item) => item.veg);
    }
    setFilteredMenu(filtered);
  }, [activeCategory, searchQuery, isVegOnly, menu]);

  if (loading) return <div className="h-screen flex items-center justify-center text-2xl font-bold text-[#DA291C]">Loading...</div>;

  return (
    <div className="px-4 md:px-20 py-12 flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <h1 className="text-4xl font-black">Our Menu 🍔</h1>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search for burgers, fries, etc."
            className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-[#DA291C] transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Filters & Categories */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-gray-100 pb-6">
        <div className="flex gap-2 overflow-x-auto no-scrollbar w-full md:w-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "bg-[#DA291C] text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsVegOnly(!isVegOnly)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all ${
              isVegOnly
                ? "bg-green-100 text-green-700 border-2 border-green-600 shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200 border-2 border-transparent"
            }`}
          >
            <Leaf size={16} />
            Veg Only
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-full font-bold text-sm hover:bg-gray-200 transition-all">
            <Filter size={16} />
            More Filters
          </button>
        </div>
      </div>

      {/* Menu Grid */}
      {filteredMenu.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredMenu.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <FoodCard item={item} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="h-64 flex flex-col items-center justify-center text-center gap-4">
          <div className="text-4xl">🔍</div>
          <h3 className="text-xl font-bold">No items found</h3>
          <p className="text-gray-500">Try adjusting your filters or search query.</p>
        </div>
      )}
    </div>
  );
};
