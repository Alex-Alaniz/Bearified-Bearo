import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PhoneMockup } from './ui/PhoneMockup';
import { ArrowRight, Apple, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  
  // Parallax effects
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-[120vh] flex flex-col items-center justify-start pt-32 md:pt-48 overflow-hidden bg-black">
      
      {/* Background Gradient Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-bearo-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-bearo-gold/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 z-10 text-center mb-20">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold tracking-tighter text-white leading-[0.9] mb-6">
            The Future <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-400 to-neutral-600">
               Is Bearo.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10">
            Send, spend, and bank with the speed of thought. The all-in-one financial app designed for the digital age.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg flex items-center gap-2 hover:scale-105 transition-transform">
              <Apple size={24} /> App Store
            </button>
            <button className="px-8 py-4 bg-neutral-900 border border-neutral-800 text-white rounded-full font-bold text-lg flex items-center gap-2 hover:bg-neutral-800 transition-colors">
              <Play size={24} fill="currentColor" /> Google Play
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Phones */}
      <div className="relative w-full max-w-6xl mx-auto h-[800px] mt-10 perspective-[1000px]">
         
         {/* Center Phone - Main */}
         <motion.div 
           style={{ y: y1 }}
           className="absolute left-1/2 top-0 -translate-x-1/2 z-20"
         >
            <PhoneMockup variant="balance" scale={1.1} className="shadow-bearo-accent/20" />
         </motion.div>

         {/* Left Phone - Activity */}
         <motion.div 
           style={{ y: y2 }}
           className="absolute left-[5%] md:left-[15%] top-20 z-10 hidden md:block"
           initial={{ x: -100, opacity: 0, rotate: -15 }}
           animate={{ x: 0, opacity: 1, rotate: -15 }}
           transition={{ delay: 0.3, duration: 1 }}
         >
            <PhoneMockup variant="activity" scale={0.9} className="opacity-80" />
         </motion.div>

         {/* Right Phone - Send */}
         <motion.div 
           style={{ y: y2 }}
           className="absolute right-[5%] md:right-[15%] top-32 z-30 hidden md:block"
           initial={{ x: 100, opacity: 0, rotate: 15 }}
           animate={{ x: 0, opacity: 1, rotate: 15 }}
           transition={{ delay: 0.5, duration: 1 }}
         >
            <PhoneMockup variant="send" scale={0.9} />
         </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-500"
      >
        <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-neutral-500 to-transparent"></div>
      </motion.div>

    </section>
  );
};
