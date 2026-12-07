import React from 'react';
import { motion } from 'framer-motion';
import { Clock, PlusCircle } from 'lucide-react';

export const FutureCollection = () => {
  return (
    <section className="relative pt-12 sm:pt-16 pb-6 sm:pb-8 bg-[#040507] border-b border-white/5 overflow-hidden w-full flex flex-col items-center">
      <div className="w-full max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 relative z-10 flex flex-col items-center">
        <div className="w-full max-w-2xl mx-auto text-center flex flex-col items-center">
          {/* Section Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/5 border border-white/10 rounded-full mb-3">
            <PlusCircle className="w-3.5 h-3.5 text-[#ff1379]" />
            <span className="text-xs font-display font-semibold tracking-widest uppercase text-gray-300">
              COLLECTION EXPANSION
            </span>
          </div>

          {/* Section Heading */}
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold italic uppercase tracking-wider text-white">
            MORE MACHINES COMING SOON
          </h3>

          <p className="mt-2 text-xs sm:text-sm text-gray-400 font-body leading-relaxed max-w-xl mx-auto">
            Our automotive showcase is expanding. Additional iconic performance models and engineering benchmarks are currently in preparation for upcoming additions.
          </p>
        </div>

        {/* Clean, Realistic Future Release Slots */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 w-full max-w-2xl mx-auto">
          <div className="p-5 rounded-lg border border-white/10 bg-[#090b10] flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center">
                <Clock className="w-4 h-4 text-gray-400" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-white">
                  SLOT 03 // HYPERCAR BENCHMARK
                </div>
                <div className="text-[11px] font-mono text-gray-400 mt-0.5">
                  Vehicle Curation In Progress
                </div>
              </div>
            </div>
            <span className="text-[10px] font-mono font-semibold text-[#ff1379] px-2.5 py-1 rounded bg-[#ff1379]/10 border border-[#ff1379]/30">
              COMING SOON
            </span>
          </div>

          <div className="p-5 rounded-lg border border-white/10 bg-[#090b10] flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center">
                <Clock className="w-4 h-4 text-gray-400" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-white">
                  SLOT 04 // TRACK SPECIAL
                </div>
                <div className="text-[11px] font-mono text-gray-400 mt-0.5">
                  Vehicle Curation In Progress
                </div>
              </div>
            </div>
            <span className="text-[10px] font-mono font-semibold text-[#ff1379] px-2.5 py-1 rounded bg-[#ff1379]/10 border border-[#ff1379]/30">
              COMING SOON
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
