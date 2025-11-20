import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
      <div className="absolute inset-0 backdrop-blur-lg bg-black/50 border-b border-white/5 transition-opacity duration-300" 
           style={{ opacity: isScrolled ? 1 : 0 }}></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative">
             <span className="text-2xl font-display font-bold tracking-tighter text-white">
               <span className="text-bearo-gold italic mr-[1px]">₿</span>earo
             </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Security', 'Support', 'Investing'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
           <button className="hidden md:block px-5 py-2 bg-white text-black rounded-full font-bold text-sm hover:bg-neutral-200 transition-colors">
             Get App
           </button>
           <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
             {isOpen ? <X /> : <Menu />}
           </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-black border-b border-neutral-800 p-6 md:hidden flex flex-col gap-6"
        >
           {['Features', 'Security', 'Support', 'Investing'].map((item) => (
            <a key={item} href="#" className="text-lg font-bold text-white">
              {item}
            </a>
          ))}
          <button className="w-full py-3 bg-bearo-gold text-black rounded-xl font-bold">
            Download Bearo
          </button>
        </motion.div>
      )}
    </nav>
  );
};
