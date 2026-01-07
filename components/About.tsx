import React from 'react';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 leading-tight">
              A Unified Operating Layer for Institutional Real Estate
            </h2>
            
            <div className="space-y-6 text-slate-600 leading-relaxed">
              <p>
                TruGenie is an AI-enabled asset lifecycle management platform designed for real estate capital providers and developers. It replaces fragmented spreadsheets and legacy systems with a single source of truth across construction, cash flows, sales, operations, compliance, and ESG.
              </p>
              <p>
                Enabling data-driven decision-making and proactive risk management, TruGenie delivers scalable portfolio oversight across geographies and asset classes, helping stakeholders manage more assets with greater control and transparency.
              </p>
            </div>
          </motion.div>

          {/* Video Thumbnail */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 w-full"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer aspect-video">
              <img 
                src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2070&auto=format&fit=crop" 
                alt="Smart City Technology" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300"></div>
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform duration-300">
                  <Play className="text-white ml-1 fill-white" size={24} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;