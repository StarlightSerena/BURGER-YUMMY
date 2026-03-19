import React, { useState, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { getFoodRecommendations } from "../services/gemini";
import { fetchMenu } from "../services/api";
import { MenuItem } from "../types";
import { useCart } from "../context/CartContext";

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string; recommendations?: any[] }[]>([
    { role: "ai", text: "Hi! I'm your McDonald's AI assistant. What are you craving today?" },
  ]);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchMenu().then(setMenu).catch(console.error);
  }, []);

  const handleSend = async () => {
    if (!query.trim()) return;

    const userMsg = { role: "user" as const, text: query };
    setMessages((prev) => [...prev, userMsg]);
    setQuery("");
    setLoading(true);

    try {
      const recommendations = await getFoodRecommendations(query, menu);
      const aiMsg = {
        role: "ai" as const,
        text: recommendations.length > 0 
          ? "Based on what you said, here's what I recommend:" 
          : "I couldn't find a perfect match, but how about our popular Maharaja Mac?",
        recommendations: recommendations.map((r: any) => ({
          ...menu.find(m => m.id === r.id),
          reason: r.reason
        })).filter(Boolean)
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "ai", text: "Sorry, I'm having a bit of trouble right now. Can I help with anything else?" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white w-80 md:w-96 h-[500px] rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden mb-4"
          >
            <div className="bg-[#DA291C] p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="text-[#FFC72C]" />
                <span className="font-bold">McD AI Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/10 rounded-full">
                <X size={20} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-4 no-scrollbar">
              {messages.map((msg, i) => (
                <div key={i} className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.role === "user" ? "bg-[#DA291C] text-white rounded-tr-none" : "bg-gray-100 text-black rounded-tl-none"
                  }`}>
                    {msg.text}
                  </div>
                  {msg.recommendations && (
                    <div className="mt-2 flex flex-col gap-2 w-full">
                      {msg.recommendations.map((rec: any) => (
                        <div key={rec.id} className="bg-gray-50 border border-gray-200 p-2 rounded-xl flex gap-2 items-center">
                          <img src={rec.image} alt={rec.name} className="w-12 h-12 object-cover rounded-lg" />
                          <div className="flex-grow">
                            <p className="font-bold text-xs">{rec.name}</p>
                            <p className="text-[10px] text-gray-500 line-clamp-1">{rec.reason}</p>
                          </div>
                          <button 
                            onClick={() => addToCart(rec)}
                            className="p-1 bg-[#FFC72C] rounded-full text-black"
                          >
                            <Send size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {loading && <div className="text-xs text-gray-400 italic">AI is thinking...</div>}
            </div>

            <div className="p-4 border-t border-gray-100 flex gap-2">
              <input
                type="text"
                placeholder="Ask me anything..."
                className="flex-grow bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#DA291C]"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
              />
              <button 
                onClick={handleSend}
                className="p-2 bg-[#DA291C] text-white rounded-full hover:bg-[#B22222] transition-colors"
              >
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#DA291C] text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </motion.button>
    </div>
  );
};
