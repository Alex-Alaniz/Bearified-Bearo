import React from 'react';
import { Twitter, Instagram, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-20 border-t border-neutral-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-2">
             <span className="text-3xl font-display font-bold tracking-tighter text-white mb-6 block">
               <span className="text-bearo-gold italic mr-[1px]">₿</span>earo
             </span>
             <p className="text-neutral-400 max-w-md">
               The financial super app built for the next generation of investors, spenders, and savers. Bearified.
             </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="#" className="hover:text-white">Cash Card</a></li>
              <li><a href="#" className="hover:text-white">Investing</a></li>
              <li><a href="#" className="hover:text-white">Bitcoin</a></li>
              <li><a href="#" className="hover:text-white">Direct Deposit</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Press</a></li>
              <li><a href="#" className="hover:text-white">Legal</a></li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-neutral-900">
          <div className="text-sm text-neutral-500 mb-4 md:mb-0">
            © 2024 Bearified Inc. All rights reserved.
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-neutral-400 hover:text-white"><Twitter size={20} /></a>
            <a href="#" className="text-neutral-400 hover:text-white"><Instagram size={20} /></a>
            <a href="#" className="text-neutral-400 hover:text-white"><Linkedin size={20} /></a>
          </div>

          <div className="flex gap-4 mt-4 md:mt-0">
             <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" className="h-10" alt="App Store" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" className="h-10" alt="Play Store" />
          </div>
        </div>
      </div>
    </footer>
  );
};
