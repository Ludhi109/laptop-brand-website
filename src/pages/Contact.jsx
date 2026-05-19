import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Cpu, Disc, Satellite } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
      
      {/* Header Info */}
      <div className="text-center mb-16 relative">
        <h1 className="text-3xl md:text-5xl font-black uppercase font-orbitron mb-4">
          Establish <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue via-brand-accent to-brand-purple">Contact</span>
        </h1>
        <p className="text-slate-400 text-xs md:text-sm max-w-xl mx-auto font-light leading-relaxed">
          Establish secure transmission channels with our central arrays. Our coordinate grids are online.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        
        {/* LEFT COLUMN: CONTACT CARD & CYBER GRID MAP */}
        <div className="flex flex-col gap-8 text-left">
          
          {/* Contact Details Card */}
          <div className="glassmorphism p-6 rounded-xl border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-6">
              <Cpu className="w-5 h-5 text-brand-blue shadow-glow-blue" />
              <h3 className="font-orbitron text-xs font-bold uppercase tracking-wider text-white">
                CENTRAL OFFICE COORDINATES
              </h3>
            </div>

            <div className="flex flex-col gap-5 text-xs md:text-sm font-light">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <div>
                  <span className="font-orbitron text-[10px] text-slate-500 font-bold block mb-1">HQ PHYSICAL ADDRESS:</span>
                  <span className="text-slate-200">Suite 880, Cyber Tower Grid, Silicon Valley, CA 94025</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <div>
                  <span className="font-orbitron text-[10px] text-slate-500 font-bold block mb-1">TRANSMISSION FREQUENCY:</span>
                  <span className="text-slate-200">+1 (800) AETHERIS / +1 (800) 238-4374</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <div>
                  <span className="font-orbitron text-[10px] text-slate-500 font-bold block mb-1">INQUIRY INGESTION MAIL:</span>
                  <span className="text-slate-200">telemetry@aetheris-labs.com</span>
                </div>
              </div>
            </div>

          </div>

          {/* Futuristic Cyber Monochrome Grid Radar SVG Map Mockup */}
          <div className="glassmorphism p-6 rounded-xl border border-white/10 relative overflow-hidden flex flex-col gap-4">
            
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <Satellite className="w-4 h-4 text-brand-purple shadow-glow-purple" />
                <span className="font-orbitron text-xs font-bold text-white tracking-widest">
                  GLOBAL NETWORK TRANSPONDERS
                </span>
              </div>
              <span className="font-orbitron text-[8px] text-slate-500 animate-pulse">GRID SYSTEM: ONLINE</span>
            </div>

            {/* SVG Radar Map Mockup */}
            <div className="w-full aspect-video bg-black/60 border border-white/5 rounded relative overflow-hidden flex items-center justify-center">
              <svg className="w-full h-full text-slate-700 opacity-60" viewBox="0 0 400 220" fill="none">
                
                {/* Horizontal and vertical coordinate grid lines */}
                <path d="M 0 55 L 400 55 M 0 110 L 400 110 M 0 165 L 400 165" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                <path d="M 100 0 L 100 220 M 200 0 L 200 220 M 300 0 L 300 220" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                
                {/* Pulsing Concentric Radar circles in Taipei HQ location (x=270, y=90) */}
                <circle cx="270" cy="90" r="10" stroke="rgba(0, 242, 254, 0.4)" strokeWidth="0.5" />
                <circle cx="270" cy="90" r="30" stroke="rgba(0, 242, 254, 0.2)" strokeWidth="0.5" />
                <circle cx="270" cy="90" r="50" stroke="rgba(0, 242, 254, 0.08)" strokeWidth="0.5" />
                
                {/* Network nodes coordinates lines */}
                <path d="M 80 120 L 270 90 M 270 90 L 340 70 M 80 120 L 340 70" stroke="rgba(121,40,202,0.2)" strokeWidth="1" strokeDasharray="3,3" />

                {/* Cyber coordinates nodes */}
                {/* Node 1: Silicon Valley */}
                <circle cx="80" cy="120" r="3" fill="#7928ca" />
                
                {/* Node 2: Taipei HQ */}
                <circle cx="270" cy="90" r="4.5" fill="#00f2fe" />
                
                {/* Node 3: Tokyo Design Lab */}
                <circle cx="340" cy="70" r="3" fill="#7928ca" />

              </svg>

              {/* Glowing Absolute Labels over Map coordinate points */}
              <div className="absolute top-[52%] left-[17%] font-orbitron text-[7px] text-brand-purple font-bold tracking-widest">
                SV NODE LAB
              </div>
              <div className="absolute top-[37%] left-[64%] font-orbitron text-[8px] text-brand-blue font-black tracking-widest animate-pulse">
                • TAIPEI HQ
              </div>
              <div className="absolute top-[28%] left-[81%] font-orbitron text-[7px] text-brand-purple font-bold tracking-widest">
                TOKYO NODE
              </div>

            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: HIGH-TECH INGESTION EMAIL FORM */}
        <div className="glassmorphism rounded-xl border border-white/10 p-8 flex flex-col justify-between">
          
          <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-6">
            <Mail className="w-5 h-5 text-brand-blue shadow-glow-blue" />
            <h3 className="font-orbitron text-xs font-bold uppercase tracking-wider text-white">
              DISPATCH SECURE SECURE INQUIRY
            </h3>
          </div>

          <form onSubmit={handleFormSubmit} className="flex flex-col gap-5 text-xs font-light text-left">
            
            <div className="flex flex-col gap-1">
              <label className="font-orbitron text-[9px] text-slate-500 font-bold tracking-wider uppercase">CLIENT NAME</label>
              <input 
                type="text" 
                name="name"
                placeholder="John Doe" 
                value={formData.name}
                onChange={handleInputChange}
                className="bg-brand-black border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-brand-blue/50" 
                required 
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-orbitron text-[9px] text-slate-500 font-bold tracking-wider uppercase">CLIENT DIGITAL MAIL</label>
              <input 
                type="email" 
                name="email"
                placeholder="john@domain.com" 
                value={formData.email}
                onChange={handleInputChange}
                className="bg-brand-black border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-brand-blue/50" 
                required 
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-orbitron text-[9px] text-slate-500 font-bold tracking-wider uppercase">SUBJECT SEGMENT</label>
              <input 
                type="text" 
                name="subject"
                placeholder="Corporate acquisition..." 
                value={formData.subject}
                onChange={handleInputChange}
                className="bg-brand-black border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-brand-blue/50" 
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-orbitron text-[9px] text-slate-500 font-bold tracking-wider uppercase">MESSAGE CONTENTS</label>
              <textarea 
                name="message"
                placeholder="Transmit message contents..." 
                rows="4" 
                value={formData.message}
                onChange={handleInputChange}
                className="bg-brand-black border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-brand-blue/50 resize-none leading-relaxed" 
                required 
              />
            </div>

            <div className="relative mt-2">
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-brand-blue to-brand-accent text-brand-black font-orbitron text-xs font-black tracking-widest uppercase hover:shadow-glow-blue active:scale-95 transition-all duration-300 rounded flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                DISPATCH SECURE TRANSMISSION
              </button>
              
              {submitted && (
                <span className="absolute left-0 bottom-[-24px] text-[10px] text-brand-blue font-orbitron animate-pulse">
                  TRANSMISSION RECEIVED BY TELEMETRY GRID. ENCRYPTED CODES LOGGED.
                </span>
              )}
            </div>

          </form>

        </div>

      </div>

    </div>
  );
}
