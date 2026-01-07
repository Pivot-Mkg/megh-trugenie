import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import TrustedBy from './components/TrustedBy';
import Features from './components/Features';
import ProductStack from './components/ProductStack';
import CTA from './components/CTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-800 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <TrustedBy />
      <Features />
      <ProductStack />
      <CTA />
      <Footer />
    </div>
  );
};

export default App;