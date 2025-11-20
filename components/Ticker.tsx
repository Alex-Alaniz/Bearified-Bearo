import React from 'react';

export const Ticker: React.FC = () => {
  const items = ["BITCOIN", "ETHEREUM", "STOCKS", "USDC", "SOLANA", "LIGHTNING"];
  
  return (
    <div className="bg-bearo-accent overflow-hidden py-4 rotate-1 scale-110 border-y-4 border-black">
      <div className="flex animate-infinite-scroll whitespace-nowrap">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex gap-8 mx-4">
             {items.map((item) => (
               <span key={item} className="text-4xl font-black text-black italic tracking-tighter">
                 {item} •
               </span>
             ))}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 20s linear infinite;
        }
      `}</style>
    </div>
  );
};
