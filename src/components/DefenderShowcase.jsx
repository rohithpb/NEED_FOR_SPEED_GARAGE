import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Play, Pause, RotateCw, AlertCircle } from 'lucide-react';
import { SpecsPanel } from './SpecsPanel';

export const DefenderShowcase = ({ car }) => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [autoplayFailed, setAutoplayFailed] = useState(false);
  const [showControlsHint, setShowControlsHint] = useState(false);

  // Scroll animations
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  // Restrained parallax for background glow only (car itself remains completely stable)
  const bgGlowY = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.4, 1, 1, 0.4]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldReduceMotion) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setAutoplayFailed(false);
        })
        .catch((error) => {
          console.warn('Autoplay prevented by browser:', error);
          setAutoplayFailed(true);
          setIsPlaying(false);
        });
    }
  }, [shouldReduceMotion]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video
        .play()
        .then(() => {
          setIsPlaying(true);
          setAutoplayFailed(false);
        })
        .catch((err) => {
          console.warn('Manual play failed:', err);
        });
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <motion.section
      id="showcase"
      ref={sectionRef}
      style={{ opacity: shouldReduceMotion ? 1 : sectionOpacity }}
      className="relative min-h-screen w-full bg-[#050608] py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-16 flex flex-col justify-center items-center border-t border-b border-white/5"
    >
      {/* Background Ambience */}
      <motion.div
        style={{ y: shouldReduceMotion ? 0 : bgGlowY }}
        className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
      >
        <div className="w-[600px] h-[380px] rounded-full bg-[#ff1379]/10 blur-[120px]" />
      </motion.div>

      {/* Main Container - Exactly Centered & Symmetrical Columns */}
      <div className="relative z-10 w-full max-w-6xl xl:max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center justify-items-center">
        {/* Left Column: Car Video Presentation (Symmetrical max-w-xl) */}
        <div className="w-full max-w-xl mx-auto flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-full relative group"
            onMouseEnter={() => setShowControlsHint(true)}
            onMouseLeave={() => setShowControlsHint(false)}
          >
            {/* Studio Stage Frame */}
            <div className="relative w-full rounded-lg overflow-hidden bg-black border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
              {/* Top Studio Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#090b10] border-b border-white/10 text-xs font-display tracking-widest text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff1379] shadow-[0_0_8px_#ff1379] animate-pulse" />
                  <span className="text-white font-bold uppercase tracking-[0.2em]">
                    360° ROTATION // DEFENDER OCTA
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono text-gray-400 text-[11px]">
                  <span className="text-[#00e5ff] font-semibold">4K MASTER</span>
                </div>
              </div>

              {/* Video Presentation Stage */}
              <div
                onClick={togglePlayback}
                className="relative w-full aspect-video bg-black cursor-pointer flex items-center justify-center select-none"
                title="Click to Play / Pause Rotation"
              >
                <video
                  ref={videoRef}
                  playsInline
                  autoPlay
                  muted
                  loop
                  poster={car.image}
                  onLoadedData={() => setVideoLoaded(true)}
                  className="w-full h-full object-contain bg-black pointer-events-none"
                >
                  <source src={car.videoWebm} type="video/webm" />
                  <source src={car.video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Autoplay blocked fallback OR manual paused overlay */}
                {(!isPlaying || autoplayFailed) && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center z-20 p-4"
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePlayback();
                      }}
                      className="group/btn flex items-center gap-3 px-6 py-3 bg-[#ff1379] text-white rounded font-display font-bold italic tracking-widest uppercase shadow-[0_0_25px_rgba(255,19,121,0.6)] hover:bg-[#ff2a85] transition-all transform hover:scale-105 cursor-pointer"
                    >
                      <Play className="w-5 h-5 fill-white" />
                      <span>{autoplayFailed ? 'START 360 ROTATION' : 'RESUME ROTATION'}</span>
                    </button>
                    {autoplayFailed && (
                      <p className="mt-3 text-xs font-mono text-gray-300 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-[#ff1379]" />
                        Click to start video playback
                      </p>
                    )}
                  </motion.div>
                )}

                {/* Subtle Hover Play/Pause Mini Pill */}
                {isPlaying && showControlsHint && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-4 right-4 z-20 px-3 py-1 bg-black/85 border border-white/20 rounded text-[11px] font-display uppercase tracking-widest text-gray-200 flex items-center gap-1.5 pointer-events-none"
                  >
                    <Pause className="w-3 h-3 text-[#ff1379]" />
                    <span>CLICK TO PAUSE</span>
                  </motion.div>
                )}

                {/* Subtle 360 Badge in top-left */}
                <div className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-black/80 border border-white/10 rounded backdrop-blur-md flex items-center gap-2 pointer-events-none">
                  <RotateCw className="w-3.5 h-3.5 text-[#ff1379] animate-spin" style={{ animationDuration: '8s' }} />
                  <span className="text-[10px] font-display font-bold tracking-widest text-gray-200 uppercase">
                    360° VIEW
                  </span>
                </div>
              </div>

              {/* Bottom Stage Telemetry Footer */}
              <div className="px-4 py-2.5 bg-[#090b10] border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="flex items-center gap-2 text-gray-300 font-semibold">
                  <span className="w-1.5 h-1.5 bg-[#00e5ff] rounded-full"></span>
                  LAND ROVER DEFENDER OCTA (P635)
                </span>
                <span className="text-[#ff1379] font-bold">626 HP • V8 MHEV</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Technical Specifications Panel (Symmetrical max-w-xl) */}
        <div className="w-full max-w-xl mx-auto flex flex-col justify-center">
          <SpecsPanel car={car} />
        </div>
      </div>
    </motion.section>
  );
};
