import React from 'react';
import { FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../constants';

const iconLinkBase =
  'h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/75 backdrop-blur-xl transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white/70 md:h-10 md:w-10';
// `flex` is added per link: Tailwind sorts `hidden` after `flex`, so a link can't carry both.
const iconLink = `flex ${iconLinkBase}`;

const Header: React.FC = () => (
  <header className="pointer-events-none absolute inset-x-0 top-0 z-[60] flex items-start justify-between gap-3 px-4 pt-3 md:px-7 md:pt-5">
    <div className="pointer-events-auto min-w-0">
      <h1 className="text-base whitespace-nowrap min-[380px]:text-lg font-semibold tracking-tight text-white/95 drop-shadow-md md:text-2xl">{PROFILE.name}</h1>
      <p className="truncate text-xs text-white/55 md:text-sm">
        {PROFILE.role}
        <span className="hidden sm:inline"> · {PROFILE.headline}</span>
      </p>
    </div>
    <nav aria-label="Résumé and profiles" className="pointer-events-auto flex shrink-0 items-center gap-1.5 md:gap-2">
      <a
        href={PROFILE.contact.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-[13px] font-semibold text-black shadow-[0_0_24px_rgba(255,255,255,0.25)] transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:h-10 md:px-4 md:text-sm"
      >
        <FileText size={15} strokeWidth={2.2} />
        Résumé
      </a>
      <a href={PROFILE.contact.github} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="GitHub">
        <Github size={17} />
      </a>
      <a href={PROFILE.contact.linkedin} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="LinkedIn">
        <Linkedin size={17} />
      </a>
      <a href={`mailto:${PROFILE.contact.email}`} className={`hidden min-[380px]:flex ${iconLinkBase}`} aria-label="Email">
        <Mail size={17} />
      </a>
    </nav>
  </header>
);

export default Header;
