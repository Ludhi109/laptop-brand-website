import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Activity, HardDrive, Monitor, Battery, Landmark, Milestone } from 'lucide-react';

const TECH_SPECS = {
  gaming: {
    name: 'Aetheris RX (Gaming)',
    processor: {
      model: 'Intel Core i9-14900HX',
      clock: '5.8 GHz Turbo',
      cores: '24 Cores / 32 Threads',
      cache: '36MB Smart Cache',
      perf: 98
    },
    gpu: {
      model: 'NVIDIA GeForce RTX 5090',
      vram: '16GB GDDR7',
      cores: '16,384 CUDA Cores',
      clocks: '2.5 GHz Boost',
      perf: 100
    },
    memory: {
      type: '64GB Dual-Channel DDR5',
      speed: '5600 MHz',
      bandwidth: '89.6 GB/s',
      perf: 95
    },
    storage: {
      type: '2TB PCIe Gen5 NVMe SSD',
      read: '14,000 MB/s Read',
      write: '12,000 MB/s Write',
      perf: 96
    },
    display: {
      panel: '18" QHD+ Liquid Nebula display',
      refresh: '360Hz refresh rate / 3ms response',
      color: '100% DCI-P3 Color Gamut',
      brightness: '1100 Nits Peak HDR',
      perf: 97
    },
    battery: {
      capacity: '99.9 Whrs (Max Airline Limit)',
      charging: '330W GaN Rapid Charger',
      duration: 'Up to 6 hours productivity',
      perf: 70
    }
  },
  ultrabook: {
    name: 'Aetheris Air (UltraBook)',
    processor: {
      model: 'Intel Core Ultra 7 155H vPro',
      clock: '4.8 GHz Turbo',
      cores: '16 Cores / 22 Threads',
      cache: '24MB Cache',
      perf: 75
    },
    gpu: {
      model: 'Intel Arc Xe Graphics vPro',
      vram: 'Shared System VRAM',
      cores: '8 Xe Cores',
      clocks: '2.25 GHz',
      perf: 45
    },
    memory: {
      type: '32GB LPDDR5X (Low Power)',
      speed: '7467 MHz',
      bandwidth: '119.4 GB/s',
      perf: 80
    },
    storage: {
      type: '1TB PCIe Gen4 NVMe SSD',
      read: '7,400 MB/s Read',
      write: '6,500 MB/s Write',
      perf: 78
    },
    display: {
      panel: '14" 2.8K Liquid OLED Display',
      refresh: '120Hz refresh rate / 0.2ms',
      color: '100% DCI-P3 / Pantone Validated',
      brightness: '600 Nits HDR Peak',
      perf: 90
    },
    battery: {
      capacity: '75 Whrs High-Density',
      charging: '65W USB-C PD Slim Charger',
      duration: 'Up to 18 hours duration',
      perf: 95
    }
  },
  creator: {
    name: 'Aetheris Studio (Creator)',
    processor: {
      model: 'AMD Ryzen 9 7945HX vPro',
      clock: '5.4 GHz Max Boost',
      cores: '16 Cores / 32 Threads',
      cache: '80MB Cache',
      perf: 92
    },
    gpu: {
      model: 'NVIDIA RTX Studio 4080',
      vram: '12GB GDDR6',
      cores: '7,424 CUDA / Studio Drivers',
      clocks: '2.28 GHz Boost',
      perf: 88
    },
    memory: {
      type: '96GB Dual-Channel DDR5',
      speed: '5200 MHz',
      bandwidth: '83.2 GB/s',
      perf: 99
    },
    storage: {
      type: '4TB NVMe PCIe 5.0 (RAID 0)',
      read: '24,000 MB/s (Combined RAID)',
      write: '20,000 MB/s (Combined RAID)',
      perf: 100
    },
    display: {
      panel: '16" 4K Mini-LED Display Panel',
      refresh: '165Hz / Mini-LED backlit',
      color: '100% Adobe RGB & DCI-P3 gamut',
      brightness: '1600 Nits Peak (1024 Zones)',
      perf: 100
    },
    battery: {
      capacity: '95 Whrs Smart-Chassis',
      charging: '240W Power Adaptor',
      duration: 'Up to 8 hours rendering',
      perf: 78
    }
  },
  business: {
    name: 'Aetheris Pro (Business)',
    processor: {
      model: 'Intel Core Ultra 9 185H',
      clock: '5.1 GHz Turbo',
      cores: '16 Cores / 22 Threads',
      cache: '24MB Smart Cache',
      perf: 84
    },
    gpu: {
      model: 'Intel Arc Graphics (Integrated)',
      vram: 'Dynamic Shared VRAM',
      cores: '8 Intel Xe Cores',
      clocks: '2.3 GHz',
      perf: 48
    },
    memory: {
      type: '32GB LPDDR5 vPro Dedicated',
      speed: '6400 MHz',
      bandwidth: '102.4 GB/s',
      perf: 74
    },
    storage: {
      type: '1TB Self-Encrypting PCIe Gen4',
      read: '7,000 MB/s Read',
      write: '6,000 MB/s Write',
      perf: 72
    },
    display: {
      panel: '15.6" UHD 144Hz Matte Panel',
      refresh: '144Hz refresh rate / Anti-glare',
      color: '100% sRGB Color Accuracy',
      brightness: '500 Nits SDR Premium',
      perf: 76
    },
    battery: {
      capacity: '90 Whrs Enterprise-Grade',
      charging: '100W USB-C Rapid Charger',
      duration: 'Up to 14 hours productivity',
      perf: 88
    }
  }
};

