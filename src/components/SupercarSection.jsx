import React from 'react';
import { motion } from 'framer-motion';
import { PlusCircle, Gauge, Zap, Sparkles } from 'lucide-react';

/**
 * SupercarSection Component
 * =========================
 * Dedicated showcase section for the SUPERCAR category.
 * Currently configured with a modern, ready-to-use vehicle integration bay.
 * 
 * TO ADD YOUR NEW SUPERCAR:
 * 1. Define your car specs in `src/data/cars.js`
 * 2. Import your car object and replace or complement the bay below with:
 *    `<CarShowcase car={mySupercar} sectionId="supercar" />`
 */
export const SupercarSection = () => {
  return (
    <section
      id="supercar"
      className="relative py-16 sm:py-20 bg-[#050608] border-t border-b border-white/5 overflow-hidden w-full flex flex-col items-center"
    >
      {/* Background Ambience: Subtle Neon Cyan Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[600px] h-[350px] rounded-full bg-gradient-to-tr from-[#00e5ff]/10 to-transparent blur-[130px] opacity-60" />
      </div>

      <div className="w-full max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 relative z-10 flex flex-col items-center">
        {/* Section Header */}
        <div className="w-full max-w-3xl mx-auto text-center mb-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 bg-white/5 border border-[#00e5ff]/30 rounded-full mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-pulse" />
            <span className="text-xs font-display font-semibold tracking-widest uppercase text-[#00e5ff]">
              CATEGORY // SUPERCAR FLEET
            </span>
          </div>

          <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-black italic uppercase tracking-wider text-white leading-[1.05]">
            SUPERCAR EXHIBITION
          </h3>

          <p className="mt-2.5 text-xs sm:text-sm md:text-base text-gray-400 font-body leading-normal max-w-2xl mx-auto text-center">
            Dedicated circuit-tuned downforce, aerodynamic sculpturing, and landmark power-to-weight ratios. New supercar integration bay ready for upcoming fleet additions.
          </p>
        </div>

        {/* Ready-to-Add Vehicle Bay Frame */}
        <div className="w-full max-w-4xl rounded-2xl border border-dashed border-[#00e5ff]/30 bg-[#090b10]/80 backdrop-blur-xl p-8 sm:p-12 flex flex-col items-center text-center shadow-[0_0_40px_rgba(0,229,255,0.08)]">
          <div className="w-16 h-16 rounded-2xl bg-[#00e5ff]/10 border border-[#00e5ff]/40 flex items-center justify-center mb-5 text-[#00e5ff]">
            <PlusCircle className="w-8 h-8 animate-pulse" />
          </div>

          <span className="text-xs font-mono font-bold tracking-widest text-[#00e5ff] uppercase px-3 py-1 rounded bg-[#00e5ff]/10 border border-[#00e5ff]/20 mb-3">
            BAY 03 // SUPERCAR INTEGRATION SLOT READY
          </span>

          <h4 className="text-xl sm:text-2xl font-display font-black italic uppercase tracking-wider text-white mb-2">
            NEW SUPERCAR CURATION IN PROGRESS
          </h4>

          <p className="text-xs sm:text-sm text-gray-400 font-body max-w-lg mb-6 leading-relaxed">
            This category is designated for your new supercar model. The architecture is configured to seamlessly support 360° turntable video, verified telemetry, and interactive specifications.
          </p>

          {/* Quick Slot Metrics Preview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl mb-6">
            <div className="p-3 rounded bg-black/40 border border-white/5 flex flex-col items-center">
              <span className="text-[10px] font-mono text-gray-500 uppercase">TARGET POWER</span>
              <span className="text-sm font-display font-black italic text-[#00e5ff] mt-0.5">700+ HP</span>
            </div>
            <div className="p-3 rounded bg-black/40 border border-white/5 flex flex-col items-center">
              <span className="text-[10px] font-mono text-gray-500 uppercase">0–100 KM/H</span>
              <span className="text-sm font-display font-black italic text-[#00e5ff] mt-0.5">&lt; 3.0s</span>
            </div>
            <div className="p-3 rounded bg-black/40 border border-white/5 flex flex-col items-center">
              <span className="text-[10px] font-mono text-gray-500 uppercase">AERODYNAMICS</span>
              <span className="text-sm font-display font-black italic text-[#00e5ff] mt-0.5">ACTIVE WING</span>
            </div>
            <div className="p-3 rounded bg-black/40 border border-white/5 flex flex-col items-center">
              <span className="text-[10px] font-mono text-gray-500 uppercase">CHASSIS</span>
              <span className="text-sm font-display font-black italic text-[#00e5ff] mt-0.5">CARBON TUB</span>
            </div>
          </div>

          <div className="text-[11px] font-mono text-gray-500 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-ping" />
            <span>Ready for your new car assets and specifications</span>
          </div>
        </div>
      </div>
    </section>
  );
};
