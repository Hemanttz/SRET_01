
import React, { useState, useEffect } from 'react';
import { View } from '../App';
import { auth } from '../firebase';
import { signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { LogOut, User as UserIcon, Menu, X } from 'lucide-react';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
  user: any;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView, user }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setView('home');
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const navLinks: { label: string; view: View }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Company', view: 'about' },
    { label: 'Solutions', view: 'products' },
    { label: 'Services', view: 'services' },
    { label: 'Insights', view: 'news' },
  ];

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 px-6 flex justify-center`}>
      <header 
        className={`w-full max-w-7xl transition-all duration-300 rounded-2xl flex items-center justify-between px-6 py-3 border transition-all ${
          isScrolled 
            ? 'glass scale-[0.99] border-white/50' 
            : 'bg-white border-transparent shadow-sm'
        }`}
      >
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setView('home')}>
          <div className="bg-[#00084d] p-1.5 rounded-lg group-hover:rotate-12 transition-transform shadow-lg shadow-blue-900/10">
            <img 
              src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771171256/Logo-removebg-preview_2_nrq5sv.png" 
              alt="SRET Logo" 
              className="h-7 w-auto brightness-0 invert"
            />
          </div>
          <span className="font-extrabold text-xl tracking-tighter text-[#00084d]">SRET<span className="text-emerald-500">.</span></span>
        </div>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => setView(link.view)}
              className={`px-4 py-2 rounded-lg text-[14px] font-bold transition-all ${
                link.view === currentView 
                  ? 'bg-[#00084d] text-white shadow-lg scale-105' 
                  : 'text-[#00084d]/70 hover:text-[#00084d] hover:bg-black/5'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
              <UserIcon size={14} className="text-emerald-600" />
              <span className="text-[12px] font-bold text-emerald-800">{user.email?.split('@')[0]}</span>
              <button onClick={handleLogout} className="ml-1 text-emerald-400 hover:text-red-500 transition-colors">
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setView('login')}
              className="hidden sm:block text-[14px] font-bold text-[#00084d] hover:text-emerald-600 transition-colors px-4"
            >
              Sign In
            </button>
          )}
          
          <button 
            onClick={() => setView('contact')}
            className="bg-[#00084d] text-white px-6 py-2.5 rounded-xl text-[14px] font-bold hover:bg-emerald-600 hover:scale-105 transition-all shadow-xl shadow-blue-900/10 active:scale-95"
          >
            Get a Quote
          </button>

          <button className="lg:hidden p-2 text-[#00084d]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-[60] flex flex-col p-8 lg:hidden animate-in fade-in slide-in-from-top duration-300">
          <div className="flex justify-between items-center mb-12">
            <span className="font-extrabold text-2xl tracking-tighter text-[#00084d]">SRET.</span>
            <button onClick={() => setMobileMenuOpen(false)}><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => { setView(link.view); setMobileMenuOpen(false); }}
                className="text-3xl font-bold text-[#00084d] text-left hover:text-emerald-500"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="mt-auto">
             <button 
              onClick={() => { setView('contact'); setMobileMenuOpen(false); }}
              className="w-full bg-[#00084d] text-white py-6 rounded-2xl text-xl font-bold"
            >
              Start Project
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
