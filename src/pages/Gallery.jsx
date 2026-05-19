import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, ZoomIn, Image, Maximize2 } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    id: 1,
    title: 'Aetheris RX Chassis',
    category: 'PRODUCT SHOT',
    url: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=600',
    telemetry: 'LENS: 50MM F/1.2 | ISO: 100 | EXP: 1/125s',
    aspect: 'aspect-video'
  },
  {
    id: 2,
    title: 'Brushed Carbon hinge',
    category: 'MACRO DETAIL',
    url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=600',
    telemetry: 'LENS: 90MM F/2.8 MACRO | ISO: 200 | EXP: 1/80s',
    aspect: 'aspect-square'
  },
  {
    id: 3,
    title: 'Void RGB Mech deck',
    category: 'LIGHT EMITTER',
    url: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=600',
    telemetry: 'LENS: 35MM F/1.4 | ISO: 400 | EXP: 1/200s',
    aspect: 'aspect-video'
  },
  {
    id: 4,
    title: 'Aetheris Developer Desk',
    category: 'SETUPS',
    url: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?q=80&w=600',
    telemetry: 'LENS: 24MM F/4 | ISO: 320 | EXP: 1/60s',
    aspect: 'aspect-square'
  },
  {
    id: 5,
    title: 'AI Processing wafer',
    category: 'TELEMETRY CHIP',
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600',
    telemetry: 'LENS: 105MM F/2.8 MACRO | ISO: 50 | EXP: 1/15s',
    aspect: 'aspect-video'
  },
  {
    id: 6,
    title: 'Volumetric Lasing test',
    category: 'LABORATORY',
    url: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?q=80&w=600',
    telemetry: 'LENS: 85MM F/1.8 | ISO: 800 | EXP: 1/250s',
    aspect: 'aspect-square'
  }
];

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
      
      {/* Header text */}
      <div className="text-center mb-16 relative">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/30 w-fit mb-4"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-purple animate-ping" />
          <span className="font-orbitron text-[9px] tracking-[0.25em] text-brand-purple font-bold uppercase">
            AETHERIS RENDER STREAMS
          </span>
        </motion.div>
        <h1 className="text-3xl md:text-5xl font-black uppercase font-orbitron mb-4">
          Visual <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-brand-purple">Archives</span>
        </h1>
        <p className="text-slate-400 text-xs md:text-sm max-w-xl mx-auto font-light leading-relaxed">
          High-resolution engineering renders, thermal diagnostic capture, and premium client workstation integrations.
        </p>
      </div>

      {/* 1. MASONRY GRID LAYOUT */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {GALLERY_IMAGES.map((img) => (
          <motion.div
            key={img.id}
            onClick={() => setSelectedImg(img)}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`break-inside-avoid relative rounded-xl overflow-hidden cursor-pointer group border border-white/5 bg-brand-card hover:border-brand-blue/30 transition-all duration-300 ${img.aspect}`}
          >
            {/* Image display */}
            <img 
              src={img.url} 
              alt={img.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
              loading="lazy"
            />

            {/* Glowing overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

            {/* Hover visual details */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 bg-brand-black/30 backdrop-blur-[2px]">
              
              {/* Category indicator */}
              <div className="flex justify-between items-start">
                <span className="px-2.5 py-0.5 rounded-full border border-brand-blue/30 bg-brand-blue/10 text-brand-blue font-orbitron text-[8px] font-bold tracking-widest uppercase">
                  {img.category}
                </span>
                <ZoomIn className="w-5 h-5 text-brand-blue" />
              </div>

              {/* Title & telemetry */}
              <div>
                <h3 className="font-orbitron text-sm font-bold uppercase tracking-wider text-white mb-1">
                  {img.title}
                </h3>
                <span className="text-[8px] font-orbitron text-slate-400 font-semibold tracking-widest block">
                  {img.telemetry}
                </span>
              </div>

            </div>

          </motion.div>
        ))}
      </div>

      {/* 2. FULLSCREEN INTERACTIVE PREVIEW LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 bg-brand-black/95 backdrop-blur-md z-50 flex items-center justify-center p-6"
          >
            {/* Soft background volumetric spot */}
            <div className="absolute w-[400px] h-[400px] bg-brand-blue/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Lightbox Container Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()} // Prevent close on clicking container
              className="relative w-full max-w-4xl bg-brand-dark/90 rounded-2xl border border-white/10 overflow-hidden shadow-2xl flex flex-col md:flex-row items-stretch"
            >
              
              {/* Left Column: Huge High-fidelity Image */}
              <div className="w-full md:w-2/3 max-h-[500px] relative overflow-hidden bg-black flex items-center justify-center">
                <img 
                  src={selectedImg.url} 
                  alt={selectedImg.title} 
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Right Column: High-tech Telemetry panel */}
              <div className="w-full md:w-1/3 p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 bg-brand-black/40">
                
                {/* Header close */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Maximize2 className="w-4 h-4 text-brand-blue" />
                    <span className="font-orbitron text-[9px] text-slate-500 font-bold tracking-widest uppercase">
                      TELEMETRY DATA
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedImg(null)}
                    className="p-1 rounded bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Details */}
                <div className="flex-grow flex flex-col gap-6 text-left">
                  
                  <div>
                    <span className="font-orbitron text-[8px] tracking-widest text-brand-blue font-bold block mb-1">
                      IMAGE SERIES REFERENCE
                    </span>
                    <h2 className="font-orbitron text-lg font-bold text-white uppercase leading-tight">
                      {selectedImg.title}
                    </h2>
                  </div>

                  <div>
                    <span className="font-orbitron text-[8px] tracking-widest text-slate-500 font-bold block mb-2">
                      EXPOSURE COEFFICIENTS
                    </span>
                    <div className="flex flex-col gap-2 font-orbitron text-[10px] text-slate-300 font-light border border-white/5 rounded p-3 bg-brand-black/20">
                      <div className="flex justify-between">
                        <span>LENS RANGE:</span>
                        <span className="text-white font-semibold">{selectedImg.telemetry.split('|')[0].split(':')[1]}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ISO VALUE:</span>
                        <span className="text-white font-semibold">{selectedImg.telemetry.split('|')[1].split(':')[1]}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>SHUTTER SPD:</span>
                        <span className="text-white font-semibold">{selectedImg.telemetry.split('|')[2].split(':')[1]}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 leading-relaxed font-light mt-auto">
                    Approved for global broadcasting. Telemetry index logged in Aetheris Labs servers. System active.
                  </div>

                </div>

                {/* Checkout CTA */}
                <button
                  onClick={() => setSelectedImg(null)}
                  className="w-full mt-6 py-3 rounded bg-white/5 hover:bg-brand-blue/15 text-white hover:text-brand-blue border border-white/10 hover:border-brand-blue/30 font-orbitron text-[10px] font-bold tracking-widest uppercase transition-all duration-300"
                >
                  CLOSE PREVIEW
                </button>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
