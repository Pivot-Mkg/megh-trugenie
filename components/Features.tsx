import React from 'react';
import { Zap, Shield, BarChart3, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <Zap className="text-orange-500" size={28} />,
    bg: "bg-orange-50",
    title: "Comprehensive Project Management",
    desc: "End-to-end solutions covering design, procurement, construction, and quality control."
  },
  {
    icon: <Shield className="text-orange-500" size={28} />,
    bg: "bg-orange-50",
    title: "Safety and Compliance",
    desc: "Integrated regulatory compliance and risk mitigation across all project phases."
  },
  {
    icon: <BarChart3 className="text-orange-500" size={28} />,
    bg: "bg-orange-50",
    title: "Cost and Schedule Control",
    desc: "Advanced mechanisms to prevent cost overruns and schedule delays during execution."
  },
  {
    icon: <Clock className="text-orange-500" size={28} />,
    bg: "bg-orange-50",
    title: "Structured Project Close-Out",
    desc: "Ensuring smooth and effective project completion with full documentation management."
  }
];

const Features: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Why TruGenie</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -12 }}
              className="bg-white rounded-xl p-8 border border-slate-100 shadow-lg hover:shadow-2xl hover:border-orange-200 transition-all duration-300 flex flex-col items-start h-full cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-lg ${feature.bg} flex items-center justify-center mb-6`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 leading-tight">
                {feature.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;