export default function Specs() {
  const [activeModel, setActiveModel] = useState('gaming');

  const specs = TECH_SPECS[activeModel];

  const dashboardItems = [
    {
      id: 'processor',
      title: 'PROCESSOR COMPUTE',
      icon: Cpu,
      color: 'text-brand-blue',
      shadow: 'shadow-glow-blue',
      barColor: 'bg-brand-blue',
      data: specs.processor,
      statName1: 'ARCH:',
      statVal1: specs.processor.model,
      statName2: 'FREQUENCY:',
      statVal2: specs.processor.clock,
      statName3: 'CORES:',
      statVal3: specs.processor.cores,
      statName4: 'CACHE:',
      statVal4: specs.processor.cache,
    },
    {
      id: 'gpu',
      title: 'GRAPHICS ENGINE',
      icon: Zap,
      color: 'text-brand-purple',
      shadow: 'shadow-glow-purple',
      barColor: 'bg-brand-purple',
      data: specs.gpu,
      statName1: 'CHIPSET:',
      statVal1: specs.gpu.model,
      statName2: 'VRAM CAPACITY:',
      statVal2: specs.gpu.vram,
      statName3: 'CORES CONFIG:',
      statVal3: specs.gpu.cores,
      statName4: 'BOOST RATE:',
      statVal4: specs.gpu.clocks,
    },
    {
      id: 'memory',
      title: 'MEMORY SPEEDS',
      icon: Activity,
      color: 'text-brand-blue',
      shadow: 'shadow-glow-blue',
      barColor: 'bg-brand-blue',
      data: specs.memory,
      statName1: 'CAPACITY/TYPE:',
      statVal1: specs.memory.type,
      statName2: 'CLOCK FREQ:',
      statVal2: specs.memory.speed,
      statName3: 'BANDWIDTH:',
      statVal3: specs.memory.bandwidth,
      statName4: 'ARCHITECTURE:',
      statVal4: 'Dual-Channel LPDDR',
    },
    {
      id: 'storage',
      title: 'NVME STORAGE',
      icon: HardDrive,
      color: 'text-brand-purple',
      shadow: 'shadow-glow-purple',
      barColor: 'bg-brand-purple',
      data: specs.storage,
      statName1: 'INTERFACE:',
      statVal1: specs.storage.type,
      statName2: 'READ VELOCITY:',
      statVal2: specs.storage.read,
      statName3: 'WRITE VELOCITY:',
      statVal3: specs.storage.write,
      statName4: 'CONTROLLER:',
      statVal4: 'Apex Neural PCIe 5.0',
    },
    {
      id: 'display',
      title: 'DISPLAY PRECISION',
      icon: Monitor,
      color: 'text-brand-blue',
      shadow: 'shadow-glow-blue',
      barColor: 'bg-brand-blue',
      data: specs.display,
      statName1: 'PANEL TYPE:',
      statVal1: specs.display.panel,
      statName2: 'REFRESH STATE:',
      statVal2: specs.display.refresh,
      statName3: 'COLOR RANGE:',
      statVal3: specs.display.color,
      statName4: 'PEAK INTENSITY:',
      statVal4: specs.display.brightness,
    },
    {
      id: 'battery',
      title: 'POWER DELIVERY',
      icon: Battery,
      color: 'text-brand-purple',
      shadow: 'shadow-glow-purple',
      barColor: 'bg-brand-purple',
      data: specs.battery,
      statName1: 'CAPACITY:',
      statVal1: specs.battery.capacity,
      statName2: 'CHARGER WATT:',
      statVal2: specs.battery.charging,
      statName3: 'DURABILITY:',
      statVal3: specs.battery.duration,
      statName4: 'CELL TYPE:',
      statVal4: 'Lithium-Polymer Apex',
    }
  ];

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
      
      {/* Dynamic Model selector tabs */}
      <div className="flex flex-col items-center gap-6 mb-16 text-center">
        <h1 className="text-3xl md:text-5xl font-black uppercase font-orbitron">
          Telemetry <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue via-brand-accent to-brand-purple">Dashboard</span>
        </h1>
        <p className="text-slate-400 text-xs md:text-sm max-w-xl font-light">
          Monitor absolute structural diagnostics, peak bandwidth arrays, and clock telemetry ratios across Aetheris systems.
        </p>

        {/* Tab Emitters */}
        <div className="flex flex-wrap items-center justify-center gap-2 bg-brand-dark/80 p-1.5 rounded-full border border-white/5 backdrop-blur-md">
          {Object.keys(TECH_SPECS).map((key) => (
            <button
              key={key}
              onClick={() => setActiveModel(key)}
              className={`px-6 py-2 rounded-full font-orbitron text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                activeModel === key
                  ? 'bg-brand-blue text-brand-black shadow-glow-blue scale-105'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {TECH_SPECS[key].name.split(' ')[1]}
            </button>
          ))}
        </div>
      </div>

      {/* 2. TELEMETRY GRID DASHBOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {dashboardItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              layout
              className="glassmorphism p-6 rounded-xl border border-white/10 relative overflow-hidden group flex flex-col justify-between"
            >
              {/* Internal neon ambient spots */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors" />

              <div>
                {/* Header diagnostic line */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${item.color} ${item.shadow}`} />
                    <span className="font-orbitron text-xs font-bold tracking-widest text-white">
                      {item.title}
                    </span>
                  </div>
                  <span className="font-orbitron text-[10px] text-slate-500 tracking-wider">
                    MODULE STATE: ACTIVE
                  </span>
                </div>

                {/* Progress bench gauge */}
                <div className="mb-6 flex flex-col gap-2">
                  <div className="flex justify-between text-[10px] font-orbitron text-slate-400 font-bold tracking-wider">
                    <span>INDEX LEVEL EFFICIENCY:</span>
                    <span className={`${item.color} font-black`}>{item.data.perf}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.data.perf}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className={`h-full ${item.barColor} rounded-full`}
                    />
                  </div>
                </div>

                {/* Technical data table specs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-light">
                  <div className="border border-white/5 rounded p-3 bg-brand-black/30">
                    <span className="font-orbitron text-[9px] text-slate-500 font-bold block mb-1">
                      {item.statName1}
                    </span>
                    <span className="text-white font-semibold block truncate">
                      {item.statVal1}
                    </span>
                  </div>
                  <div className="border border-white/5 rounded p-3 bg-brand-black/30">
                    <span className="font-orbitron text-[9px] text-slate-500 font-bold block mb-1">
                      {item.statName2}
                    </span>
                    <span className="text-white font-semibold block truncate">
                      {item.statVal2}
                    </span>
                  </div>
                  <div className="border border-white/5 rounded p-3 bg-brand-black/30">
                    <span className="font-orbitron text-[9px] text-slate-500 font-bold block mb-1">
                      {item.statName3}
                    </span>
                    <span className="text-white font-semibold block truncate">
                      {item.statVal3}
                    </span>
                  </div>
                  <div className="border border-white/5 rounded p-3 bg-brand-black/30">
                    <span className="font-orbitron text-[9px] text-slate-500 font-bold block mb-1">
                      {item.statName4}
                    </span>
                    <span className="text-white font-semibold block truncate">
                      {item.statVal4}
                    </span>
                  </div>
                </div>
              </div>

            </motion.div>
          );
        })}

      </div>

    </div>
  );
}
