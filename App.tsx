import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import SpaceBackground from './components/SpaceBackground';
import GlassDock from './components/GlassDock';
import Header from './components/Header';
import IPhoneView from './components/devices/IPhoneView';
import IPadView from './components/devices/IPadView';
import MacBookView from './components/devices/MacBookView';
import WatchView from './components/devices/WatchView';
import { DEVICE_ORDER, DeviceType, NAVIGATION_ITEMS, projectById } from './constants';
import type { NavigateTarget } from './constants';
import { useIsMobile, useReducedMotion } from './hooks';

// ---------------------------------------------------------------- sizes
// The active device always fits between the header and the dock: on desktop the
// stage is the viewport minus 236px; on phones each slide is the viewport minus 146px.

const STAGE = '(100dvh - 244px)';
const DESKTOP_PHONE_H = `min(800px, calc${STAGE})`;
const DESKTOP_SIZE: Record<DeviceType, React.CSSProperties> = {
  [DeviceType.MACBOOK]: { width: `min(980px, 84vw, calc(${STAGE} * 1.75))`, aspectRatio: '1.75' },
  [DeviceType.IPHONE]: { height: DESKTOP_PHONE_H, width: `calc(0.46 * (${DESKTOP_PHONE_H} - 22px) + 22px)` },
  [DeviceType.IPAD]: { width: `min(920px, 80vw, calc(${STAGE} * 1.38))`, aspectRatio: '1.38' },
  [DeviceType.WATCH]: { height: `min(580px, calc${STAGE})`, aspectRatio: '0.64' },
};

const SLIDE = '(100dvh - 158px)';
const MOBILE_PHONE_H = `min(800px, calc${SLIDE}, calc((100vw - 54px) / 0.46 + 22px))`;
const MOBILE_SIZE: Record<DeviceType, React.CSSProperties> = {
  // Shorter than the slide, to leave room for the swipe hint above the dock.
  [DeviceType.MACBOOK]: { width: 'calc(100vw - 24px)', height: `calc(${SLIDE} - 34px)` },
  [DeviceType.IPHONE]: { height: MOBILE_PHONE_H, width: `calc(0.46 * (${MOBILE_PHONE_H} - 22px) + 22px)` },
  [DeviceType.IPAD]: { width: `min(calc(100vw - 24px), calc(${SLIDE} * 0.74))`, aspectRatio: '0.74' },
  [DeviceType.WATCH]: { height: `min(580px, calc(${SLIDE} - 12px), calc((100vw - 40px) / 0.64))`, aspectRatio: '0.64' },
};

// Offset from the active device: 0 front, 1 right, 2 back, 3 left.
const ORBIT: React.CSSProperties[] = [
  { transform: 'translate(-50%, -50%)', zIndex: 50, opacity: 1 },
  { transform: 'translate(calc(-50% + 37vw), -50%) scale(0.5) rotateY(-20deg)', zIndex: 30, opacity: 0.55, filter: 'blur(1.5px) brightness(0.7)' },
  { transform: 'translate(-50%, calc(-50% - 24vh)) scale(0.3)', zIndex: 10, opacity: 0.28, filter: 'blur(4px) brightness(0.5)' },
  { transform: 'translate(calc(-50% - 37vw), -50%) scale(0.5) rotateY(20deg)', zIndex: 30, opacity: 0.55, filter: 'blur(1.5px) brightness(0.7)' },
];

// ---------------------------------------------------------------- deep links
// #about (or nothing), #projects, #projects/<id>, #experience, #skills

