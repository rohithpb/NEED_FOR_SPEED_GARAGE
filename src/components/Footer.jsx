import React from 'react';
import { ArrowUp } from 'lucide-react';
import brandLogo from '../../images/home page/Need for Speed Garage Logo.png';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#030406] border-t border-white/5 py-12 px-6 sm:px-10 lg:px-16 xl:px-24 text-gray-400">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-4">
          <img
            src={brandLogo}
            alt="Need for Speed Garage Logo"
            className="h-8 sm:h-9 w-auto object-contain opacity-80 filter drop-shadow-[0_0_8px_rgba(255,19,121,0.3)] transition-transform duration-300 hover:scale-105"
          />
          <div className="text-xs font-display tracking-[0.2em] uppercase text-gray-500">
            <span>CINEMATIC SHOWCASE &bull; ALL RIGHTS RESERVED</span>
          </div>
        </div>

        {/* Center: Curated Attribution */}
        <div className="text-[11px] font-mono text-gray-500 text-center sm:text-left">
          CURATED AUTOMOTIVE SHOWCASE &bull; DEFENDER EXHIBIT
        </div>

        {/* Right: Back to Top Link */}
        <button
          onClick={scrollToTop}
          className="group flex items-center gap-2 text-xs font-display font-bold italic tracking-[0.2em] uppercase text-gray-400 hover:text-[#ff1379] transition-colors focus:outline-none cursor-pointer"
          aria-label="Back to Top"
        >
          <span>BACK TO TOP</span>
          <div className="w-7 h-7 rounded border border-white/10 group-hover:border-[#ff1379] flex items-center justify-center transition-colors">
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </button>
      </div>
    </footer>
  );
};
