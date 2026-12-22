import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AppWindow, BatteryFull, Gamepad2, Globe, Layers, Play, Search, Signal, Smartphone, Wifi, X } from 'lucide-react';
import { PROJECTS, projectById } from '../../constants';
import type { Project } from '../../constants';
import DemoVideo from '../DemoVideo';
import { clockTime, useNow, useReducedMotion } from '../../hooks';

interface IPhoneViewProps {
  active: boolean;
  openProject: string | null;
  onOpenProject: (id: string | null) => void;
}

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

/** 'from': drawn over its card, about to expand. 'open': full screen. 'closing': shrinking back. */
type Phase = 'from' | 'open' | 'closing';

const DURATION = 440;
const EASE = 'cubic-bezier(0.2, 0.85, 0.25, 1)';

// Corner radii as percentages, so the frame keeps its shape at any size.
const FRAME_RADIUS = '15.9% / 7.6%';
const SCREEN_RADIUS = '13.6% / 6.3%';

const AppIcon: React.FC<{ project: Project; className?: string }> = ({ project, className = 'h-11 w-11 rounded-[10px]' }) =>
  project.icon ? (
    <img src={project.icon} alt="" className={`${className} shrink-0 object-cover ring-1 ring-white/10`} loading="lazy" />
  ) : (
    <div className={`${className} ${project.gradient} flex shrink-0 items-center justify-center font-bold text-white ring-1 ring-white/10`}>
      {project.title.charAt(0)}
    </div>
  );

const GetButton: React.FC<{ project: Project; solid?: boolean }> = ({ project, solid = false }) => {
  const base = `relative z-20 shrink-0 rounded-full px-4 py-1.5 text-[12px] font-bold tracking-wide uppercase`;
  if (project.status === 'coming' && project.site) {
    // On the web already, coming to the App Store: open the web app.
    return (
      <a
        href={project.site.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => event.stopPropagation()}
        className={`${base} transition-colors ${solid ? 'bg-[#0a84ff] text-white hover:bg-[#3d9bff]' : 'bg-white/12 text-[#0a84ff] hover:bg-white/20'}`}
        aria-label={`Open ${project.title} on the web`}
      >
        Open
      </a>
    );
  }
  if (project.status === 'coming') return <span className={`${base} bg-white/10 text-white/50`}>Soon</span>;
  if (!project.link && project.site) {
    return (
      <a
        href={project.site.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => event.stopPropagation()}
        className={`${base} transition-colors ${solid ? 'bg-[#0a84ff] text-white hover:bg-[#3d9bff]' : 'bg-white/12 text-[#0a84ff] hover:bg-white/20'}`}
        aria-label={`Open ${project.title} (${project.site.label})`}
      >
        Open
      </a>
    );
  }
  if (!project.link) return null;
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => event.stopPropagation()}
      className={`${base} transition-colors ${solid ? 'bg-[#0a84ff] text-white hover:bg-[#3d9bff]' : 'bg-white/12 text-[#0a84ff] hover:bg-white/20'}`}
      aria-label={`${project.status === 'live' ? 'Get' : 'View'} ${project.title}${project.status === 'live' ? ' on the App Store' : ' on GitHub'}`}
    >
      {project.status === 'live' ? 'Get' : 'View'}
    </a>
  );
};

const PlatformChips: React.FC<{ project: Project; className?: string }> = ({ project, className = '' }) => (
  <span className={`flex flex-wrap gap-1 ${className}`}>
    {project.platforms.map((platform) => (
      <span
        key={platform}
        className="inline-flex items-center gap-1 rounded-full bg-black/35 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white/90 ring-1 ring-white/15 backdrop-blur"
      >
        {platform === 'Web' ? <Globe size={10} strokeWidth={2.6} /> : <Smartphone size={10} strokeWidth={2.6} />}
        {platform}
      </span>
    ))}
  </span>
);