const parseHash = (hash: string): { device: DeviceType; project: string | null } => {
  const [section = '', id = ''] = hash.replace(/^#\/?/, '').toLowerCase().split('/');
  const item = NAVIGATION_ITEMS.find((nav) => nav.hash === section);
  if (!item) return { device: DeviceType.MACBOOK, project: null };
  return { device: item.id, project: item.id === DeviceType.IPHONE && projectById(id) ? id : null };
};

const toHash = (device: DeviceType, project: string | null) => {
  if (device === DeviceType.MACBOOK) return '';
  const item = NAVIGATION_ITEMS.find((nav) => nav.id === device);
  return `#${item?.hash ?? ''}${device === DeviceType.IPHONE && project ? `/${project}` : ''}`;
};

const App: React.FC = () => {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const [activeDevice, setActiveDevice] = useState<DeviceType>(() => parseHash(window.location.hash).device);
  const [openProject, setOpenProject] = useState<string | null>(() => parseHash(window.location.hash).project);
  const [swiped, setSwiped] = useState(false);

  const stageRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(activeDevice);
  const isMobileRef = useRef(isMobile);
  const reducedMotionRef = useRef(reducedMotion);
  const programmaticTarget = useRef<number | null>(null);
  const programmaticTimer = useRef(0);
  activeRef.current = activeDevice;
  isMobileRef.current = isMobile;
  reducedMotionRef.current = reducedMotion;

  const scrollToDevice = useCallback((device: DeviceType, smooth = true) => {
    const el = carouselRef.current;
    if (!el) return;
    const index = DEVICE_ORDER.indexOf(device);
    programmaticTarget.current = index;
    window.clearTimeout(programmaticTimer.current);
    programmaticTimer.current = window.setTimeout(() => (programmaticTarget.current = null), 900);
    el.scrollTo({ left: index * el.clientWidth, behavior: smooth && !reducedMotionRef.current ? 'smooth' : 'auto' });
  }, []);

  const navigate = useCallback(
    (target: NavigateTarget) => {
      setActiveDevice(target.device);
      if (target.project !== undefined) setOpenProject(target.project);
      if (isMobileRef.current) scrollToDevice(target.device);
    },
    [scrollToDevice]
  );

  const openStory = useCallback((id: string | null) => navigate({ device: DeviceType.IPHONE, project: id }), [navigate]);

  // Keep the address bar in step, without adding history entries.
  useEffect(() => {
    const hash = toHash(activeDevice, openProject);
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash || window.location.pathname + window.location.search);
    }
  }, [activeDevice, openProject]);

  useEffect(() => {
    const onHashChange = () => navigate(parseHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [navigate]);

  // ← → turn the devices, except while typing.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if ((event.target as HTMLElement | null)?.closest('input, textarea, select, [contenteditable="true"]')) return;
      const count = DEVICE_ORDER.length;
      const index = DEVICE_ORDER.indexOf(activeRef.current);
      navigate({ device: DEVICE_ORDER[(index + (event.key === 'ArrowRight' ? 1 : -1) + count) % count] });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  // Parallax tilt through CSS variables, so mouse moves don't re-render the page.
  useEffect(() => {
    if (isMobile || reducedMotion) return;
    let frame = 0;
    const onMove = (event: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const stage = stageRef.current;
        if (!stage) return;
        stage.style.setProperty('--mx', ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        stage.style.setProperty('--my', ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [isMobile, reducedMotion]);

  // Phones: start the carousel on the active device; follow swipes.
  useLayoutEffect(() => {
    if (isMobile) scrollToDevice(activeRef.current, false);
  }, [isMobile, scrollToDevice]);

  const onCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || !el.clientWidth) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    if (programmaticTarget.current !== null) {
      if (index !== programmaticTarget.current) return;
      programmaticTarget.current = null;
    }
    const device = DEVICE_ORDER[index];
    if (device && device !== activeRef.current) {
      setActiveDevice(device);
      setSwiped(true);
    }
  };

  const renderDevice = (device: DeviceType, active: boolean) => {
    switch (device) {
      case DeviceType.MACBOOK:
        return <MacBookView active={active} variant={isMobile ? 'window' : 'laptop'} onNavigate={navigate} />;
      case DeviceType.IPHONE:
        return <IPhoneView active={active} openProject={openProject} onOpenProject={openStory} />;
      case DeviceType.IPAD:
        return <IPadView active={active} onNavigate={navigate} />;
      case DeviceType.WATCH:
        return <WatchView active={active} />;
    }
  };

  const activeIndex = DEVICE_ORDER.indexOf(activeDevice);

  return (
    <div className="relative isolate h-dvh w-screen overflow-hidden bg-black text-white selection:bg-pink-500 selection:text-white">
      <SpaceBackground activeDevice={activeDevice} />
      <div className="pointer-events-none fixed inset-0 z-40 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]" aria-hidden />
      <Header />

      {isMobile ? (
        <>
          <div
            ref={carouselRef}
            onScroll={onCarouselScroll}
            className="absolute inset-x-0 top-[60px] bottom-[86px] flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain no-scrollbar"
          >
            {DEVICE_ORDER.map((device, index) => (
              <section
                key={device}
                aria-label={NAVIGATION_ITEMS[index].label}
                className="relative flex h-full w-full shrink-0 snap-center snap-always items-center justify-center"
              >
                <div className="relative" style={MOBILE_SIZE[device]}>
                  {renderDevice(device, device === activeDevice)}
                </div>
              </section>
            ))}
          </div>
          {!swiped && activeDevice === DeviceType.MACBOOK && (
            <p className="pointer-events-none fixed inset-x-0 bottom-[89px] z-50 text-center text-[11px] leading-4 text-white/45" aria-hidden>
              Swipe for projects, experience and skills →
            </p>
          )}
        </>
      ) : (
        <main ref={stageRef} className="absolute inset-0 [perspective:2000px]">
          {DEVICE_ORDER.map((device, index) => {
            const offset = (index - activeIndex + DEVICE_ORDER.length) % DEVICE_ORDER.length;
            const active = offset === 0;
            const item = NAVIGATION_ITEMS[index];
            return (
              <section
                key={device}
                aria-label={item.label}
                aria-hidden={!active}
                className="group"
                style={{
                  position: 'absolute',
                  top: 'calc(50% - 34px)',
                  left: '50%',
                  transition: reducedMotion ? 'none' : 'transform 0.8s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.8s ease, filter 0.8s ease',
                  ...DESKTOP_SIZE[device],
                  ...ORBIT[offset],
                }}
              >
                <div
                  className="h-full w-full"
                  inert={!active}
                  style={
                    active
                      ? { transform: 'perspective(1600px) rotateX(calc(var(--my, 0) * -4deg)) rotateY(calc(var(--mx, 0) * 5deg))', transition: 'transform 0.3s ease-out' }
                      : undefined
                  }
                >
                  {renderDevice(device, active)}
                </div>
                {active ? (
                  <div className="pointer-events-none absolute top-[calc(100%+12px)] left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5" aria-hidden>
                    <span className="h-[5px] w-14 rounded-full bg-white/25" />
                    <span className="text-[11px] whitespace-nowrap text-white/45">{item.hint}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden
                    onClick={() => navigate({ device })}
                    className="absolute inset-0 z-50 cursor-pointer rounded-[40px] transition-colors hover:bg-white/[0.04]"
                  />
                )}
              </section>
            );
          })}
        </main>
      )}

      <GlassDock activeDevice={activeDevice} onSelect={(device) => navigate({ device })} />
    </div>
  );
};

export default App;
