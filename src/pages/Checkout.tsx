import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { checkout } from "../services/api";
import { MapPin, Phone, CreditCard, CheckCircle2, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

export const Checkout: React.FC = () => {
  const { cart, total, clearCart } = useCart();
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address || !phone) return;

    setIsProcessing(true);
    try {
      const res = await checkout({
        items: cart,
        total: Math.round(total * 1.05),
        address,
        phone,
        paymentMethod,
      });
      if (res.success) {
        setOrderSuccess(res.orderId);
        clearCart();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center text-center gap-6 px-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="p-8 bg-green-100 rounded-full text-green-600"
        >
          <CheckCircle2 size={64} />
        </motion.div>
        <h2 className="text-4xl font-black">Order Placed! 🎉</h2>
        <p className="text-gray-500 max-w-xs">
          Your order <strong>#{orderSuccess}</strong> has been received and is being prepared.
        </p>
        <div className="flex flex-col gap-4 w-full max-w-xs">
          <a
            href="/track"
            className="bg-[#DA291C] hover:bg-[#B22222] text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg transition-all"
          >
            Track Order
          </a>
          <a
            href="/"
            className="text-[#DA291C] font-bold hover:underline"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-20 py-12 flex flex-col lg:flex-row gap-12">
      <div className="flex-grow flex flex-col gap-8">
        <div className="flex items-center gap-4 mb-4">
          <a href="/cart" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </a>
          <h1 className="text-4xl font-black">Checkout 💳</h1>
        </div>

        <form onSubmit={handleCheckout} className="flex flex-col gap-8">
          {/* Delivery Address */}
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-red-100 text-[#DA291C] rounded-lg">
                <MapPin size={24} />
              </div>
              <h2 className="text-2xl font-bold">Delivery Address</h2>
            </div>
            <textarea
              required
              placeholder="Enter your full address (House No, Street, Area, Landmark)"
              className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#DA291C] focus:bg-white transition-all h-32 outline-none"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </section>

          {/* Contact Info */}
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-red-100 text-[#DA291C] rounded-lg">
                <Phone size={24} />
              </div>
              <h2 className="text-2xl font-bold">Contact Number</h2>
            </div>
            <input
              required
              type="tel"
              placeholder="Enter your 10-digit mobile number"
              className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#DA291C] focus:bg-white transition-all outline-none"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </section>

          {/* Payment Method */}
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-red-100 text-[#DA291C] rounded-lg">
                <CreditCard size={24} />
              </div>
              <h2 className="text-2xl font-bold">Payment Method</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {["UPI", "Cards", "COD"].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`p-4 rounded-2xl border-2 font-bold transition-all flex items-center justify-center gap-2 ${
                    paymentMethod === method
                      ? "border-[#DA291C] bg-red-50 text-[#DA291C]"
                      : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  {method === "UPI" && <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" alt="UPI" className="h-4" />}
                  {method}
                </button>
              ))}
            </div>
          </section>

          <button
            type="submit"
            disabled={isProcessing}
            className={`w-full bg-[#DA291C] hover:bg-[#B22222] text-white font-bold py-5 px-8 rounded-full text-xl shadow-xl transition-all flex items-center justify-center gap-3 ${
              isProcessing ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isProcessing ? "Processing..." : `Pay ₹${Math.round(total * 1.05)} & Place Order`}
          </button>
        </form>
      </div>

      <div className="lg:w-96">
        <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 sticky top-24">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>
          <div className="flex flex-col gap-4">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-600">
                  {item.quantity}x {item.name}
                </span>
                <span className="font-bold">₹{item.price * item.quantity}</span>
              </div>
            ))}
            <div className="h-px bg-gray-200 my-2" />
            <div className="flex justify-between font-black text-lg">
              <span>Total Amount</span>
              <span>₹{Math.round(total * 1.05)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
