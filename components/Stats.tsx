import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: "$4Bn+", label: "in assets" },
  { value: "~200 M", label: "million sq ft overseeing valued" },
  { value: "~$5Bn", label: "across the USA and India" }
];

const Stats: React.FC = () => {
  return (
    <section className="bg-slate-900 text-white relative z-20 -mt-2 shadow-2xl">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-700/50">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="py-12 md:py-16 px-4 flex flex-col items-center justify-center text-center"
            >
              <h3 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent">
                {stat.value}
              </h3>
              <p className="text-slate-400 font-medium text-sm md:text-base uppercase tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;