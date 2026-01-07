import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (item: string) => {
    if (item === 'Product & Services') {
      const element = document.getElementById('product-stack');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsMobileMenuOpen(false);
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {/* Logo Icon */}
          <div className="w-10 h-10 relative">
             <svg viewBox="0 0 100 80" className="w-full h-full drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
               {/* Abstract wireframe X shape */}
               <path d="M10 10 C 40 80, 60 80, 90 10" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
               <path d="M10 70 C 40 0, 60 0, 90 70" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
               
               {/* Internal grid lines for wireframe effect */}
               <path d="M25 25 L 25 55" stroke="#0F172A" strokeWidth="1" className="opacity-40" />
               <path d="M75 25 L 75 55" stroke="#0F172A" strokeWidth="1" className="opacity-40" />
               <path d="M18 18 L 82 62" stroke="#0F172A" strokeWidth="0.5" className="opacity-30" />
               <path d="M18 62 L 82 18" stroke="#0F172A" strokeWidth="0.5" className="opacity-30" />
             </svg>
          </div>
          {/* Logo Text */}
          <span className={`text-3xl font-serif font-bold tracking-tight flex items-center`}>
            <span className={isScrolled || isMobileMenuOpen ? 'text-slate-900' : 'text-white'}>Tru</span>
            <span className="text-orange-500">Genie</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {['About Us', 'Resources', 'Product & Services', 'Careers'].map((item) => (
            <div 
              key={item} 
              className="group relative flex items-center gap-1 cursor-pointer"
              onClick={() => handleNavClick(item)}
            >
              <span className={`text-sm font-medium ${isScrolled ? 'text-slate-600 hover:text-slate-900' : 'text-slate-200 hover:text-white'} transition-colors`}>
                {item}
              </span>
              {(item === 'Resources' || item === 'Product & Services') && (
                <ChevronDown size={14} className={`${isScrolled ? 'text-slate-600' : 'text-slate-300'}`} />
              )}
            </div>
          ))}
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all transform hover:scale-105 shadow-lg shadow-orange-500/30">
            Contact Us
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-slate-500"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} className="text-slate-900" /> : <Menu size={28} className={isScrolled ? "text-slate-900" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {['About Us', 'Resources', 'Product & Services', 'Careers'].map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                  className="text-slate-700 font-medium py-2 border-b border-slate-50 hover:text-orange-500 transition-colors"
                >
                  {item}
                </a>
              ))}
              <button className="bg-orange-500 text-white w-full py-3 rounded-lg font-medium mt-2">
                Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;