/** A still screenshot: a phone screen rising from the bottom, or a browser window. */
const StillShot: React.FC<{ still: NonNullable<Project['still']>; story?: boolean }> = ({ still, story = false }) =>
  still.frame === 'phone' ? (
    <div
      className={`absolute left-1/2 aspect-[603/1311] -translate-x-1/2 overflow-hidden rounded-t-[18px] shadow-[0_-8px_40px_rgba(0,0,0,0.45)] ring-1 ring-white/25 ${
        story ? 'top-[14%] w-[56%]' : 'top-[max(47%,6.75rem)] w-[58%]'
      }`}
    >
      <img src={still.src} alt={still.alt} className="absolute inset-0 h-full w-full object-cover object-top" loading="lazy" />
    </div>
  ) : (
    <div
      className={`absolute left-1/2 w-[112%] -translate-x-[46%] overflow-hidden rounded-t-[10px] bg-[#0b1220] shadow-[0_-8px_40px_rgba(0,0,0,0.5)] ring-1 ring-white/20 ${
        story ? 'top-[22%]' : 'top-[max(50%,7rem)]'
      }`}
    >
      <div className="flex h-5 items-center gap-1 bg-[#26262a] px-2" aria-hidden>
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 h-2.5 flex-1 rounded bg-white/10" />
      </div>
      <img src={still.src} alt={still.alt} className="block w-full" loading="lazy" />
    </div>
  );

