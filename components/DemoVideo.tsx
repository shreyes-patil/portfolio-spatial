import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { useReducedMotion } from '../hooks';

interface DemoVideoProps {
  src: string;
  poster: string;
  label: string;
  /** The parent wants it playing: its device is in front and its card or story is showing. */
  play: boolean;
  /** object-position, for crops of the portrait recording. */
  focus?: string;
  /** With reduced motion nothing autoplays; this shows a play button instead. */
  manualPlay?: boolean;
  className?: string;
}

// Fills its positioned parent (absolute inset-0). Callers must not pass a position class:
// Tailwind sorts `relative` after `absolute`, so mixing them collapses the box to zero height.

/**
 * A muted, looping screen recording. The file loads only once it is first
 * wanted, and plays only while it is on screen.
 */
const DemoVideo: React.FC<DemoVideoProps> = ({ src, poster, label, play, focus = '50% 50%', manualPlay = false, className = '' }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const [inView, setInView] = useState(false);
  const [userStarted, setUserStarted] = useState(false);
  const [attached, setAttached] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldPlay = play && inView && (!reducedMotion || userStarted);

  useEffect(() => {
    if (shouldPlay) setAttached(true);
  }, [shouldPlay]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (shouldPlay && attached) {
      el.muted = true;
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [shouldPlay, attached]);

  return (
    <div className={`absolute inset-0 overflow-hidden bg-black ${className}`}>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: focus }}
        src={attached ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
      />
      {manualPlay && reducedMotion && !userStarted && play && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setUserStarted(true);
          }}
          className="absolute inset-0 flex items-center justify-center"
          aria-label={`Play: ${label}`}
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/55 backdrop-blur">
            <Play size={20} className="ml-0.5 fill-white text-white" />
          </span>
        </button>
      )}
    </div>
  );
};

export default DemoVideo;
