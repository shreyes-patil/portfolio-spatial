import React, { useEffect, useState } from 'react';
import { AppWindow } from 'lucide-react';
import { PROJECTS, SKILL_GROUPS, STATS } from '../../constants';
import type { Stat, Tone } from '../../constants';
import { clockTime, useNow, useReducedMotion } from '../../hooks';

interface WatchViewProps {
  active: boolean;
}

const TONE_TEXT: Record<Tone, string> = {
  orange: 'text-orange-400',
  green: 'text-green-400',
  purple: 'text-purple-300',
  pink: 'text-pink-400',
  blue: 'text-sky-400',
  cyan: 'text-cyan-300',
  yellow: 'text-yellow-300',
};

const TONE_DOT: Record<Tone, string> = {
  orange: 'bg-orange-400',
  green: 'bg-green-400',
  purple: 'bg-purple-300',
  pink: 'bg-pink-400',
  blue: 'bg-sky-400',
  cyan: 'bg-cyan-300',
  yellow: 'bg-yellow-300',
};

const live = PROJECTS.filter((project) => project.status === 'live');
const coming = PROJECTS.filter((project) => project.status === 'coming');

// Counted from PROJECTS, so it changes when ConstantLife goes live.
const APP_STORE: Stat = {
  kicker: 'App Store',
  value: String(live.length),
  unit: live.length === 1 ? 'app live' : 'apps live',
  label: `${live.map((project) => project.shortTitle).join(' and ')}${coming.length ? `; ${coming.map((project) => project.shortTitle).join(', ')} coming` : ''}`,
  tone: 'blue',
  icon: AppWindow,
};

const STACK: Stat[] = [APP_STORE, ...STATS];

const WatchView: React.FC<WatchViewProps> = ({ active }) => {
  const now = useNow();
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!active || paused || reducedMotion) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % STACK.length), 3200);
    return () => window.clearInterval(id);
  }, [active, paused, reducedMotion]);

  const stat = STACK[index];
  const Icon = stat.icon;

  return (
    <div className="relative h-full w-full animate-float-medium">
      {/* Band */}
      <div className="absolute top-0 left-[22%] h-[15%] w-[50%] rounded-t-[30%] bg-linear-to-t from-[#26262a] to-transparent" aria-hidden />
      <div className="absolute bottom-0 left-[22%] h-[15%] w-[50%] rounded-b-[30%] bg-linear-to-b from-[#26262a] to-transparent" aria-hidden />

      {/* Case */}
      <div
        className="absolute top-[12%] right-[6%] bottom-[12%] left-0 bg-[#1b1b1e] p-[3.6%] shadow-[0_0_0_1.5px_#3c3c41,0_26px_60px_rgba(0,0,0,0.6)] ring-1 ring-white/20"
        style={{ borderRadius: '27% / 22%' }}
      >
        {/* Digital Crown and side button */}
        <span
          className="absolute top-[22%] -right-[6.5%] h-[14%] w-[7%] rounded-r-[40%] bg-[repeating-linear-gradient(0deg,#4a4a50_0px,#4a4a50_2px,#2c2c30_2px,#2c2c30_4px)] shadow-[inset_-1px_0_0_rgba(255,255,255,0.15)]"
          aria-hidden
        />
        <span className="absolute top-[46%] -right-[3.5%] h-[19%] w-[3.5%] rounded-r-md bg-[#2c2c30]" aria-hidden />

        {/* Screen */}
        <div className="@container relative h-full w-full overflow-hidden bg-black" style={{ borderRadius: '23% / 18.5%' }}>
          <div className="h-full overflow-y-auto px-[8%] pt-[7%] pb-[14%] no-scrollbar">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-orange-400">Skills</span>
              <span className="text-[13px] font-semibold text-white">{clockTime(now)}</span>
            </div>

            {/* Smart Stack */}
            <button
              type="button"
              onClick={() => setIndex((index + 1) % STACK.length)}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              className="relative mt-2.5 block min-h-[118px] w-full overflow-hidden rounded-[18px] bg-[#1c1c1e] p-3 pr-6 text-left focus-visible:outline-2 focus-visible:outline-white/60"
              aria-label={`${stat.kicker}: ${stat.value}${stat.unit ? ` ${stat.unit}` : ''}. ${stat.label}. Show the next one.`}
            >
              <div key={index} className="animate-fade-in">
                <p className={`flex items-center gap-1 text-[10.5px] font-semibold tracking-wide uppercase ${TONE_TEXT[stat.tone]}`}>
                  <Icon size={11} strokeWidth={2.6} /> {stat.kicker}
                </p>
                <p className="mt-1 flex items-baseline gap-1">
                  <span className={`text-[30px] leading-none font-bold tracking-tight ${TONE_TEXT[stat.tone]}`}>{stat.value}</span>
                  {stat.unit && <span className="text-[13px] font-semibold text-white/70">{stat.unit}</span>}
                </p>
                <p className="mt-1.5 text-[11.5px] leading-snug text-white/70">{stat.label}</p>
              </div>
              <span className="absolute top-1/2 right-2 flex -translate-y-1/2 flex-col gap-[3px]" aria-hidden>
                {STACK.map((item, i) => (
                  <span key={item.kicker} className={`h-1 w-1 rounded-full transition-colors ${i === index ? TONE_DOT[stat.tone] : 'bg-white/20'}`} />
                ))}
              </span>
            </button>

            {/* The stack */}
            {SKILL_GROUPS.map((group) => (
              <section key={group.id} className="mt-4">
                <h3 className="text-[10.5px] font-semibold tracking-wider text-orange-400/90 uppercase">{group.label}</h3>
                <ul className="mt-1.5 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <li key={skill} className="rounded-full bg-white/10 px-2 py-1 text-[11px] leading-none text-white/85">
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatchView;