const IPhoneView: React.FC<IPhoneViewProps> = ({ active, openProject, onOpenProject }) => {
  const now = useNow();
  const reducedMotion = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const storyScrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const [story, setStory] = useState<{ id: string; phase: Phase; rect: Rect | null } | null>(null);
  const [appMode, setAppMode] = useState(false);

  const measure = (id: string): Rect | null => {
    const card = cardRefs.current[id];
    const list = listRef.current;
    if (!card || !list) return null;
    return { top: card.offsetTop - list.scrollTop, left: card.offsetLeft, width: card.offsetWidth, height: card.offsetHeight };
  };

  /** Opened from the terminal, the iPad or a link: bring the card into view first, so the story grows out of it. */
  const revealCard = (id: string) => {
    const card = cardRefs.current[id];
    const list = listRef.current;
    if (!card || !list) return;
    const top = card.offsetTop - list.scrollTop;
    if (top < 40 || top + Math.min(card.offsetHeight, 220) > list.clientHeight) {
      list.scrollTop = Math.max(0, card.offsetTop - 70);
    }
  };

  // Follow the requested story: open, switch or close it.
  useLayoutEffect(() => {
    const wanted = openProject && projectById(openProject) ? openProject : null;
    if (wanted) {
      if (story && story.id === wanted && story.phase !== 'closing') return;
      setAppMode(false);
      if (story && story.phase === 'open') {
        setStory({ id: wanted, phase: 'open', rect: null });
        storyScrollRef.current?.scrollTo(0, 0);
        return;
      }
      revealCard(wanted);
      setStory({ id: wanted, phase: reducedMotion ? 'open' : 'from', rect: measure(wanted) });
    } else if (story && story.phase !== 'closing') {
      setAppMode(false);
      setStory(reducedMotion ? null : { ...story, phase: 'closing', rect: measure(story.id) });
    }
    // Driven by the request only; `story` is read to decide how to animate.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openProject]);

  useEffect(() => {
    if (story?.phase === 'from') {
      let second = 0;
      const first = requestAnimationFrame(() => {
        second = requestAnimationFrame(() => setStory((s) => (s && s.phase === 'from' ? { ...s, phase: 'open' } : s)));
      });
      return () => {
        cancelAnimationFrame(first);
        cancelAnimationFrame(second);
      };
    }
    if (story?.phase === 'closing') {
      const timer = window.setTimeout(() => setStory((s) => (s && s.phase === 'closing' ? null : s)), DURATION);
      return () => window.clearTimeout(timer);
    }
  }, [story?.phase]);

  useEffect(() => {
    if (story?.phase === 'from') storyScrollRef.current?.scrollTo(0, 0);
  }, [story?.phase, story?.id]);

  // Escape leaves the demo, then the story.
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (appMode) setAppMode(false);
      else if (openProject) onOpenProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, appMode, openProject, onOpenProject]);

  const storyProject = projectById(story?.id);
  const storyOpen = !!story && story.phase !== 'closing';
  const expanded = story?.phase === 'open' || !story?.rect;
  const layerStyle: React.CSSProperties = story
    ? {
        ...(expanded
          ? { top: 0, left: 0, width: '100%', height: '100%', borderRadius: 0 }
          : { top: story.rect!.top, left: story.rect!.left, width: story.rect!.width, height: story.rect!.height, borderRadius: 22 }),
        opacity: story.rect || story.phase === 'open' ? 1 : 0,
        transition: reducedMotion
          ? 'none'
          : ['top', 'left', 'width', 'height', 'border-radius'].map((p) => `${p} ${DURATION}ms ${EASE}`).concat('opacity 220ms ease').join(', '),
      }
    : {};

  const dateLabel = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="relative h-full w-full animate-float-medium">
      {/* Frame */}
      <div
        className="absolute inset-0 bg-[#1b1b1e] p-[11px] shadow-[0_0_0_1.5px_#3c3c41,0_30px_70px_rgba(0,0,0,0.6)] ring-1 ring-white/20"
        style={{ borderRadius: FRAME_RADIUS }}
      >
        <span className="absolute top-[18%] -left-[3px] h-[6%] w-[3px] rounded-l bg-[#3a3a3e]" aria-hidden />
        <span className="absolute top-[26%] -left-[3px] h-[9%] w-[3px] rounded-l bg-[#3a3a3e]" aria-hidden />
        <span className="absolute top-[37%] -left-[3px] h-[9%] w-[3px] rounded-l bg-[#3a3a3e]" aria-hidden />
        <span className="absolute top-[29%] -right-[3px] h-[13%] w-[3px] rounded-r bg-[#3a3a3e]" aria-hidden />

        {/* Screen */}
        <div className="@container relative h-full w-full overflow-hidden bg-[#1c1c1e] text-white" style={{ borderRadius: SCREEN_RADIUS }}>
          {/* Status bar and Dynamic Island: the demo recordings carry their own */}
          {!appMode && (
            <>
              <div className="absolute top-0 left-0 z-50 flex h-[6.2%] w-[34%] items-center justify-center pt-[1.5%] text-[15px] font-semibold select-none" aria-hidden>
                {clockTime(now)}
              </div>
              <div className="absolute top-0 right-0 z-50 flex h-[6.2%] w-[34%] items-center justify-center gap-1.5 pt-[1.5%]" aria-hidden>
                <Signal size={14} strokeWidth={2.6} />
                <Wifi size={14} strokeWidth={2.6} />
                <BatteryFull size={20} />
              </div>
            </>
          )}
          {!appMode && <div className="absolute top-[1.4%] left-1/2 z-50 h-[4.3%] w-[31%] -translate-x-1/2 rounded-full bg-black" aria-hidden />}

          {/* Today */}
          <div
            ref={listRef}
            className={`absolute inset-0 overflow-y-auto pt-[15%] pb-28 no-scrollbar ${story?.phase === 'open' ? 'invisible' : ''}`}
            aria-hidden={storyOpen}
          >
            <div className="px-5 pb-3 @max-[260px]:px-4">
              <p className="text-[12px] font-semibold tracking-wide text-white/45 uppercase">{dateLabel}</p>
              <div className="flex items-end justify-between">
                <h2 className="text-[clamp(24px,10.8cqw,32px)] leading-tight font-bold tracking-tight">Today</h2>
                <span className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-sky-400 to-blue-600 text-[13px] font-bold">SP</span>
              </div>
            </div>
            <div className="space-y-6 px-5 @max-[260px]:space-y-4 @max-[260px]:px-3.5">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[project.id] = el;
                  }}
                  className="relative overflow-hidden rounded-[22px] bg-[#2c2c2e] shadow-xl ring-1 ring-white/5 transition-transform duration-200 active:scale-[0.98]"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="absolute inset-0 z-10 rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80"
                    aria-label={`Open the story of ${project.title}`}
                  />
                  <div className={`relative w-full overflow-hidden ${project.gradient} ${project.demo || project.still ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
                    {project.still && !project.demo ? (
                      <StillShot still={project.still} />
                    ) : project.demo ? (
                      // The recording rises from the bottom in a phone screen: never cropped, never under text.
                      <div className="absolute top-[max(47%,6.75rem)] left-1/2 aspect-[720/1566] w-[58%] -translate-x-1/2 overflow-hidden rounded-t-[18px] shadow-[0_-8px_40px_rgba(0,0,0,0.45)] ring-1 ring-white/25">
                        <DemoVideo src={project.demo.src} poster={project.demo.poster} label={project.demo.caption} play={active && !story} focus="50% 0%" />
                      </div>
                    ) : (
                      <>
                        <AppIcon project={project} className="absolute right-5 bottom-14 h-20 w-20 rotate-[-8deg] rounded-[22px] opacity-95 shadow-2xl" />
                        <div className="absolute inset-0 bg-linear-to-b from-black/35 via-black/0 to-black/45" />
                      </>
                    )}
                    <div className="absolute inset-x-0 top-0 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-bold tracking-wider text-white/75 uppercase">{project.badge}</p>
                        <PlatformChips project={project} className="shrink-0 @max-[260px]:hidden" />
                      </div>
                      <h3 className="mt-1 text-[clamp(18px,8.8cqw,26px)] leading-[1.1] font-bold text-white drop-shadow-lg">{project.title}</h3>
                      {(project.demo || project.still) && (
                        <p className="mt-1.5 text-[clamp(12px,4.75cqw,14px)] leading-snug font-medium text-white/85 @max-[260px]:hidden">{project.subtitle}</p>
                      )}
                    </div>
                    {!project.demo && !project.still && (
                      <p className="absolute inset-x-0 bottom-0 p-4 text-[clamp(12px,4.75cqw,14px)] leading-snug font-medium text-white/90 drop-shadow">{project.subtitle}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 border-t border-white/5 p-3.5">
                    <AppIcon project={project} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold text-white">{project.shortTitle}</p>
                      <p className="truncate text-[11px] text-white/50">{[project.platforms.join(' + '), ...project.tags.slice(0, 2)].join(' · ')}</p>
                    </div>
                    <div className="shrink-0 @max-[260px]:hidden">
                      <GetButton project={project} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="px-6 pt-6 text-center text-[11px] text-white/35">App demos are recordings from the iOS Simulator; web projects open live.</p>
          </div>

          {/* Tab bar */}
          <div className="absolute bottom-0 z-10 flex h-[84px] w-full items-start justify-around border-t border-white/10 bg-[#1c1c1e]/90 px-2 pt-2.5 backdrop-blur-xl" aria-hidden>
            {[
              { label: 'Today', icon: Layers, on: true },
              { label: 'Games', icon: Gamepad2, on: false },
              { label: 'Apps', icon: AppWindow, on: false },
              { label: 'Search', icon: Search, on: false },
            ].map(({ label, icon: Icon, on }) => (
              <div key={label} className={`flex flex-col items-center gap-1 ${on ? 'text-[#0a84ff]' : 'text-white/40'}`}>
                <Icon size={22} strokeWidth={on ? 2.4 : 2} />
                <span className="text-[10px] font-medium">{label}</span>
              </div>
            ))}
          </div>

          {/* Dims Today behind an open story */}
          <div
            className={`absolute inset-0 z-20 bg-black transition-opacity duration-300 ${storyOpen ? 'opacity-55' : 'pointer-events-none opacity-0'}`}
            onClick={() => onOpenProject(null)}
            aria-hidden
          />

          {/* Story */}
          {story && storyProject && (
            <div className="absolute z-30 overflow-hidden bg-[#1c1c1e] shadow-2xl" style={layerStyle} role="dialog" aria-label={storyProject.title}>
              <div ref={storyScrollRef} className={`h-full no-scrollbar ${story.phase === 'open' ? 'overflow-y-auto' : 'overflow-hidden'}`}>
                <div className={`relative h-[54%] min-h-[300px] w-full overflow-hidden ${storyProject.gradient}`}>
                  {storyProject.demo ? (
                    <div className="absolute top-[14%] left-1/2 aspect-[720/1566] w-[56%] -translate-x-1/2 overflow-hidden rounded-t-[22px] shadow-[0_-10px_50px_rgba(0,0,0,0.5)] ring-1 ring-white/25">
                      <DemoVideo
                        src={storyProject.demo.src}
                        poster={storyProject.demo.poster}
                        label={storyProject.demo.caption}
                        play={active && story.phase === 'open' && !appMode}
                        focus="50% 0%"
                        manualPlay
                      />
                    </div>
                  ) : storyProject.still ? (
                    <StillShot still={storyProject.still} story />
                  ) : (
                    <AppIcon project={storyProject} className="absolute top-1/2 left-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-[26px] shadow-2xl" />
                  )}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-[#1c1c1e] to-transparent" />
                </div>
                <div className="px-5 pt-3 pb-4">
                  <p className="text-[11px] font-bold tracking-wider text-white/50 uppercase">{storyProject.badge}</p>
                  <h3 className="mt-1 text-[clamp(21px,9.5cqw,28px)] leading-[1.08] font-bold text-white">{storyProject.title}</h3>
                  <p className="mt-1.5 text-[clamp(13px,5.1cqw,15px)] leading-snug text-white/70">{storyProject.subtitle}</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <PlatformChips project={storyProject} />
                    {storyProject.site && (
                      <a
                        href={storyProject.site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0a84ff] hover:bg-white/15"
                      >
                        <Globe size={11} strokeWidth={2.6} />
                        {storyProject.site.label}: {storyProject.site.url.replace(/^https?:\/\//, '')}
                      </a>
                    )}
                  </div>
                  {storyProject.demo && (
                    <button
                      type="button"
                      onClick={() => setAppMode(true)}
                      className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-black shadow-lg transition-transform hover:scale-[1.03]"
                    >
                      <Play size={13} className="fill-black" />
                      See it run
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-3 border-y border-white/10 px-5 py-4">
                  <AppIcon project={storyProject} className="h-14 w-14 rounded-[13px]" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold">{storyProject.shortTitle}</p>
                    <p className="truncate text-[12px] text-white/50">{storyProject.role ?? storyProject.subtitle}</p>
                  </div>
                  <GetButton project={storyProject} solid />
                </div>
                <div className="space-y-4 px-5 py-5 text-[15px] leading-relaxed text-white/80">
                  {storyProject.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <dl className="mx-5 divide-y divide-white/10 rounded-2xl bg-white/[0.05] text-[13px]">
                  {storyProject.role && (
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <dt className="text-white/45">Role</dt>
                      <dd className="text-right text-white/85">{storyProject.role}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-white/45">When</dt>
                    <dd className="text-right text-white/85">{storyProject.date}</dd>
                  </div>
                  <div className="px-4 py-3">
                    <dt className="text-white/45">Built with</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {storyProject.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 text-[12px] text-white/85">
                          {tag}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
                {storyProject.demo && <p className="px-5 pt-3 text-[11px] text-white/35">{storyProject.demo.caption}.</p>}
                <div className="px-5 pt-5 pb-14">
                  <button
                    type="button"
                    onClick={() => onOpenProject(null)}
                    className="w-full rounded-xl bg-white/10 py-3 text-[15px] font-semibold text-[#0a84ff] transition-colors hover:bg-white/15"
                  >
                    Back to Today
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenProject(null)}
                className={`absolute top-[7.5%] right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-opacity duration-300 hover:bg-black/60 ${
                  story.phase === 'open' ? 'opacity-100' : 'opacity-0'
                }`}
                aria-label="Close the story"
              >
                <X size={16} strokeWidth={2.6} />
              </button>
            </div>
          )}

          {/* "See it run": the screen becomes the app */}
          {appMode && storyProject?.demo && (
            <div
              role="button"
              tabIndex={0}
              aria-label="Close the demo and go back to the story"
              onClick={() => setAppMode(false)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setAppMode(false);
                }
              }}
              className="absolute inset-0 z-40 bg-black"
            >
              <DemoVideo src={storyProject.demo.src} poster={storyProject.demo.poster} label={storyProject.demo.caption} play={active} />
              <div className="pointer-events-none absolute inset-x-0 bottom-[9%] flex justify-center animate-hint">
                <span className="rounded-full bg-black/70 px-3.5 py-1.5 text-[12px] font-medium text-white/90 backdrop-blur">Tap anywhere to go back</span>
              </div>
            </div>
          )}

          {/* Home indicator */}
          <div className="pointer-events-none absolute bottom-[0.9%] left-1/2 z-50 h-[5px] w-[36%] -translate-x-1/2 rounded-full bg-white/70" aria-hidden />
        </div>
      </div>
    </div>
  );
};

export default IPhoneView;
