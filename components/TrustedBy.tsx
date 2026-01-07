import React from 'react';

const logos = [
  "Brookfield", "UPES", "Merusri", "HCLTech", "Clearpack", 
  "SBICAP", "ICICI Venture", "Transcon", "UPES", "Merusri", "HCLTech", "Clearpack"
];

const TrustedBy: React.FC = () => {
  return (
    <section className="py-12 bg-slate-50 border-y border-slate-100">
      <div className="container mx-auto px-6 text-center mb-8">
        <p className="text-slate-500 font-medium text-sm uppercase tracking-widest">TruGenie is trusted by</p>
      </div>
      
      <div className="relative overflow-hidden w-full">
        {/* Gradients to fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-10"></div>
        
        <div className="flex gap-16 animate-infinite-scroll whitespace-nowrap px-12 py-4">
          {/* Duplicated list for seamless infinite scroll loop */}
          {[...logos, ...logos].map((logo, index) => (
            <div key={index} className="flex items-center justify-center grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
              {/* Using stylized text as placeholder for logos to avoid broken images */}
              <span className={`text-2xl font-bold font-serif ${index % 3 === 0 ? 'font-sans' : index % 2 === 0 ? 'font-mono' : ''} text-slate-800`}>
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default TrustedBy;