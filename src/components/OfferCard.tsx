import React from "react";
import { Offer } from "../types";
import { motion } from "motion/react";

export const OfferCard: React.FC<{ offer: Offer }> = ({ offer }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="relative rounded-2xl overflow-hidden shadow-lg h-64 min-w-[300px] md:min-w-[400px]"
    >
      <img
        src={offer.image}
        alt={offer.title}
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6 text-white">
        <h3 className="font-bold text-2xl mb-1">{offer.title}</h3>
        <p className="text-sm text-gray-200 mb-4">{offer.description}</p>
        <div className="flex items-center gap-3">
          <span className="bg-[#FFC72C] text-black font-bold px-3 py-1 rounded-lg text-sm">
            CODE: {offer.code}
          </span>
          <button className="text-white font-bold text-sm underline underline-offset-4">
            Order Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};
