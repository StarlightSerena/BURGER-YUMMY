import React from "react";
import { useCart } from "../context/CartContext";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, total, itemCount } = useCart();

  if (itemCount === 0) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center text-center gap-6 px-4">
        <div className="p-8 bg-gray-100 rounded-full text-gray-400">
          <ShoppingBag size={64} />
        </div>
        <h2 className="text-3xl font-black">Your cart is empty!</h2>
        <p className="text-gray-500 max-w-xs">Looks like you haven't added anything to your cart yet.</p>
        <a
          href="/menu"
          className="bg-[#DA291C] hover:bg-[#B22222] text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg transition-all"
        >
          Explore Menu
        </a>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-20 py-12 flex flex-col lg:flex-row gap-12">
      <div className="flex-grow flex flex-col gap-6">
        <h1 className="text-4xl font-black mb-4">Your Cart ({itemCount}) 🛒</h1>
        {cart.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 object-cover rounded-xl"
              referrerPolicy="no-referrer"
            />
            <div className="flex-grow">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-lg">{item.name}</h3>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-gray-400 hover:text-[#DA291C] transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
              <p className="text-gray-500 text-sm mb-4 line-clamp-1">{item.description}</p>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3 bg-gray-100 rounded-full px-3 py-1">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="font-bold w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <span className="font-bold text-lg">₹{item.price * item.quantity}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="lg:w-96 flex flex-col gap-6">
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 sticky top-24">
          <h2 className="text-2xl font-black mb-6">Order Summary</h2>
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery Fee</span>
              <span className="text-green-600 font-bold">FREE</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Taxes & Charges</span>
              <span>₹{Math.round(total * 0.05)}</span>
            </div>
            <div className="h-px bg-gray-100 my-2" />
            <div className="flex justify-between text-xl font-black">
              <span>Total</span>
              <span>₹{Math.round(total * 1.05)}</span>
            </div>
          </div>
          <a
            href="/checkout"
            className="w-full bg-[#DA291C] hover:bg-[#B22222] text-white font-bold py-4 px-6 rounded-full text-lg shadow-lg transition-all flex items-center justify-center gap-2"
          >
            Checkout <ArrowRight size={20} />
          </a>
          <p className="text-center text-xs text-gray-400 mt-6">
            By clicking checkout, you agree to our Terms & Conditions.
          </p>
        </div>
      </div>
    </div>
  );
};
