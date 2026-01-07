import React, { useState, useEffect } from 'react';
import { ArrowRight, Eye, RefreshCcw, Coins, ShieldCheck, PieChart, Users, HardHat, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    id: 1,
    category: "Platform",
    title: "TruGenie",
    description: "AI-enabled asset lifecycle platform delivering unified visibility across construction, cash flows, sales, operations, and compliance with real-time analytics and governance.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop",
    features: [
      { icon: <Eye size={16} />, text: "Real-time portfolio visibility" },
      { icon: <RefreshCcw size={16} />, text: "Predictive delay & overrun analysis" },
      { icon: <Coins size={16} />, text: "Cash-flow cover & stress testing" },
      { icon: <ShieldCheck size={16} />, text: "ESG & compliance tracking" }
    ]
  },
  {
    id: 2,
    category: "Procurement",
    title: "TruProcure",
    description: "Seamlessly connect with vendors, manage inventory, and automate purchase orders to streamline your supply chain and reduce material wastage significantly.",
    image: "https://images.unsplash.com/photo-1581094794329-cd1096a7a2e8?q=80&w=2070&auto=format&fit=crop",
    features: [
      { icon: <Users size={16} />, text: "Vendor portal & performance rating" },
      { icon: <FileText size={16} />, text: "Automated PO & Invoice processing" },
      { icon: <PieChart size={16} />, text: "Cost benchmarking analytics" },
      { icon: <HardHat size={16} />, text: "Material inventory tracking" }
    ]
  },
  {
    id: 3,
    category: "Sales",
    title: "TruSales",
    description: "Empower your sales team with dynamic inventory management, lead scoring AI, and customer portals that drive conversions and improve satisfaction.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop",
    features: [
      { icon: <PieChart size={16} />, text: "Dynamic pricing engine" },
      { icon: <Users size={16} />, text: "Lead scoring & CRM integration" },
      { icon: <FileText size={16} />, text: "Digital documentation vault" },
      { icon: <Eye size={16} />, text: "Customer self-service portal" }
    ]
  }
];

const ProductStack: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-slider logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000); // 5 seconds per slide
    }

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleDotClick = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false); // Stop autoplay if user manually interacts
    // Optionally restart autoplay after some time:
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  return (
    <section id="product-stack" className="py-24 bg-[#0F172A] text-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold"
          >
            TruGenie Product Stack
          </motion.h2>
        </div>

        {/* Slider Container */}
        <div 
          className="relative rounded-3xl overflow-hidden h-[650px] md:h-[600px] shadow-2xl bg-slate-800 group"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          
          {/* Background Images with Transition */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`bg-${slides[currentSlide].id}`}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full"
            >
              <img 
                src={slides[currentSlide].image} 
                alt={slides[currentSlide].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 via-slate-900/40 to-transparent"></div>
              {/* Dark overlay specifically for mobile readability */}
              <div className="absolute inset-0 bg-slate-900/40 md:bg-transparent"></div>
            </motion.div>
          </AnimatePresence>

          {/* Overlay Card */}
          <div className="absolute inset-0 flex items-end justify-center md:items-center md:justify-end p-6 md:p-12 lg:pr-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={`card-${slides[currentSlide].id}`}
                initial={{ opacity: 0, x: 50, y: 0 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: 50, transition: { duration: 0.3 } }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-xl w-full max-w-md relative text-slate-900"
              >
                {/* Pagination Dots inside Card top right */}
                <div className="absolute top-8 right-8 flex gap-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => handleDotClick(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        currentSlide === index ? 'bg-orange-500 w-6' : 'bg-slate-300 hover:bg-slate-400 w-2'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>

                <div className="mb-4">
                  <span className="inline-block bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-full">
                    {slides[currentSlide].category}
                  </span>
                </div>

                <h3 className="text-3xl font-serif font-bold text-[#0F172A] mb-4">
                  {slides[currentSlide].title}
                </h3>
                
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  {slides[currentSlide].description}
                </p>

                <ul className="space-y-3 mb-8">
                  {slides[currentSlide].features.map((feature, idx) => (
                    <motion.li 
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="flex items-center gap-3 text-sm text-slate-700"
                    >
                      <span className="text-orange-500">{feature.icon}</span>
                      <span>{feature.text}</span>
                    </motion.li>
                  ))}
                </ul>

                <button className="group flex items-center gap-2 text-slate-900 font-semibold text-sm bg-slate-100 hover:bg-slate-200 px-6 py-3 rounded-full transition-all">
                  Get in Touch
                  <ArrowRight size={16} className="text-orange-500 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductStack;