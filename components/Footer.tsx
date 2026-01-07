import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 text-sm">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
             <div className="flex items-center gap-3 cursor-pointer">
              {/* Logo Icon */}
              <div className="w-8 h-8 relative">
                <svg viewBox="0 0 100 80" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 10 C 40 80, 60 80, 90 10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M10 70 C 40 0, 60 0, 90 70" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
                  
                  <path d="M25 25 L 25 55" stroke="#fff" strokeWidth="1" className="opacity-40" />
                  <path d="M75 25 L 75 55" stroke="#fff" strokeWidth="1" className="opacity-40" />
                  <path d="M18 18 L 82 62" stroke="#fff" strokeWidth="0.5" className="opacity-30" />
                  <path d="M18 62 L 82 18" stroke="#fff" strokeWidth="0.5" className="opacity-30" />
                </svg>
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight flex items-center">
                <span className="text-white">Tru</span>
                <span className="text-orange-500">Genie</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Real Estate Asset Management Services
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook size={18} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={18} /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram size={18} /></a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Solutions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Industries</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
           <div>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
            </ul>
          </div>

          {/* Address Column */}
          <div className="flex gap-3">
             <MapPin className="flex-shrink-0 text-blue-500 mt-1" size={20} />
             <p className="text-slate-400 leading-relaxed max-w-xs">
               321, SOLITAIRE CORPORATE PARK, ANDHERI GHATKOPAR LINK ROAD, CHAKALA, Chakala MIDC, Mumbai, Mumbai Suburban, Maharashtra, 400093
             </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2025 Ion Exchange. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;