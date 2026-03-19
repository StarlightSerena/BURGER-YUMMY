import React from "react";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div>
          <h3 className="font-bold text-xl mb-4">McDonald's India</h3>
          <p className="text-gray-400 text-sm">
            Serving smiles across India with the world's favorite burgers and fries.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="/menu" className="hover:text-white transition-colors">Menu</a></li>
            <li><a href="/offers" className="hover:text-white transition-colors">Offers</a></li>
            <li><a href="/stores" className="hover:text-white transition-colors">Store Locator</a></li>
            <li><a href="/contact" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Support</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="/faq" className="hover:text-white transition-colors">FAQs</a></li>
            <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="/terms" className="hover:text-white transition-colors">Terms & Conditions</a></li>
            <li><a href="/feedback" className="hover:text-white transition-colors">Feedback</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Connect With Us</h4>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-[#DA291C] transition-colors"><Facebook size={20} /></a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-[#DA291C] transition-colors"><Twitter size={20} /></a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-[#DA291C] transition-colors"><Instagram size={20} /></a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-[#DA291C] transition-colors"><Youtube size={20} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-xs">
        <p>© 2026 McDonald's India. All Rights Reserved.</p>
      </div>
    </footer>
  );
};
