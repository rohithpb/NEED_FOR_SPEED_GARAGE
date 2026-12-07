import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import heroGarageLogo from '../../images/home page/Need for Speed Garage Logo.png';

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#020305] via-[#06080d] to-[#040507] overflow-hidden"
    >
      {/* Background Ambience: Subtle Neon Pink Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[500px] sm:w-[750px] lg:w-[950px] h-[350px] sm:h-[500px] rounded-full bg-gradient-to-tr from-[#ff1379]/15 via-[#ff007f]/5 to-transparent blur-[120px] transform -translate-y-6 opacity-75" />
      </div>

      {/* Hero Centerpiece - Perfectly Centered Both Vertically & Horizontally */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center my-auto pt-16 pb-8">
        {/* Need for Speed Garage Logo - Updated to new pasted image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 1.0,
            delay: 0.2,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="relative max-w-lg sm:max-w-2xl lg:max-w-3xl w-full mx-auto cursor-default px-2"
        >
          <img
            src={heroGarageLogo}
            alt="Need for Speed Garage"
            className="w-full h-auto object-contain filter drop-shadow-[0_0_28px_rgba(255,19,121,0.55)] select-none transition-transform duration-500 hover:scale-[1.02]"
            loading="eager"
          />
        </motion.div>

        {/* Subtitle: "MACHINE. POWER. PRESENCE." */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-8 flex flex-col items-center"
        >
          <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-extrabold italic uppercase tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
            MACHINE. POWER. PRESENCE.
          </h2>
          <p className="mt-2 text-xs sm:text-sm font-body font-normal tracking-[0.15em] text-gray-400 uppercase max-w-md">
            Uncompromising design engineered for extreme performance.
          </p>
        </motion.div>

        {/* "SCROLL TO EXPLORE" indicator - Compact, reduced gap placed closely beneath the texts */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-6 sm:mt-8 flex flex-col items-center justify-center"
        >
          <a
            href="#showcase"
            onClick={(e) => {
              e.preventDefault();
              const elem = document.getElementById('showcase') || document.getElementById('suv') || document.getElementById('supercar');
              if (elem) elem.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group flex flex-col items-center gap-1.5 text-gray-400 hover:text-white transition-colors duration-300 focus:outline-none"
            aria-label="Scroll to Fleet Showcase"
          >
            <span className="text-[10px] sm:text-[11px] font-display font-bold italic tracking-[0.3em] uppercase text-gray-400 group-hover:text-[#ff1379] transition-colors duration-300">
              SCROLL TO EXPLORE
            </span>
            <div className="w-7 h-7 rounded-full border border-white/10 group-hover:border-[#ff1379] group-hover:shadow-[0_0_12px_rgba(255,19,121,0.5)] flex items-center justify-center transition-all duration-300">
              <motion.div
                animate={{ y: [0, 3, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              >
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#ff1379] transition-colors" />
              </motion.div>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
