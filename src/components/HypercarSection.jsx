import React from 'react';
import { motion } from 'framer-motion';
import { PlusCircle, Zap, Shield, Sparkles } from 'lucide-react';

/**
 * HypercarSection Component
 * =========================
 * Dedicated showcase section for the HYPERCAR category.
 * Currently configured with a modern, ready-to-use vehicle integration bay.
 * 
 * TO ADD YOUR NEW HYPERCAR:
 * 1. Define your car specs in `src/data/cars.js`
 * 2. Import your car object and replace or complement the bay below with:
 *    `<CarShowcase car={myHypercar} sectionId="hypercar" />`
 */
export const HypercarSection = () => {
  return (
    <section
      id="hypercar"
      className="relative py-16 sm:py-20 bg-[#040507] border-t border-b border-white/5 overflow-hidden w-full flex flex-col items-center"
    >
      {/* Background Ambience: Subtle Neon Pink Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[600px] h-[350px] rounded-full bg-gradient-to-tr from-[#ff1379]/10 to-transparent blur-[130px] opacity-60" />
      </div>

      <div className="w-full max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 relative z-10 flex flex-col items-center">
        {/* Section Header */}
        <div className="w-full max-w-3xl mx-auto text-center mb-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 bg-white/5 border border-[#ff1379]/30 rounded-full mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff1379] animate-pulse" />
            <span className="text-xs font-display font-semibold tracking-widest uppercase text-[#ff1379]">
              CATEGORY // HYPERCAR BENCHMARK
            </span>
          </div>

          <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-black italic uppercase tracking-wider text-white leading-[1.05]">
            HYPERCAR EXHIBITION
          </h3>

          <p className="mt-2.5 text-xs sm:text-sm md:text-base text-gray-400 font-body leading-normal max-w-2xl mx-auto text-center">
            The bleeding edge of velocity, mega-watt hybrid torque, and exotic composite construction. Integration bay ready for your upcoming hypercar flagship.
          </p>
        </div>

        {/* Ready-to-Add Vehicle Bay Frame */}
        <div className="w-full max-w-4xl rounded-2xl border border-dashed border-[#ff1379]/30 bg-[#090b10]/80 backdrop-blur-xl p-8 sm:p-12 flex flex-col items-center text-center shadow-[0_0_40px_rgba(255,19,121,0.08)]">
          <div className="w-16 h-16 rounded-2xl bg-[#ff1379]/10 border border-[#ff1379]/40 flex items-center justify-center mb-5 text-[#ff1379]">
            <PlusCircle className="w-8 h-8 animate-pulse" />
          </div>

          <span className="text-xs font-mono font-bold tracking-widest text-[#ff1379] uppercase px-3 py-1 rounded bg-[#ff1379]/10 border border-[#ff1379]/20 mb-3">
            BAY 04 // HYPERCAR INTEGRATION SLOT READY
          </span>

          <h4 className="text-xl sm:text-2xl font-display font-black italic uppercase tracking-wider text-white mb-2">
            NEW HYPERCAR CURATION IN PROGRESS
          </h4>

          <p className="text-xs sm:text-sm text-gray-400 font-body max-w-lg mb-6 leading-relaxed">
            This category is reserved for your new hypercar addition. The infrastructure is ready to showcase bespoke aerodynamic 360° turntables, custom track telemetry, and ultra-high-speed records.
          </p>

          {/* Quick Slot Metrics Preview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl mb-6">
            <div className="p-3 rounded bg-black/40 border border-white/5 flex flex-col items-center">
              <span className="text-[10px] font-mono text-gray-500 uppercase">TARGET POWER</span>
              <span className="text-sm font-display font-black italic text-[#ff1379] mt-0.5">1,000+ HP</span>
            </div>
            <div className="p-3 rounded bg-black/40 border border-white/5 flex flex-col items-center">
              <span className="text-[10px] font-mono text-gray-500 uppercase">0–100 KM/H</span>
              <span className="text-sm font-display font-black italic text-[#ff1379] mt-0.5">&lt; 2.5s</span>
            </div>
            <div className="p-3 rounded bg-black/40 border border-white/5 flex flex-col items-center">
              <span className="text-[10px] font-mono text-gray-500 uppercase">TOP SPEED</span>
              <span className="text-sm font-display font-black italic text-[#ff1379] mt-0.5">400+ KM/H</span>
            </div>
            <div className="p-3 rounded bg-black/40 border border-white/5 flex flex-col items-center">
              <span className="text-[10px] font-mono text-gray-500 uppercase">POWERTRAIN</span>
              <span className="text-sm font-display font-black italic text-[#ff1379] mt-0.5">HYBRID V12 / EV</span>
            </div>
          </div>

          <div className="text-[11px] font-mono text-gray-500 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff1379] animate-ping" />
            <span>Ready for your new car assets and specifications</span>
          </div>
        </div>
      </div>
    </section>
  );
};
