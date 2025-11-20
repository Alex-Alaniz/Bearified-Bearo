import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Ticker } from './components/Ticker';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-bearo-gold selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Features />
      </main>
      <Footer />
    </div>
  );
};

export default App;
