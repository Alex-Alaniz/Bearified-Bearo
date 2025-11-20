import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Wallet, Settings, Bitcoin, Activity } from 'lucide-react';

interface PhoneMockupProps {
  variant?: 'balance' | 'send' | 'activity';
  scale?: number;
  className?: string;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({ variant = 'balance', scale = 1, className = '' }) => {
  
  const renderScreen = () => {
    switch (variant) {
      case 'balance':
        return (
          <div className="flex flex-col h-full bg-neutral-900 text-white p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-bearo-accent/20 to-transparent blur-2xl" />
            
            <div className="flex justify-between items-center mt-8 mb-12 relative z-10">
              <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center">
                <Settings size={16} className="text-neutral-400" />
              </div>
              <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center">
                <Wallet size={16} className="text-neutral-400" />
              </div>
            </div>

            <div className="text-center space-y-2 relative z-10">
              <div className="text-neutral-400 text-sm font-medium">Total Balance</div>
              <div className="text-5xl font-bold tracking-tighter flex items-center justify-center gap-1">
                <span className="text-3xl text-neutral-500">$</span>
                12,450
                <span className="text-3xl text-neutral-500">.00</span>
              </div>
              <div className="inline-flex items-center gap-1 bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-xs font-bold mt-2">
                <ArrowUpRight size={12} /> +2.4%
              </div>
            </div>

            <div className="mt-auto space-y-4 relative z-10 mb-8">
              <div className="flex gap-4">
                <button className="flex-1 bg-white text-black font-bold py-4 rounded-2xl shadow-lg hover:scale-105 transition-transform">
                  Add Cash
                </button>
                <button className="flex-1 bg-neutral-800 text-white font-bold py-4 rounded-2xl hover:bg-neutral-700 transition-colors">
                  Cash Out
                </button>
              </div>
            </div>
            
            {/* Bottom Nav */}
            <div className="absolute bottom-0 left-0 w-full h-16 bg-neutral-950/50 backdrop-blur-md flex justify-around items-center border-t border-white/5">
               <div className="text-white"><Wallet size={20} /></div>
               <div className="text-neutral-600"><Bitcoin size={20} /></div>
               <div className="text-neutral-600"><Activity size={20} /></div>
            </div>
          </div>
        );
      case 'send':
        return (
           <div className="flex flex-col h-full bg-bearo-gold text-black p-6 relative overflow-hidden">
              <div className="flex justify-between items-center mt-8">
                <span className="font-bold text-xl">Send to</span>
                <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center font-bold">X</div>
              </div>

              <div className="mt-12 text-center">
                <div className="w-20 h-20 bg-black rounded-full mx-auto flex items-center justify-center mb-4">
                   <span className="text-bearo-gold font-bold text-2xl">JD</span>
                </div>
                <h3 className="text-2xl font-bold">John Doe</h3>
                <p className="text-black/60 font-medium">$bearo_john</p>
              </div>

              <div className="my-auto text-center">
                 <div className="text-6xl font-black tracking-tighter">$50</div>
                 <div className="text-black/50 font-medium mt-2">For Dinner 🍕</div>
              </div>

              <button className="bg-black text-white w-full py-4 rounded-full font-bold text-lg mt-auto mb-8 shadow-xl hover:scale-[1.02] transition-transform">
                Pay Now
              </button>
           </div>
        );
      default:
         return (
          <div className="flex flex-col h-full bg-neutral-900 text-white p-6 relative">
             <div className="mt-12 mb-6">
               <h2 className="text-2xl font-bold mb-1">Activity</h2>
               <p className="text-neutral-500">This week</p>
             </div>
             <div className="space-y-4">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-neutral-800/50 border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-neutral-700 flex items-center justify-center">
                        {i % 2 === 0 ? <Bitcoin size={18} className="text-bearo-gold"/> : <Wallet size={18} className="text-white"/>}
                      </div>
                      <div>
                        <div className="font-bold text-sm">{i % 2 === 0 ? 'Bitcoin Buy' : 'Starbucks'}</div>
                        <div className="text-xs text-neutral-500">Today, 10:2{i} AM</div>
                      </div>
                    </div>
                    <div className="font-medium">-${(i * 12.5).toFixed(2)}</div>
                  </div>
                ))}
             </div>
          </div>
         );
    }
  };

  return (
    <motion.div 
      className={`relative rounded-[3rem] border-8 border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden aspect-[9/19] ${className}`}
      style={{ width: `${320 * scale}px`, height: `${680 * scale}px` }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
       {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-neutral-800 rounded-b-2xl z-20"></div>
      
      {/* Screen Content */}
      {renderScreen()}
      
      {/* Reflection overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-30 rounded-[2.5rem]"></div>
    </motion.div>
  );
};
