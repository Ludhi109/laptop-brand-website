import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Sliders, RotateCw, Monitor, Zap, Power } from 'lucide-react';
import Laptop3D from '../components/Laptop3D';

const RGB_PRESETS = [
  { name: 'Cyber Cyan', value: '#00f2fe' },
  { name: 'Void Purple', value: '#7928ca' },
  { name: 'Crimson Pulse', value: '#ff0055' },
  { name: 'Matrix Green', value: '#00ff66' },
  { name: 'Apex Gold', value: '#ffcc00' }
];

export default function Showcase() {
  const [foldAngle, setFoldAngle] = useState(110);
  const [rgbColor, setRgbColor] = useState(RGB_PRESETS[0].value);
  const [autoRotate, setAutoRotate] = useState(true);
  const [rotationSpeed, setRotationSpeed] = useState(0.3);

  const applyPreset = (type) => {
    if (type === 'closed') {
      setFoldAngle(0);
      setAutoRotate(true);
      setRotationSpeed(0.5);
    } else if (type === 'open') {
      setFoldAngle(110);
      setAutoRotate(true);
      setRotationSpeed(0.2);
    } else if (type === 'flat') {
      setFoldAngle(130);
      setAutoRotate(false);
    } else if (type === 'front') {
      setFoldAngle(90);
      setAutoRotate(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] pt-24 pb-12 max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-stretch gap-8">
      
      {/* 1. LEFT SIDE: 3D INTERACTIVE VIEWPORT */}
      <div className="w-full lg:w-2/3 min-h-[400px] lg:min-h-[550px] glassmorphism rounded-xl border border-white/10 relative overflow-hidden flex flex-col">
        
        {/* Interactive Badge Indicator */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-md bg-brand-black/80 border border-white/10">
          <Eye className="w-4 h-4 text-brand-blue animate-pulse" />
          <span className="font-orbitron text-[9px] tracking-wider text-white uppercase">
            3D RENDER INTERACTIVE PLAYGROUND
          </span>
        </div>

        {/* Viewport Info Overlay */}
        <div className="absolute bottom-4 left-4 z-20 hidden md:block">
          <div className="font-orbitron text-[9px] text-slate-500 tracking-widest uppercase flex items-center gap-4">
            <span>DRAG: ROTATE MATRIX</span>
            <span>DOUBLE CLICK: RESET EYE</span>
          </div>
        </div>

        {/* Dynamic 3D Laptop Canvas Container */}
        <div className="flex-grow w-full relative">
          <Laptop3D 
            foldAngle={foldAngle} 
            rgbColor={rgbColor} 
            autoRotate={autoRotate} 
            rotationSpeed={rotationSpeed} 
            interactive={true} 
          />
        </div>

        {/* Floating Preset Presets Overlay Panel */}
        <div className="p-4 border-t border-white/5 bg-brand-black/35 backdrop-blur-sm flex flex-wrap items-center justify-between gap-4 z-20">
          <div className="flex items-center gap-2">
            <span className="font-orbitron text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              CAMERA ANGLE PRESETS:
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => applyPreset('open')}
              className={`px-4 py-1.5 rounded text-[10px] font-orbitron font-semibold tracking-widest border transition-all duration-300 ${
                foldAngle === 110 && autoRotate 
                  ? 'border-brand-blue/50 text-brand-blue bg-brand-blue/10 shadow-glow-blue' 
                  : 'border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              SHOWCASE 110°
            </button>
            <button
              onClick={() => applyPreset('flat')}
              className={`px-4 py-1.5 rounded text-[10px] font-orbitron font-semibold tracking-widest border transition-all duration-300 ${
                foldAngle === 130 && !autoRotate 
                  ? 'border-brand-blue/50 text-brand-blue bg-brand-blue/10 shadow-glow-blue' 
                  : 'border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              FLAT OVERLAY 130°
            </button>
            <button
              onClick={() => applyPreset('front')}
              className={`px-4 py-1.5 rounded text-[10px] font-orbitron font-semibold tracking-widest border transition-all duration-300 ${
                foldAngle === 90 && !autoRotate 
                  ? 'border-brand-blue/50 text-brand-blue bg-brand-blue/10 shadow-glow-blue' 
                  : 'border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              FRONT VIEW 90°
            </button>
            <button
              onClick={() => applyPreset('closed')}
              className={`px-4 py-1.5 rounded text-[10px] font-orbitron font-semibold tracking-widest border transition-all duration-300 ${
                foldAngle === 0 
                  ? 'border-brand-blue/50 text-brand-blue bg-brand-blue/10 shadow-glow-blue' 
                  : 'border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              STEALTH CLOSED 0°
            </button>
          </div>
        </div>

      </div>

      {/* 2. RIGHT SIDE: HIGH-TECH CONFIGURATOR OPTIONS PANEL */}
      <div className="w-full lg:w-1/3 flex flex-col gap-6">
        
        {/* Title glassmorphic panel */}
        <div className="glassmorphism rounded-xl border border-white/10 p-6 flex flex-col gap-2">
          <h2 className="text-xl font-bold uppercase font-orbitron tracking-wider text-white">
            Apex Workshop
          </h2>
          <p className="text-slate-400 text-xs font-light leading-relaxed">
            Manipulate structural composite hinges, toggle full-spectrum light emitters, and analyze structural performance parameters in absolute real-time.
          </p>
        </div>

        {/* Main interactive controls panel */}
        <div className="glassmorphism rounded-xl border border-white/10 p-6 flex flex-col gap-6 flex-grow">
          
          <div className="flex items-center gap-2 border-b border-white/5 pb-4">
            <Sliders className="w-5 h-5 text-brand-blue" />
            <h3 className="font-orbitron text-sm font-bold uppercase tracking-wider text-white">
              CONTROL MODULES
            </h3>
          </div>

          {/* Slider 1: Hinge Angle Slider */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-orbitron font-semibold text-slate-300">
              <span className="tracking-wide">HINGE ANGLE:</span>
              <span className="text-brand-blue font-bold">{foldAngle}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="135"
              value={foldAngle}
              onChange={(e) => setFoldAngle(parseInt(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-blue"
            />
            <div className="flex justify-between text-[8px] font-orbitron text-slate-600">
              <span>0° (STEALTH CLOSED)</span>
              <span>135° (MAX FLARE)</span>
            </div>
          </div>

          {/* Control 2: Custom Emitter Color Presets */}
          <div className="flex flex-col gap-3">
            <span className="font-orbitron text-xs font-semibold text-slate-300 tracking-wide">
              EMITTER MATRIX RGB:
            </span>
            <div className="grid grid-cols-5 gap-2">
              {RGB_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => setRgbColor(preset.value)}
                  className={`w-full aspect-square rounded-md border flex items-center justify-center transition-all duration-300 ${
                    rgbColor === preset.value
                      ? 'border-white scale-105 shadow-md'
                      : 'border-white/5 hover:border-white/20'
                  }`}
                  style={{
                    backgroundColor: preset.value,
                    boxShadow: rgbColor === preset.value ? `0 0 10px ${preset.value}` : 'none'
                  }}
                  title={preset.name}
                />
              ))}
            </div>
          </div>

          {/* Control 3: Auto Rotation Settings */}
          <div className="flex flex-col gap-4 border-t border-white/5 pt-6">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RotateCw className="w-4 h-4 text-slate-400" />
                <span className="font-orbitron text-xs text-slate-300 tracking-wide">
                  ORBITAL AUTO-ROTATION
                </span>
              </div>
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className={`w-10 h-5 rounded-full p-[2px] transition-colors duration-300 focus:outline-none ${
                  autoRotate ? 'bg-brand-blue' : 'bg-white/10'
                }`}
              >
                <div 
                  className={`w-4 h-4 rounded-full bg-brand-black transition-transform duration-300 ${
                    autoRotate ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {autoRotate && (
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-[10px] font-orbitron text-slate-500">
                  <span>VELOCITY SPEED:</span>
                  <span>{Math.round(rotationSpeed * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="1.5"
                  step="0.05"
                  value={rotationSpeed}
                  onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                />
              </div>
            )}

          </div>

          {/* Real-time telemetry data overlay */}
          <div className="border border-white/5 rounded-lg bg-black/40 p-4 mt-auto">
            <div className="flex items-center gap-1.5 mb-3 text-[10px] font-orbitron font-bold tracking-widest text-brand-blue">
              <Zap className="w-3.5 h-3.5" />
              <span>LIVE TELEMETRY STREAM</span>
            </div>
            <div className="flex flex-col gap-2 text-[10px] font-orbitron font-light text-slate-400">
              <div className="flex justify-between">
                <span>GPU CORE:</span>
                <span className="text-white font-semibold">1980 MHz</span>
              </div>
              <div className="flex justify-between">
                <span>THERMALS BASE:</span>
                <span className="text-white font-semibold">39°C</span>
              </div>
              <div className="flex justify-between">
                <span>FAN VELOCITY:</span>
                <span className="text-white font-semibold">4100 RPM</span>
              </div>
              <div className="flex justify-between">
                <span>RGB FREQ:</span>
                <span className="text-white font-semibold">60 Hz</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
