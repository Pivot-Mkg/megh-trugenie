import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
          Ready for Transformation?
        </h2>
        <p className="text-slate-600 max-w-3xl mx-auto mb-12 text-lg leading-relaxed">
          A cloud-based platform that brings asset owners, developers, and capital providers onto a single operating layer to oversee and oversight and maximizing long-term.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <button className="group relative px-8 py-3 rounded-full bg-transparent border border-slate-300 text-slate-700 font-medium hover:border-orange-500 hover:text-orange-600 transition-colors flex items-center gap-2">
            Get in Touch
            <ArrowRight size={18} className="text-orange-500 transform group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="group relative px-8 py-3 rounded-full bg-transparent border border-slate-300 text-slate-700 font-medium hover:border-orange-500 hover:text-orange-600 transition-colors flex items-center gap-2">
            Get in Touch
            <ArrowRight size={18} className="text-orange-500 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;