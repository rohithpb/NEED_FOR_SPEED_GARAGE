import React from 'react';
import { Shield, Zap, Sparkles, ChevronRight, Warehouse } from 'lucide-react';

export const HypercarBay = ({ onSelectCategory, onNavigateGarage }) => {
  return (
    <section className="relative min-h-[70vh] w-full bg-[#050608] py-16 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 flex flex-col justify-center items-center border-t border-b border-white/5 overflow-hidden">
      {/* Background Ambience: Electric Cyan Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[600px] h-[350px] rounded-full bg-gradient-to-tr from-[#00e5ff]/15 via-transparent to-transparent blur-[140px] opacity-70" />
      </div>

      <div className="relative z-10 max-w-4xl w-full mx-auto text-center flex flex-col items-center">
        {/* Status Beacon */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#00e5ff]/10 border border-[#00e5ff]/30 rounded-full mb-6">
          <span className="w-2 h-2 rounded-full bg-[#00e5ff] animate-ping" />
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#00e5ff]">
            CLASSIFIED R&D // FLEET BAY 04
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-black italic uppercase tracking-wider text-white">
          HYPERCAR DIVISION
        </h2>
        <div className="w-24 h-1 bg-[#00e5ff] shadow-[0_0_12px_#00e5ff] my-4 rounded-full" />

        <p className="max-w-2xl text-gray-400 font-body text-sm sm:text-base leading-relaxed mb-8">
          The Heat Garage fleet is preparing for its ultimate addition. Aerodynamic ground-effects, hybrid-boosted powertrain, and ultra-rigid carbon monocoque chassis are currently undergoing final calibration.
        </p>

        {/* Telemetry Feature Cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 text-left">
          <div className="p-4 rounded-lg bg-[#090c14] border border-white/10 hover:border-[#00e5ff]/40 transition-colors">
            <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">01 // POWERTRAIN</span>
            <div className="text-sm font-display font-bold uppercase text-white flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-[#00e5ff]" />
              <span>HYBRID EXOTIC</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">1000+ HP Target Benchmark</p>
          </div>

          <div className="p-4 rounded-lg bg-[#090c14] border border-white/10 hover:border-[#00e5ff]/40 transition-colors">
            <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">02 // AERODYNAMICS</span>
            <div className="text-sm font-display font-bold uppercase text-white flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#00e5ff]" />
              <span>ACTIVE GROUND-EFFECTS</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">Dual Venturi Carbon Tunnels</p>
          </div>

          <div className="p-4 rounded-lg bg-[#090c14] border border-white/10 hover:border-[#00e5ff]/40 transition-colors">
            <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">03 // CHASSIS</span>
            <div className="text-sm font-display font-bold uppercase text-white flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-[#00e5ff]" />
              <span>FULL CARBON CELL</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">Sub-1200kg Dry Weight</p>
          </div>
        </div>

        {/* Fleet Navigation Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => onSelectCategory && onSelectCategory('supercar')}
            className="px-5 py-2.5 rounded bg-[#ff8000] text-black font-display font-bold italic uppercase tracking-wider text-xs sm:text-sm hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,128,0,0.4)] flex items-center gap-2 cursor-pointer"
          >
            <span>EXPLORE SUPERCAR (MCLAREN 720S)</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onSelectCategory && onSelectCategory('suv')}
            className="px-5 py-2.5 rounded bg-[#ff1379] text-white font-display font-bold italic uppercase tracking-wider text-xs sm:text-sm hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,19,121,0.4)] flex items-center gap-2 cursor-pointer"
          >
            <span>EXPLORE SUV (DEFENDER & URUS)</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={onNavigateGarage}
            className="px-5 py-2.5 rounded border border-[#00e5ff]/40 text-[#00e5ff] hover:bg-[#00e5ff]/10 font-display font-bold italic uppercase tracking-wider text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <Warehouse className="w-4 h-4" />
            <span>360° VIRTUAL GARAGE</span>
          </button>
        </div>
      </div>
    </section>
  );
};
