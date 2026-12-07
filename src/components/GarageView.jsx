import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { RotateCw, ChevronDown, ChevronRight, ArrowUp } from 'lucide-react';
import { defenderCar, urusCar, mclarenCar, laFerrariCar } from '../data/cars';
import { SpecsPanel } from './SpecsPanel';

export const GarageView = () => {
  const scrollContainerRef = useRef(null);
  const defenderVideoRef = useRef(null);
  const urusVideoRef = useRef(null);
  const mclarenVideoRef = useRef(null);
  const laferrariVideoRef = useRef(null);

  const [focusedCarId, setFocusedCarId] = useState('defender');
  const [openCarDetails, setOpenCarDetails] = useState(null); // 'defender' | 'urus' | 'mclaren' | 'laferrari' | null

  // Scroll tracking for horizontal pinning across the four cars
  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ['start start', 'end end']
  });

  // When scrolling down, smoothly pan horizontally across 400vw track (0% -> -25% -> -50% -> -75%)
  const x = useTransform(scrollYProgress, [0.05, 0.95], ['0%', '-75%']);

  // Synchronize focused vehicle based on horizontal scroll position
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.25) {
      if (focusedCarId !== 'defender') setFocusedCarId('defender');
    } else if (latest < 0.50) {
      if (focusedCarId !== 'urus') setFocusedCarId('urus');
    } else if (latest < 0.75) {
      if (focusedCarId !== 'mclaren') setFocusedCarId('mclaren');
    } else {
      if (focusedCarId !== 'laferrari') setFocusedCarId('laferrari');
    }
  });

  // Programmatic pan between cars
  const panToCar = (carId) => {
    if (!scrollContainerRef.current) return;
    const containerTop = scrollContainerRef.current.offsetTop;
    const containerHeight = scrollContainerRef.current.offsetHeight - window.innerHeight;

    if (carId === 'defender') {
      window.scrollTo({ top: containerTop, behavior: 'smooth' });
      setFocusedCarId('defender');
    } else if (carId === 'urus') {
      window.scrollTo({ top: containerTop + containerHeight * 0.333, behavior: 'smooth' });
      setFocusedCarId('urus');
    } else if (carId === 'mclaren') {
      window.scrollTo({ top: containerTop + containerHeight * 0.666, behavior: 'smooth' });
      setFocusedCarId('mclaren');
    } else {
      window.scrollTo({ top: containerTop + containerHeight, behavior: 'smooth' });
      setFocusedCarId('laferrari');
    }
  };

  const cycleNextCar = () => {
    if (focusedCarId === 'defender') panToCar('urus');
    else if (focusedCarId === 'urus') panToCar('mclaren');
    else if (focusedCarId === 'mclaren') panToCar('laferrari');
    else panToCar('defender');
  };

  const handleOpenDetails = (carId) => {
    setOpenCarDetails(carId);
  };

  const handleCloseDetails = () => {
    setOpenCarDetails(null);
  };

  return (
    <div className="relative min-h-screen bg-[#050608] text-white selection:bg-[#00e5ff] selection:text-black">
      
      {/* =========================================================================
          STICKY FULL-SCREEN HORIZONTAL PINNING CONTAINER
          - Slide 1: Defender Octa (Full Screen 100vw). Details appear directly under Defender.
          - Slide 2: Lamborghini Urus (Full Screen 100vw). Details appear directly under Urus.
          - Slide 3: McLaren 720S (Full Screen 100vw). Details appear directly under McLaren.
          - Slide 4: Ferrari LaFerrari (Full Screen 100vw). Details appear directly under LaFerrari.
          - Scrolling down without clicking moves seamlessly between cars.
         ========================================================================= */}
      <div
        ref={scrollContainerRef}
        className="relative h-[420vh] bg-[#050608]"
      >
        <div className="sticky top-0 h-screen w-screen overflow-hidden bg-[#050608] flex flex-col justify-between select-none">

          {/* 400vw Horizontal Track: Contains Defender, Urus, McLaren, LaFerrari */}
          <motion.div
            style={{ x }}
            className="flex-1 flex w-[400vw] items-center pt-16 sm:pt-20"
          >
            {/* =========================================================================
                SLIDE 1: DEFENDER OCTA (100vw)
                - Full-screen 360 vehicle.
               ========================================================================= */}
            <div className="relative w-[100vw] h-full flex flex-col items-center justify-center p-0 overflow-hidden">
              
              {/* Massive Full-Screen Vehicle Interactive Stage */}
              <div
                onClick={() => handleOpenDetails('defender')}
                className="relative w-full h-full flex items-center justify-center cursor-pointer group"
                title="Click Defender to view details"
              >
                {/* Turntable Video filling entire screen */}
                <video
                  ref={defenderVideoRef}
                  playsInline
                  autoPlay
                  muted
                  loop
                  poster={defenderCar.image}
                  className="w-full h-full max-w-[95vw] max-h-[85vh] object-contain select-none pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                >
                  <source src={defenderCar.videoWebm} type="video/webm" />
                  <source src={defenderCar.video} type="video/mp4" />
                </video>

                {/* 360 Spin Badge in Corner */}
                <div className="absolute top-24 left-6 sm:left-12 px-3 py-1.5 bg-black/75 border border-white/10 rounded-full backdrop-blur-md flex items-center gap-2 pointer-events-none">
                  <RotateCw className="w-3.5 h-3.5 text-[#ff1379] animate-spin" style={{ animationDuration: '8s' }} />
                  <span className="text-[11px] font-display font-bold tracking-widest text-gray-200 uppercase">
                    360° TURNTABLE
                  </span>
                </div>

                {/* Click Car to View Details Pill (Directly on Defender) */}
                <div className="absolute bottom-16 sm:bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-auto">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenDetails('defender');
                    }}
                    className="group/btn flex items-center gap-3 px-6 sm:px-8 py-3 rounded-full bg-black/85 backdrop-blur-md border border-[#ff1379]/60 hover:border-[#ff1379] hover:bg-[#ff1379]/20 text-white font-display font-black italic tracking-widest uppercase text-xs sm:text-sm shadow-[0_0_30px_rgba(255,19,121,0.5)] transition-all transform hover:scale-105 cursor-pointer"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff1379] animate-ping" />
                    <span>CLICK DEFENDER TO VIEW DETAILS</span>
                    <ChevronDown className="w-4 h-4 text-[#ff1379] group-hover/btn:translate-y-0.5 transition-transform" />
                  </button>
                  <p className="text-[11px] font-mono text-gray-400 tracking-wider uppercase">
                    SCROLL DOWN TO MOVE TOWARDS URUS
                  </p>
                </div>
              </div>

            </div>

            {/* =========================================================================
                SLIDE 2: LAMBORGHINI URUS (100vw)
                - Full-screen 360 vehicle.
               ========================================================================= */}
            <div className="relative w-[100vw] h-full flex flex-col items-center justify-center p-0 overflow-hidden">
              
              {/* Massive Full-Screen Vehicle Interactive Stage */}
              <div
                onClick={() => handleOpenDetails('urus')}
                className="relative w-full h-full flex items-center justify-center cursor-pointer group"
                title="Click Urus to view details"
              >
                {/* Turntable Video filling entire screen */}
                <video
                  ref={urusVideoRef}
                  playsInline
                  autoPlay
                  muted
                  loop
                  poster={urusCar.image}
                  className="w-full h-full max-w-[95vw] max-h-[85vh] object-contain select-none pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                >
                  <source src={urusCar.videoWebm} type="video/webm" />
                  <source src={urusCar.video} type="video/mp4" />
                </video>

                {/* 360 Spin Badge in Corner */}
                <div className="absolute top-24 left-6 sm:left-12 px-3 py-1.5 bg-black/75 border border-white/10 rounded-full backdrop-blur-md flex items-center gap-2 pointer-events-none">
                  <RotateCw className="w-3.5 h-3.5 text-[#22c55e] animate-spin" style={{ animationDuration: '8s' }} />
                  <span className="text-[11px] font-display font-bold tracking-widest text-gray-200 uppercase">
                    360° TURNTABLE
                  </span>
                </div>

                {/* Click Car to View Details Pill (Directly on Urus) */}
                <div className="absolute bottom-16 sm:bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-auto">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenDetails('urus');
                    }}
                    className="group/btn flex items-center gap-3 px-6 sm:px-8 py-3 rounded-full bg-black/85 backdrop-blur-md border border-[#22c55e]/60 hover:border-[#22c55e] hover:bg-[#22c55e]/20 text-white font-display font-black italic tracking-widest uppercase text-xs sm:text-sm shadow-[0_0_30px_rgba(34,197,94,0.5)] transition-all transform hover:scale-105 cursor-pointer"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e] animate-ping" />
                    <span>CLICK URUS TO VIEW DETAILS</span>
                    <ChevronDown className="w-4 h-4 text-[#22c55e] group-hover/btn:translate-y-0.5 transition-transform" />
                  </button>
                  <p className="text-[11px] font-mono text-gray-400 tracking-wider uppercase">
                    SCROLL DOWN FOR MCLAREN • SCROLL UP FOR DEFENDER
                  </p>
                </div>
              </div>

            </div>

            {/* =========================================================================
                SLIDE 3: MCLAREN 720S (100vw)
                - Full-screen 360 vehicle.
               ========================================================================= */}
            <div className="relative w-[100vw] h-full flex flex-col items-center justify-center p-0 overflow-hidden">
              
              {/* Massive Full-Screen Vehicle Interactive Stage */}
              <div
                onClick={() => handleOpenDetails('mclaren')}
                className="relative w-full h-full flex items-center justify-center cursor-pointer group"
                title="Click McLaren 720S to view details"
              >
                {/* Turntable Video filling entire screen */}
                <video
                  ref={mclarenVideoRef}
                  playsInline
                  autoPlay
                  muted
                  loop
                  poster={mclarenCar.image}
                  className="w-full h-full max-w-[95vw] max-h-[85vh] object-contain select-none pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                >
                  <source src={mclarenCar.videoWebm} type="video/webm" />
                  <source src={mclarenCar.video} type="video/mp4" />
                </video>

                {/* 360 Spin Badge in Corner */}
                <div className="absolute top-24 left-6 sm:left-12 px-3 py-1.5 bg-black/75 border border-white/10 rounded-full backdrop-blur-md flex items-center gap-2 pointer-events-none">
                  <RotateCw className="w-3.5 h-3.5 text-[#ff8000] animate-spin" style={{ animationDuration: '8s' }} />
                  <span className="text-[11px] font-display font-bold tracking-widest text-gray-200 uppercase">
                    360° TURNTABLE
                  </span>
                </div>

                {/* Click Car to View Details Pill (Directly on McLaren) */}
                <div className="absolute bottom-16 sm:bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-auto">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenDetails('mclaren');
                    }}
                    className="group/btn flex items-center gap-3 px-6 sm:px-8 py-3 rounded-full bg-black/85 backdrop-blur-md border border-[#ff8000]/60 hover:border-[#ff8000] hover:bg-[#ff8000]/20 text-white font-display font-black italic tracking-widest uppercase text-xs sm:text-sm shadow-[0_0_30px_rgba(255,128,0,0.5)] transition-all transform hover:scale-105 cursor-pointer"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff8000] animate-ping" />
                    <span>CLICK MCLAREN TO VIEW DETAILS</span>
                    <ChevronDown className="w-4 h-4 text-[#ff8000] group-hover/btn:translate-y-0.5 transition-transform" />
                  </button>
                  <p className="text-[11px] font-mono text-gray-400 tracking-wider uppercase">
                    SCROLL DOWN TO ADVANCE TO LAFERRARI
                  </p>
                </div>
              </div>

            </div>

            {/* =========================================================================
                SLIDE 4: FERRARI LAFERRARI (100vw)
                - Full-screen 360 vehicle.
               ========================================================================= */}
            <div className="relative w-[100vw] h-full flex flex-col items-center justify-center p-0 overflow-hidden">
              
              {/* Massive Full-Screen Vehicle Interactive Stage */}
              <div
                onClick={() => handleOpenDetails('laferrari')}
                className="relative w-full h-full flex items-center justify-center cursor-pointer group"
                title="Click Ferrari LaFerrari to view details"
              >
                {/* Turntable Video filling entire screen */}
                <video
                  ref={laferrariVideoRef}
                  playsInline
                  autoPlay
                  muted
                  loop
                  poster={laFerrariCar.image}
                  className="w-full h-full max-w-[95vw] max-h-[85vh] object-contain select-none pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                >
                  <source src={laFerrariCar.videoWebm} type="video/webm" />
                  <source src={laFerrariCar.video} type="video/mp4" />
                </video>

                {/* 360 Spin Badge in Corner */}
                <div className="absolute top-24 left-6 sm:left-12 px-3 py-1.5 bg-black/75 border border-white/10 rounded-full backdrop-blur-md flex items-center gap-2 pointer-events-none">
                  <RotateCw className="w-3.5 h-3.5 text-[#ff2800] animate-spin" style={{ animationDuration: '8s' }} />
                  <span className="text-[11px] font-display font-bold tracking-widest text-gray-200 uppercase">
                    360° TURNTABLE
                  </span>
                </div>

                {/* Click Car to View Details Pill (Directly on LaFerrari) */}
                <div className="absolute bottom-16 sm:bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-auto">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenDetails('laferrari');
                    }}
                    className="group/btn flex items-center gap-3 px-6 sm:px-8 py-3 rounded-full bg-black/85 backdrop-blur-md border border-[#ff2800]/60 hover:border-[#ff2800] hover:bg-[#ff2800]/20 text-white font-display font-black italic tracking-widest uppercase text-xs sm:text-sm shadow-[0_0_30px_rgba(255,40,0,0.5)] transition-all transform hover:scale-105 cursor-pointer"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff2800] animate-ping" />
                    <span>CLICK LAFERRARI TO VIEW DETAILS</span>
                    <ChevronDown className="w-4 h-4 text-[#ff2800] group-hover/btn:translate-y-0.5 transition-transform" />
                  </button>
                  <p className="text-[11px] font-mono text-gray-400 tracking-wider uppercase">
                    SCROLL UP TO RETURN TO MCLAREN
                  </p>
                </div>
              </div>

            </div>

          </motion.div>

          {/* Bottom Telemetry Bar: Shows Fleet Progress & Allows Toggling Cars */}
          <div className="relative z-30 px-6 sm:px-12 py-3 bg-[#07090d]/80 backdrop-blur-md border-t border-white/10 flex items-center justify-between text-xs font-mono">
            <div
              onClick={cycleNextCar}
              className="flex items-center gap-3 cursor-pointer group"
              title="Click to cycle next vehicle bay"
            >
              <span className="text-gray-400 group-hover:text-white transition-colors">FLEET SHOWROOM:</span>
              <div className="w-28 sm:w-44 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  style={{
                    width:
                      focusedCarId === 'defender'
                        ? '25%'
                        : focusedCarId === 'urus'
                        ? '50%'
                        : focusedCarId === 'mclaren'
                        ? '75%'
                        : '100%'
                  }}
                  className={`h-full transition-all duration-300 ${
                    focusedCarId === 'defender'
                      ? 'bg-[#ff1379]'
                      : focusedCarId === 'urus'
                      ? 'bg-[#22c55e]'
                      : focusedCarId === 'mclaren'
                      ? 'bg-[#ff8000]'
                      : 'bg-[#ff2800]'
                  }`}
                />
              </div>
              <span className="text-gray-300 font-bold uppercase group-hover:text-white transition-colors">
                {focusedCarId === 'defender'
                  ? 'BAY 01 / 04'
                  : focusedCarId === 'urus'
                  ? 'BAY 02 / 04'
                  : focusedCarId === 'mclaren'
                  ? 'BAY 03 / 04'
                  : 'BAY 04 / 04'}
              </span>
            </div>

            <div
              onClick={cycleNextCar}
              className="flex items-center gap-3 cursor-pointer group"
              title="Click to cycle car"
            >
              <span
                className={`font-display font-bold uppercase tracking-wider group-hover:underline ${
                  focusedCarId === 'defender'
                    ? 'text-[#ff1379]'
                    : focusedCarId === 'urus'
                    ? 'text-[#22c55e]'
                    : focusedCarId === 'mclaren'
                    ? 'text-[#ff8000]'
                    : 'text-[#ff2800]'
                }`}
              >
                {focusedCarId === 'defender'
                  ? 'DEFENDER ACTIVE'
                  : focusedCarId === 'urus'
                  ? 'URUS ACTIVE'
                  : focusedCarId === 'mclaren'
                  ? 'MCLAREN 720S ACTIVE'
                  : 'FERRARI LAFERRARI ACTIVE'}
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* =========================================================================
          VEHICLE SPECIFICATIONS OVERLAY MODAL
         ========================================================================= */}
      <AnimatePresence>
        {openCarDetails && (
          <motion.div
            key={openCarDetails}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => {
              if (e.target === e.currentTarget) handleCloseDetails();
            }}
            className="fixed top-20 inset-x-0 bottom-0 z-40 bg-[#050608]/98 backdrop-blur-2xl overflow-y-auto pt-4 pb-6 px-4 sm:px-8 md:px-12 flex flex-col items-center cursor-pointer"
            title="Click background to go back to car section"
          >
            {/* Vehicle SpecsPanel directly centered */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl mx-auto cursor-default flex justify-center"
            >
              <SpecsPanel
                car={
                  openCarDetails === 'defender'
                    ? defenderCar
                    : openCarDetails === 'urus'
                    ? urusCar
                    : openCarDetails === 'mclaren'
                    ? mclarenCar
                    : laFerrariCar
                }
              />
            </div>

            {/* Bottom Return Button - Enlarged & prominent */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-6 mb-4 flex justify-center w-full"
            >
              <button
                onClick={handleCloseDetails}
                className={`group flex items-center gap-3 px-10 sm:px-14 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-display font-black tracking-widest uppercase transition-all duration-300 cursor-pointer transform hover:scale-105 active:scale-95 ${
                  openCarDetails === 'defender'
                    ? 'bg-gradient-to-r from-[#ff1379] to-[#ff2a85] text-white shadow-[0_0_35px_rgba(255,19,121,0.6)] hover:shadow-[0_0_50px_rgba(255,19,121,0.85)]'
                    : openCarDetails === 'urus'
                    ? 'bg-gradient-to-r from-[#22c55e] to-[#4ade80] text-black shadow-[0_0_35px_rgba(34,197,94,0.6)] hover:shadow-[0_0_50px_rgba(34,197,94,0.85)]'
                    : openCarDetails === 'mclaren'
                    ? 'bg-gradient-to-r from-[#ff8000] to-[#f97316] text-black shadow-[0_0_35px_rgba(255,128,0,0.6)] hover:shadow-[0_0_50px_rgba(255,128,0,0.85)]'
                    : 'bg-gradient-to-r from-[#ff2800] to-[#dc2626] text-white shadow-[0_0_35px_rgba(255,40,0,0.6)] hover:shadow-[0_0_50px_rgba(255,40,0,0.85)]'
                }`}
              >
                <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5] group-hover:-translate-y-1 transition-transform" />
                <span>CLICK TO GO BACK TO CAR SECTION</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
