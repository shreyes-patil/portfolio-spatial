import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BatteryFull, Briefcase, ChevronLeft, GraduationCap, Star, Wifi } from 'lucide-react';
import { DeviceType, TIMELINE, projectById } from '../../constants';
import type { NavigateTarget, TimelineEntry, TimelineKind } from '../../constants';
import { clockTime, useNow } from '../../hooks';

interface IPadViewProps {
  active: boolean;
  onNavigate: (target: NavigateTarget) => void;
}

const KIND: Record<TimelineKind, { label: string; dot: string; text: string; icon: typeof Briefcase }> = {
  role: { label: 'Role', dot: 'bg-pink-400', text: 'text-pink-300', icon: Briefcase },
  education: { label: 'Education', dot: 'bg-sky-400', text: 'text-sky-300', icon: GraduationCap },
  milestone: { label: 'Milestone', dot: 'bg-amber-300', text: 'text-amber-200', icon: Star },
};

const IPadView: React.FC<IPadViewProps> = ({ active, onNavigate }) => {
  const now = useNow();
  const [selectedId, setSelectedId] = useState(TIMELINE[0].id);
  const [showDetail, setShowDetail] = useState(false); // narrow layout only: list → detail
  const detailRef = useRef<HTMLDivElement>(null);
  const selected = TIMELINE.find((entry) => entry.id === selectedId) ?? TIMELINE[0];

  useEffect(() => {
    detailRef.current?.scrollTo(0, 0);
  }, [selectedId]);

  const select = (entry: TimelineEntry) => {
    setSelectedId(entry.id);
    setShowDetail(true);
  };

  const openProject = (id: string) => onNavigate({ device: DeviceType.IPHONE, project: id });

  const kind = KIND[selected.kind];
  const KindIcon = kind.icon;

  return (
    <div className="relative h-full w-full animate-float-slow">
      <div className="absolute inset-0 rounded-[34px] bg-[#1a1a1d] p-[14px] shadow-[0_0_0_1.5px_#3a3a3f,0_30px_70px_rgba(0,0,0,0.6)] ring-1 ring-white/20">
        <span className="absolute top-1/2 left-[5px] h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#2a2a2f]" aria-hidden />
        <div className="@container relative flex h-full w-full flex-col overflow-hidden rounded-[22px] bg-[#0f0f12] text-white">
          {/* Status bar */}
          <div className="flex h-7 shrink-0 items-center justify-between px-5 text-[12px] font-semibold text-white/85 select-none" aria-hidden>
            <span>
              {clockTime(now)} <span className="font-medium text-white/60">{now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Wifi size={13} strokeWidth={2.6} />
              <BatteryFull size={18} />
            </span>
          </div>

          <div className="flex min-h-0 flex-1">
            {/* Sidebar: the timeline */}
            <nav
              aria-label="Timeline"
              className={`min-h-0 flex-col border-white/10 bg-[#141418] @min-[560px]:flex @min-[560px]:w-[37%] @min-[560px]:max-w-[330px] @min-[560px]:shrink-0 @min-[560px]:border-r ${
                showDetail ? 'hidden' : 'flex w-full'
              }`}
            >
              <div className="shrink-0 px-5 pt-3 pb-2">
                <h2 className="bg-linear-to-r from-pink-300 to-violet-300 bg-clip-text text-[28px] leading-tight font-bold text-transparent">Experience</h2>
                <p className="text-[12px] text-white/45">Newest first · pick a chapter</p>
              </div>
              <ol className="relative min-h-0 flex-1 overflow-y-auto px-3 pt-1 pb-6 glass-scroll">
                <span className="absolute top-3 bottom-6 left-[74.5px] w-px bg-white/10" aria-hidden />
                {TIMELINE.map((entry) => {
                  const on = entry.id === selected.id;
                  const meta = KIND[entry.kind];
                  return (
                    <li key={entry.id}>
                      <button
                        type="button"
                        onClick={() => select(entry)}
                        aria-current={on ? 'true' : undefined}
                        className={`relative flex w-full items-start gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors ${
                          on ? 'bg-pink-500/15 ring-1 ring-pink-300/25' : 'hover:bg-white/5'
                        }`}
                      >
                        <span className="w-9 shrink-0 pt-px text-[11px] font-semibold text-white/45 tabular-nums">{entry.year}</span>
                        <span className={`relative z-10 mt-1 h-2.5 w-2.5 shrink-0 rounded-full ring-4 ring-[#141418] ${meta.dot}`} />
                        <span className="min-w-0">
                          <span className="block text-[13px] leading-snug font-semibold text-white">{entry.title}</span>
                          <span className="block truncate text-[12px] text-white/50">{entry.org}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            {/* Detail */}
            <div ref={detailRef} className={`min-h-0 flex-1 overflow-y-auto px-6 pt-3 pb-10 glass-scroll @min-[560px]:block ${showDetail ? 'block' : 'hidden'}`}>
              <button
                type="button"
                onClick={() => setShowDetail(false)}
                className="-ml-1.5 mb-2 flex items-center gap-0.5 text-[14px] font-medium text-pink-300 @min-[560px]:hidden"
              >
                <ChevronLeft size={18} /> Experience
              </button>

              <p className={`flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase ${kind.text}`}>
                <KindIcon size={12} /> {kind.label} · {selected.period}
              </p>
              <h3 className="mt-1.5 text-[24px] leading-tight font-bold">{selected.title}</h3>
              <p className={`mt-1 text-[15px] font-medium ${kind.text}`}>{selected.org}</p>
              {selected.location && <p className="mt-0.5 text-[13px] text-white/45">{selected.location}</p>}
              {selected.summary && <p className="mt-4 max-w-[62ch] text-[14.5px] leading-relaxed text-white/75">{selected.summary}</p>}

              {selected.milestones && (
                <section className="mt-6">
                  <h4 className="text-[12px] font-semibold tracking-[0.14em] text-white/45 uppercase">2026, month by month</h4>
                  <ol className="relative mt-3 space-y-4 border-l border-white/10 pl-5">
                    {selected.milestones.map((milestone) => (
                      <li key={milestone.title} className="relative">
                        <span className="absolute top-1.5 -left-[25px] h-2.5 w-2.5 rounded-full bg-amber-300 ring-4 ring-[#0f0f12]" aria-hidden />
                        <p className="text-[11px] font-semibold tracking-wider text-amber-200/90 uppercase">{milestone.date}</p>
                        <p className="text-[14.5px] font-semibold text-white">{milestone.title}</p>
                        <p className="mt-0.5 max-w-[62ch] text-[13.5px] leading-relaxed text-white/65">{milestone.detail}</p>
                        {milestone.project && (
                          <button
                            type="button"
                            onClick={() => openProject(milestone.project!)}
                            className="mt-1 inline-flex items-center gap-1 text-[13px] font-semibold text-sky-300 hover:text-sky-200"
                          >
                            See it on the iPhone <ArrowUpRight size={14} />
                          </button>
                        )}
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {selected.details && (
                <section className="mt-7">
                  <h4 className="text-[12px] font-semibold tracking-[0.14em] text-white/45 uppercase">Highlights</h4>
                  <ul className="mt-3 space-y-2.5">
                    {selected.details.map((detail) => (
                      <li key={detail} className="flex max-w-[66ch] gap-3 text-[14px] leading-relaxed text-white/80">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-pink-400/70" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {selected.projects && (
                <section className="mt-6">
                  <h4 className="text-[12px] font-semibold tracking-[0.14em] text-white/45 uppercase">
                    {selected.kind === 'education' ? 'Projects from this time' : 'On the iPhone'}
                  </h4>
                  <div className="mt-3 grid gap-2 @min-[480px]:grid-cols-2">
                    {selected.projects.map((id) => {
                      const project = projectById(id);
                      if (!project) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => openProject(id)}
                          className="flex items-center gap-3 rounded-xl bg-white/[0.05] p-3 text-left ring-1 ring-white/5 transition-colors hover:bg-white/10"
                        >
                          {project.icon ? (
                            <img src={project.icon} alt="" className="h-10 w-10 shrink-0 rounded-[10px] object-cover" loading="lazy" />
                          ) : (
                            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] font-bold ${project.gradient}`}>{project.title.charAt(0)}</span>
                          )}
                          <span className="min-w-0">
                            <span className="block truncate text-[13.5px] font-semibold">{project.title}</span>
                            <span className="block truncate text-[12px] text-white/50">{project.subtitle}</span>
                          </span>
                          <ArrowUpRight size={15} className="ml-auto shrink-0 text-white/40" />
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-1.5 left-1/2 h-[5px] w-32 -translate-x-1/2 rounded-full bg-white/35" aria-hidden />
        </div>
      </div>
    </div>
  );
};

export default IPadView;
