'use client';
import InteractiveBiology from './interactive-biology';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen bg-invitro-white overflow-hidden flex flex-col items-center justify-center pt-20">
      {/* Background ambient motion (reduced motion respected in globals.css) */}
      <div className="absolute inset-0 z-0 ambient-bg opacity-30"></div>
      
      {/* Content Layer */}
      <div className="z-10 text-center px-6 max-w-4xl mx-auto mt-8 md:mt-16 mb-12 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-bold text-invitro-charcoal mb-6 tracking-tight">
          Cultivating the Future of <span className="text-invitro-green">Natural Science</span>
        </h1>
        <p className="text-lg md:text-xl text-invitro-sage max-w-2xl mx-auto">
          Pioneering controlled cultivation, nano-formulation, and extraction technology to develop high-value biological materials.
        </p>
      </div>

      {/* Interactive Drag & Drop Area */}
      <div className="z-10 w-full flex-grow relative min-h-[500px]">
        <InteractiveBiology />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 opacity-70 animate-bounce-slow">
        <span className="text-xs text-invitro-charcoal font-semibold tracking-widest uppercase mb-2">Scroll</span>
        <div className="w-[1px] h-8 bg-invitro-charcoal"></div>
      </div>
    </section>
  );
}
