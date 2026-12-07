import React from 'react';
import { motion } from 'framer-motion';
import { RotateCw, ShieldCheck, Award } from 'lucide-react';

export const AboutCollection = () => {
  const pillars = [
    {
      icon: RotateCw,
      title: '360° CINEMATIC ROTATION',
      description: 'Dynamic turntable capture highlighting vehicle geometry, light reflections, and authentic aerodynamic proportions.'
    },
    {
      icon: ShieldCheck,
      title: 'VERIFIED SPECIFICATIONS',
      description: 'Factory-verified technical benchmarks covering powertrain displacement, torque curves, and all-terrain suspension travel.'
    },
    {
      icon: Award,
      title: 'CURATED AUTOMOTIVE SHOWCASE',
      description: 'A dedicated exhibition focusing exclusively on iconic vehicle design and milestone automotive engineering.'
    }
  ];

  return (
    <section id="about" className="relative pt-6 sm:pt-8 pb-14 sm:pb-20 bg-[#050608] border-b border-white/5 overflow-hidden w-full flex flex-col items-center">
      {/* Background Ambience: Subtle Neon Pink Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[600px] h-[350px] rounded-full bg-gradient-to-tr from-[#ff1379]/10 to-transparent blur-[120px] opacity-60" />
      </div>

      <div className="w-full max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 relative z-10 flex flex-col items-center">
        {/* Section Header - Perfectly Centered & Aligned */}
        <div className="w-full max-w-3xl mx-auto text-center mb-6 sm:mb-8 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 bg-white/5 border border-white/10 rounded-full mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff1379] animate-pulse" />
            <span className="text-xs font-display font-semibold tracking-widest uppercase text-gray-300">
              SHOWCASE OVERVIEW
            </span>
          </div>

          <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-black italic uppercase tracking-wider text-white leading-[1.05]">
            ENGINEERING. DESIGN. PERFORMANCE.
          </h3>

          <p className="mt-2.5 text-xs sm:text-sm md:text-base text-gray-400 font-body leading-normal max-w-2xl mx-auto text-center">
            This platform celebrates landmark automotive design and mechanical capability. Inspired by high-octane racing aesthetics, each presentation highlights the vehicle's sculptural lines, certified specifications, and commanding road presence.
          </p>
        </div>

        {/* 3 Pillars Grid - Balanced with Identical Left and Right Margins */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 justify-items-stretch">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group relative rounded-xl bg-[#090b10]/90 border border-white/10 hover:border-[#ff1379]/50 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,19,121,0.15)] hover:-translate-y-1"
              >
                <div>
                  {/* Icon & Index Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-lg bg-[#ff1379]/10 border border-[#ff1379]/30 flex items-center justify-center text-[#ff1379] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-gray-500 group-hover:text-[#ff1379] transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-base font-display font-extrabold italic uppercase tracking-wider text-white mb-1.5">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-400 font-body leading-normal">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
                  <span className="tracking-wider">PILLAR SPECIFICATION</span>
                  <span className="text-[#00e5ff] font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-ping" />
                    VERIFIED
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
