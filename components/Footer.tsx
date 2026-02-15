
import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { View } from '../App';

interface FooterProps {
  setView: (view: View) => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-20 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & Contact */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 text-white cursor-pointer" onClick={() => setView('home')}>
              <img 
                src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771171256/Logo-removebg-preview_2_nrq5sv.png" 
                alt="SRET Logo" 
                className="h-12 w-auto object-contain brightness-0 invert opacity-90"
              />
              <div>
                <h3 className="text-xl font-bold tracking-tight">SRET</h3>
                <p className="text-[10px] uppercase tracking-widest opacity-50">Industrial Solutions</p>
              </div>
            </div>
            
            <div className="space-y-4 text-sm">
              <div className="flex items-start space-x-3">
                <Mail size={16} className="text-blue-500 mt-1 flex-shrink-0" />
                <span className="hover:text-white transition-colors cursor-pointer">customer@sret-equipment.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <Phone size={16} className="text-blue-500 mt-1 flex-shrink-0" />
                <span className="hover:text-white transition-colors cursor-pointer">8618704084761</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-blue-500 mt-1 flex-shrink-0" />
                <span>B34# Jinlian Dreamworks Park No. 189-34 Jinzi Street, Hunnan District, Shenyang, Liaoning Province, China</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 pb-2 border-b border-gray-800">Products</h4>
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-bold text-blue-500 uppercase cursor-pointer hover:underline" onClick={() => setView('products')}>Tube Mill Line</p>
                <ul className="space-y-2 text-sm">
                  <li><button onClick={() => setView('products')} className="hover:text-white transition-colors">Entry Section</button></li>
                  <li><button onClick={() => setView('products')} className="hover:text-white transition-colors">Forming Section</button></li>
                  <li><button onClick={() => setView('products')} className="hover:text-white transition-colors">Welding Section</button></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 pb-2 border-b border-gray-800">Quick Links</h4>
            <ul className="space-y-4 text-sm flex flex-col items-start">
              <li><button onClick={() => setView('home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => setView('about')} className="hover:text-white transition-colors">About Us</button></li>
              <li><button onClick={() => setView('products')} className="hover:text-white transition-colors">Products</button></li>
              <li><button onClick={() => setView('services')} className="hover:text-white transition-colors">Services</button></li>
              <li><button onClick={() => setView('contact')} className="hover:text-white transition-colors">Contact Us</button></li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 pb-2 border-b border-gray-800">Newsletter</h4>
            <p className="text-sm mb-4 leading-relaxed">Subscribe to get the latest updates on our industrial solutions.</p>
            <div className="flex">
              <input type="email" placeholder="Email" className="bg-gray-800 border-none px-4 py-2 rounded-l text-sm w-full outline-none text-white" />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-r hover:bg-blue-700 transition-colors">GO</button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-gray-500">
          <p>Copyright © 2024 SRET Co., Ltd. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <Facebook size={16} className="hover:text-white cursor-pointer transition-colors" />
            <Twitter size={16} className="hover:text-white cursor-pointer transition-colors" />
            <Instagram size={16} className="hover:text-white cursor-pointer transition-colors" />
            <Youtube size={16} className="hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
