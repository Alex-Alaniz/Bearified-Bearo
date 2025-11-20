import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PhoneMockup } from './ui/PhoneMockup';
import { Zap, Lock, Bitcoin, Globe } from 'lucide-react';

const FeatureItem: React.FC<{
  title: string;
  desc: string;
  icon: React.ReactNode;
  align: 'left' | 'right';
  mockupVariant: 'balance' | 'send' | 'activity';
  color: string;
}> = ({ title, desc, icon, align, mockupVariant, color }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="min-h-screen flex items-center py-20 relative">
      <div className="container mx-auto px-6">
        <div className={`flex flex-col md:flex-row items-center gap-20 ${align === 'right' ? 'md:flex-row-reverse' : ''}`}>
          
          {/* Text Content */}
          <motion.div 
            style={{ opacity }}
            className="flex-1 space-y-8"
          >
             <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${color} bg-opacity-20`}>
                <div className={`${color.replace('bg-', 'text-')}`}>
                  {icon}
                </div>
             </div>
             <h2 className="text-5xl md:text-7xl font-display font-bold leading-tight">
               {title}
             </h2>
             <p className="text-xl text-neutral-400 leading-relaxed max-w-lg">
               {desc}
             </p>
             <button className="text-white border-b border-white pb-1 hover:text-neutral-300 hover:border-neutral-300 transition-colors">
               Learn more
             </button>
          </motion.div>

          {/* Visual Content */}
          <div className="flex-1 flex justify-center relative">
             <div className={`absolute inset-0 ${color} opacity-10 blur-[100px] rounded-full`}></div>
             <motion.div style={{ y }}>
               <PhoneMockup variant={mockupVariant} scale={1.1} />
             </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

export const Features: React.FC = () => {
  return (
    <div className="bg-black text-white relative z-20 rounded-t-[4rem] -mt-20 shadow-[0_-20px_60px_rgba(255,255,255,0.05)] border-t border-white/10">
      <div className="py-20">
        <FeatureItem 
          title="Payments that move as fast as you."
          desc="Say goodbye to bank delays. Send and receive money instantly with Bearo tags, QR codes, or just a tap."
          icon={<Zap size={32} />}
          align="left"
          mockupVariant="send"
          color="bg-green-500"
        />
        
        <FeatureItem 
          title="Bitcoin for the believers."
          desc="Buy, sell, and withdraw Bitcoin instantly. We make it easy to get started with as little as $1. Your keys, your coins."
          icon={<Bitcoin size={32} />}
          align="right"
          mockupVariant="balance"
          color="bg-bearo-gold"
        />

        <FeatureItem 
          title="Bank level security."
          desc="Your money is protected by industry-leading encryption and fraud detection. Sleep soundly knowing your assets are safe."
          icon={<Lock size={32} />}
          align="left"
          mockupVariant="activity"
          color="bg-blue-500"
        />

         <FeatureItem 
          title="Global spending."
          desc="Use your Bearo Card anywhere Visa is accepted. No foreign transaction fees. Real exchange rates."
          icon={<Globe size={32} />}
          align="right"
          mockupVariant="balance"
          color="bg-purple-500"
        />
      </div>
    </div>
  );
};
