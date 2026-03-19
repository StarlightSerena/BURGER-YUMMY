import React from "react";
import { Plus, Leaf } from "lucide-react";
import { MenuItem } from "../types";
import { useCart } from "../context/CartContext";
import { motion } from "motion/react";

export const FoodCard: React.FC<{ item: MenuItem }> = ({ item }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 right-3">
          <div className={`p-1 rounded-sm border ${item.veg ? "border-green-600" : "border-red-600"} bg-white`}>
            <div className={`w-2 h-2 rounded-full ${item.veg ? "bg-green-600" : "bg-red-600"}`} />
          </div>
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
          <span className="font-bold text-[#DA291C]">₹{item.price}</span>
        </div>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{item.description}</p>
        <button
          onClick={() => addToCart(item)}
          className="w-full bg-[#FFC72C] hover:bg-[#FFD700] text-black font-bold py-2 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          <Plus size={20} />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};
