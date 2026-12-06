import React from 'react';
import { DeviceType, NAVIGATION_ITEMS } from '../constants';

interface GlassDockProps {
  activeDevice: DeviceType;
  onSelect: (device: DeviceType) => void;
}

const GlassDock: React.FC<GlassDockProps> = ({ activeDevice, onSelect }) => (
  <nav aria-label="Sections" className="fixed bottom-3 left-1/2 z-[100] -translate-x-1/2 md:bottom-6">
    <div className="relative flex items-center gap-1 rounded-[28px] border border-white/15 bg-white/[0.06] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-2xl md:gap-1.5 md:rounded-[32px] md:p-2">
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-linear-to-b from-white/10 to-transparent opacity-60" />
      {NAVIGATION_ITEMS.map((item) => {
        const active = item.id === activeDevice;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`relative flex h-14 w-[4.4rem] flex-col items-center justify-center gap-1 rounded-[22px] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-2 focus-visible:outline-white/70 md:h-16 md:w-20 md:rounded-[26px] ${
              active ? 'bg-white text-black shadow-[0_0_26px_rgba(255,255,255,0.35)]' : 'text-white/65 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Icon size={20} strokeWidth={active ? 2.4 : 2} />
            <span className="text-[10px] font-semibold tracking-wide md:text-[11px]">{item.label}</span>
          </button>
        );
      })}
    </div>
  </nav>
);

export default GlassDock;
