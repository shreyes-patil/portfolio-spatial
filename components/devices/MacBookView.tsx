import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BatteryFull, Wifi } from 'lucide-react';
import { DeviceType, NAVIGATION_ITEMS, PROFILE, PROJECTS, SKILL_GROUPS, TIMELINE, projectById } from '../../constants';
import type { NavigateTarget, Project } from '../../constants';
import { useFinePointer, useNow, useReducedMotion } from '../../hooks';

interface MacBookViewProps {
  active: boolean;
  /** 'laptop' in the desktop orbit; 'window' (just the Terminal window) on phones. */
  variant: 'laptop' | 'window';
  onNavigate: (target: NavigateTarget) => void;
}

interface Entry {
  id: number;
  command: string;
  output: React.ReactNode;
}

const ASCII_SP = [' ____  ____  ', '/ ___||  _ \\ ', '\\___ \\| |_) |', ' ___) |  __/ ', '|____/|_|    '].join('\n');

const COMMANDS = ['help', 'whoami', 'projects', 'open', 'experience', 'skills', 'contact', 'resume', 'github', 'linkedin', 'email', 'ls', 'cat', 'cd', 'pwd', 'date', 'echo', 'history', 'clear', 'sudo', 'exit'];
const OPEN_TARGETS = [...PROJECTS.map((project) => project.id), 'resume', 'github', 'linkedin', 'experience', 'skills'];
const FILES = ['contact.json', 'skills.txt', 'resume.pdf'];
const CHIPS = ['help', 'projects', 'experience', 'skills', 'contact', 'resume'];

const DEVICE_ALIASES: Record<string, DeviceType> = {
  iphone: DeviceType.IPHONE,
  projects: DeviceType.IPHONE,
  ipad: DeviceType.IPAD,
  experience: DeviceType.IPAD,
  timeline: DeviceType.IPAD,
  watch: DeviceType.WATCH,
  skills: DeviceType.WATCH,
};

const deviceLabel = (device: DeviceType) => NAVIGATION_ITEMS.find((item) => item.id === device)?.label ?? device;

const statusLabel = (project: Project) => {
  const where = project.status === 'live' ? ['App Store'] : project.status === 'coming' ? ['App Store soon'] : [];
  if (project.site) where.unshift(project.site.url.replace(/^https?:\/\//, ''));
  if (!where.length) where.push('GitHub');
  return `${project.platforms.join(' + ')} · ${where.join(', ')}`;
};

const ExtLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a
    href={href}
    target={href.startsWith('mailto:') ? undefined : '_blank'}
    rel="noopener noreferrer"
    className="text-emerald-300 underline decoration-emerald-300/30 underline-offset-2 hover:text-emerald-200"
  >
    {children}
  </a>
);

const KV: React.FC<{ k: string; children: React.ReactNode }> = ({ k, children }) => (
  <div className="flex gap-3">
    <span className="w-[4.6rem] shrink-0 text-sky-400">{k}</span>
    <span className="min-w-0 text-zinc-200">{children}</span>
  </div>
);

const MacBookView: React.FC<MacBookViewProps> = ({ active, variant, onNavigate }) => {
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const now = useNow();

  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const history = useRef<string[]>([]);
  const historyIndex = useRef<number | null>(null);
  const executeRef = useRef<(line: string) => void>(() => {});
  const run = useCallback((line: string) => executeRef.current(line), []);

  // ------------------------------------------------------------ output pieces

  const Cmd: React.FC<{ cmd: string; children?: React.ReactNode }> = ({ cmd, children }) => (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        run(cmd);
      }}
      className="text-left text-sky-300 underline decoration-sky-300/30 underline-offset-2 hover:text-sky-200"
    >
      {children ?? cmd}
    </button>
  );

  const live = PROJECTS.filter((project) => project.status === 'live');
  const coming = PROJECTS.filter((project) => project.status === 'coming');
  const onWeb = PROJECTS.filter((project) => project.site && project.status !== 'project');
  const builds = PROJECTS.filter((project) => project.site && project.status === 'project');
  const founding = TIMELINE[0];

  const whoami = (
    <div>
      <div className="flex gap-6">
        <pre className="hidden shrink-0 leading-[1.2] text-emerald-400 select-none @min-[560px]:block" aria-hidden>
          {ASCII_SP}
        </pre>
        <div className="min-w-0 space-y-0.5">
          <p>
            <span className="font-semibold text-emerald-400">shreyas</span>
            <span className="text-zinc-500">@</span>
            <span className="font-semibold text-sky-400">portfolio</span>
          </p>
          <p className="text-zinc-600">-----------------</p>
          <KV k="name">{PROFILE.name}</KV>
          <KV k="role">Founding Mobile Engineer, ConstantLife.AI</KV>
          <KV k="focus">web + iOS · Next.js · TypeScript · SwiftUI · real-time voice &amp; video</KV>
          <KV k="web">
            {onWeb.map((project) => project.site!.url.replace(/^https?:\/\//, '')).join(' · ')}
          </KV>
          <KV k="ios">
            {live.map((project) => project.title).join(' · ')} <span className="text-zinc-500">(App Store)</span>
            {coming.length > 0 && <span className="text-zinc-500"> · {coming.map((project) => project.shortTitle).join(', ')} coming</span>}
          </KV>
          {builds.length > 0 && <KV k="builds">{builds.map((project) => project.title).join(' · ')}</KV>}
          <KV k="based">{PROFILE.location}</KV>
          <KV k="edu">{PROFILE.education}</KV>
          <div className="flex pt-1.5" aria-hidden>
            {['bg-zinc-700', 'bg-rose-500', 'bg-emerald-500', 'bg-amber-400', 'bg-sky-500', 'bg-fuchsia-500', 'bg-cyan-400', 'bg-zinc-200'].map((color) => (
              <span key={color} className={`h-3 w-5 ${color}`} />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 max-w-[72ch] text-zinc-400">{PROFILE.summary}</p>
      <p className="mt-2 text-zinc-500">
        Try <Cmd cmd="projects" />, <Cmd cmd="experience" />, <Cmd cmd="contact" /> or <Cmd cmd="help" />.
      </p>
    </div>
  );

  const help = (
    <div className="space-y-0.5">
      {(
        [
          ['whoami', 'who I am, on one screen'],
          ['projects', 'apps and projects'],
          ['open santa', "open a project's story on the iPhone"],
          ['experience', 'roles, degrees and 2026 milestones'],
          ['skills', 'the stack'],
          ['contact', 'how to reach me'],
          ['resume', 'open my résumé (PDF)'],
        ] as const
      ).map(([cmd, text]) => (
        <div key={cmd} className="grid grid-cols-[7.5rem_1fr] gap-x-3">
          <Cmd cmd={cmd} />
          <span className="text-zinc-400">{text}</span>
        </div>
      ))}
      <p className="pt-1 text-zinc-500">Also: github · linkedin · email · ls · cat · history · date · echo · clear</p>
      <p className="text-zinc-500">↑ ↓ history · Tab completes · outside the terminal, ← → turn the devices</p>
    </div>
  );

  const projects = (
    <div className="space-y-0.5">
      {PROJECTS.map((project) => (
        <div key={project.id} className="grid grid-cols-[7.5rem_1fr] gap-x-3 @min-[620px]:grid-cols-[7.5rem_15rem_1fr]">
          <Cmd cmd={`open ${project.id}`}>{project.id}</Cmd>
          <span className="truncate text-zinc-200">{project.title}</span>
          <span className="hidden text-zinc-500 @min-[620px]:block">{statusLabel(project)}</span>
        </div>
      ))}
      <p className="pt-1.5 text-zinc-500">
        Tap a name, or type <span className="text-zinc-300">open &lt;name&gt;</span>, to see its story on the iPhone.
      </p>
    </div>
  );

  const experience = (
    <div className="space-y-1">
      {TIMELINE.filter((entry) => entry.kind !== 'milestone').map((entry) => (
        <div key={entry.id} className="grid gap-x-3 @min-[620px]:grid-cols-[11.5rem_1fr]">
          <span className="text-zinc-500">{entry.period}</span>
          <span>
            <span className="text-zinc-100">{entry.title}</span>
            <span className="text-zinc-600"> · </span>
            <span className="text-amber-200/90">{entry.org}</span>
          </span>
        </div>
      ))}
      <p className="pt-1.5">
        <Cmd cmd="open experience">→ the full timeline, on the iPad</Cmd>
        <span className="text-zinc-500"> ({founding.milestones?.length ?? 0} milestones from 2026)</span>
      </p>
    </div>
  );

  const skills = (
    <div className="space-y-1.5">
      {SKILL_GROUPS.map((group) => (
        <div key={group.id}>
          <span className="text-amber-300">{group.label}</span>
          <span className="text-zinc-600">: </span>
          <span className="text-zinc-300">{group.skills.join(', ')}</span>
        </div>
      ))}
      <p className="pt-0.5">
        <Cmd cmd="open skills">→ at a glance, on the Watch</Cmd>
      </p>
    </div>
  );

  const contactRows: [string, string, string?][] = [
    ['email', PROFILE.contact.email, `mailto:${PROFILE.contact.email}`],
    ['github', '@shreyes-patil', PROFILE.contact.github],
    ['linkedin', '/in/shreyes-patil', PROFILE.contact.linkedin],
    ['website', 'shreyaspatil.me', PROFILE.contact.website],
    ['resume', 'Shreyas_H_Patil_Resume.pdf', PROFILE.contact.resume],
    ['location', PROFILE.location],
  ];
  const contact = (
    <div className="w-fit max-w-full rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2">
      <div className="text-zinc-500">{'{'}</div>
      {contactRows.map(([key, value, href], index) => (
        <div key={key} className="pl-4 break-all">
          <span className="text-orange-300/90">"{key}"</span>
          <span className="text-zinc-500">: </span>
          {href ? <ExtLink href={href}>"{value}"</ExtLink> : <span className="text-yellow-100/90">"{value}"</span>}
          {index < contactRows.length - 1 && <span className="text-zinc-500">,</span>}
        </div>
      ))}
      <div className="text-zinc-500">{'}'}</div>
    </div>
  );

  const hire = (
    <div className="space-y-1">
      <p className="text-emerald-400">✓ Great choice. The fastest ways to reach me:</p>
      <p>
        → <ExtLink href={`mailto:${PROFILE.contact.email}`}>{PROFILE.contact.email}</ExtLink>
      </p>
      <p>
        → <ExtLink href={PROFILE.contact.linkedin}>linkedin.com/in/shreyes-patil</ExtLink>
      </p>
      <p>
        → <ExtLink href={PROFILE.contact.resume}>résumé (PDF)</ExtLink>
      </p>
    </div>
  );

  const openUrl = (url: string, label: string) => {
    window.open(url, '_blank', 'noopener');
    return (
      <p>
        Opening {label}… <span className="text-zinc-500">(if nothing opened: </span>
        <ExtLink href={url}>{label}</ExtLink>
        <span className="text-zinc-500">)</span>
      </p>
    );
  };

  const open = (raw?: string): React.ReactNode => {
    const target = (raw ?? '').toLowerCase();
    if (!target) {
      return (
        <p className="text-zinc-400">
          usage: open &lt;name&gt; · see <Cmd cmd="projects" />
        </p>
      );
    }
    const project = projectById(target);
    if (project) {
      onNavigate({ device: DeviceType.IPHONE, project: project.id });
      return (
        <p>
          Opening <span className="text-white">{project.title}</span> on the iPhone →
        </p>
      );
    }
    if (target === 'resume' || target === 'cv') return openUrl(PROFILE.contact.resume, 'the résumé');
    if (target === 'github') return openUrl(PROFILE.contact.github, 'GitHub');
    if (target === 'linkedin') return openUrl(PROFILE.contact.linkedin, 'LinkedIn');
    const device = DEVICE_ALIASES[target];
    if (device) {
      onNavigate({ device });
      return <p>Opening {deviceLabel(device)} →</p>;
    }
    return (
      <p>
        <span className="text-rose-400">open: nothing called {target}</span> · see <Cmd cmd="projects" />
      </p>
    );
  };

  const respond = (command: string, args: string[]): React.ReactNode => {
    switch (command) {
      case 'help':
      case '?':
        return help;
      case 'whoami':
      case 'about':
      case 'neofetch':
        return whoami;
      case 'projects':
        return projects;
      case 'open':
        return open(args[0]);
      case 'experience':
        return experience;
      case 'skills':
        return skills;
      case 'contact':
        return contact;
      case 'resume':
      case 'cv':
        return openUrl(PROFILE.contact.resume, 'the résumé');
      case 'github':
        return openUrl(PROFILE.contact.github, 'GitHub');
      case 'linkedin':
        return openUrl(PROFILE.contact.linkedin, 'LinkedIn');
      case 'email':
        return (
          <p>
            → <ExtLink href={`mailto:${PROFILE.contact.email}`}>{PROFILE.contact.email}</ExtLink>
          </p>
        );
      case 'ls':
        return (
          <p className="flex flex-wrap gap-x-6">
            <span className="text-sky-400">projects/</span>
            <span className="text-sky-400">experience/</span>
            {FILES.map((file) => (
              <span key={file}>{file}</span>
            ))}
          </p>
        );
      case 'cat': {
        const file = (args[0] ?? '').toLowerCase();
        if (!file) return <p className="text-zinc-400">usage: cat &lt;file&gt; · try contact.json</p>;
        if (file === 'contact.json') return contact;
        if (file === 'skills.txt') return skills;
        if (file === 'resume.pdf')
          return (
            <p className="text-zinc-400">
              resume.pdf is a PDF. Run <Cmd cmd="resume" /> to open it.
            </p>
          );
        if (file === 'projects' || file === 'experience') return <p className="text-zinc-400">cat: {file}: Is a directory</p>;
        return <p className="text-rose-400">cat: {file}: No such file or directory</p>;
      }
      case 'cd': {
        const dir = (args[0] ?? '').toLowerCase().replace(/\/$/, '');
        if (!dir || dir === '~' || dir === '.') return null;
        if (dir === 'projects') return projects;
        if (dir === 'experience') return experience;
        return <p className="text-rose-400">cd: no such file or directory: {dir}</p>;
      }
      case 'pwd':
        return <p>/Users/shreyas</p>;
      case 'date':
        return <p>{new Date().toString()}</p>;
      case 'echo':
        return <p>{args.join(' ')}</p>;
      case 'history':
        return (
          <ol className="space-y-0.5">
            {history.current.map((line, index) => (
              <li key={index}>
                <span className="inline-block w-8 text-right text-zinc-600">{index + 1}</span>
                <span className="pl-3">{line}</span>
              </li>
            ))}
          </ol>
        );
      case 'sudo':
        if ((args[0] ?? '').toLowerCase().startsWith('hire')) return hire;
        return (
          <p>
            shreyas is not in the sudoers file. This incident will be reported.{' '}
            <span className="text-zinc-500">
              (Try <Cmd cmd="sudo hire-me" />.)
            </span>
          </p>
        );
      case 'hire':
      case 'hire-me':
        return hire;
      case 'exit':
      case 'logout':
        return <p className="text-zinc-400">There's no exit here, only more devices: use the dock, or ← → outside the terminal.</p>;
      default:
        return (
          <p>
            <span className="text-rose-400">zsh: command not found: {command}</span>
            <span className="text-zinc-500"> · type </span>
            <Cmd cmd="help" />
            <span className="text-zinc-500"> to see what this terminal can do</span>
          </p>
        );
    }
  };

  const execute = (raw: string) => {
    const line = raw.trim();
    setInput('');
    historyIndex.current = null;
    if (!line) {
      setEntries((previous) => [...previous, { id: nextId.current++, command: '', output: null }]);
      return;
    }
    history.current = [...history.current, line].slice(-50);
    const [name, ...args] = line.split(/\s+/);
    const command = name.toLowerCase();
    if (command === 'clear') {
      setEntries([]);
      return;
    }
    // Built here, not inside a state updater: some commands open a tab or turn the devices.
    const output = respond(command, args);
    setEntries((previous) => [...previous.slice(-30), { id: nextId.current++, command: line, output }]);
  };
  executeRef.current = execute;

  // ------------------------------------------------------------ first view: type `whoami`

  const booted = useRef(false);
  const autoTyping = useRef(false);
  const timers = useRef<number[]>([]);

  const cancelBoot = () => {
    if (!autoTyping.current) return;
    autoTyping.current = false;
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    if (!active || booted.current) return;
    booted.current = true;
    if (reducedMotion) {
      executeRef.current('whoami');
      return;
    }
    autoTyping.current = true;
    const word = 'whoami';
    let at = 700;
    for (let i = 1; i <= word.length; i++) {
      timers.current.push(window.setTimeout(() => autoTyping.current && setInput(word.slice(0, i)), at));
      at += 90 + Math.random() * 70;
    }
    timers.current.push(
      window.setTimeout(() => {
        if (!autoTyping.current) return;
        autoTyping.current = false;
        executeRef.current('whoami');
      }, at + 280)
    );
    return () => {
      timers.current.forEach(window.clearTimeout);
      timers.current = [];
      if (autoTyping.current) {
        // Stopped before it finished (the device turned away, or a dev re-mount): start over next time.
        autoTyping.current = false;
        booted.current = false;
        setInput('');
      }
    };
  }, [active, reducedMotion]);

  // Output taller than the window shows from its command line, like a pager; otherwise follow the prompt.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const all = el.querySelectorAll<HTMLElement>('[data-entry]');
    const last = all[all.length - 1];
    if (last && last.offsetHeight + 44 > el.clientHeight) el.scrollTop = last.offsetTop - 10;
    else el.scrollTop = el.scrollHeight;
  }, [entries]);

  // ------------------------------------------------------------ input

  const complete = () => {
    const parts = input.split(' ');
    let prefix = '';
    let pool: string[] = [];
    let word = '';
    if (parts.length === 1) {
      word = parts[0].toLowerCase();
      pool = COMMANDS;
    } else if (parts.length === 2 && (parts[0] === 'open' || parts[0] === 'cat')) {
      prefix = `${parts[0]} `;
      word = parts[1].toLowerCase();
      pool = parts[0] === 'open' ? OPEN_TARGETS : FILES;
    }
    const matches = pool.filter((candidate) => candidate.startsWith(word));
    if (matches.length === 1) {
      const takesArgument = parts.length === 1 && ['open', 'cat', 'echo', 'cd', 'sudo'].includes(matches[0]);
      setInput(prefix + matches[0] + (takesArgument ? ' ' : ''));
    } else if (matches.length > 1) {
      let common = word;
      while (matches.every((candidate) => candidate.startsWith(matches[0].slice(0, common.length + 1))) && common.length < matches[0].length) {
        common = matches[0].slice(0, common.length + 1);
      }
      setInput(prefix + common);
      setEntries((previous) => [
        ...previous,
        {
          id: nextId.current++,
          command: input,
          output: (
            <p className="flex flex-wrap gap-x-5 text-zinc-400">
              {matches.map((candidate) => (
                <span key={candidate}>{candidate}</span>
              ))}
            </p>
          ),
        },
      ]);
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (autoTyping.current) {
      cancelBoot();
      if (event.key === 'Enter') {
        event.preventDefault();
        execute('whoami');
        return;
      }
      if (event.key.length === 1 && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setInput(event.key);
        return;
      }
      setInput('');
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      execute(input);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!history.current.length) return;
      const index = historyIndex.current === null ? history.current.length - 1 : Math.max(0, historyIndex.current - 1);
      historyIndex.current = index;
      setInput(history.current[index]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex.current === null) return;
      const index = historyIndex.current + 1;
      if (index >= history.current.length) {
        historyIndex.current = null;
        setInput('');
      } else {
        historyIndex.current = index;
        setInput(history.current[index]);
      }
    } else if (event.key === 'Tab' && input.trim()) {
      // An empty prompt lets Tab move focus on, so keyboard users can leave the terminal.
      event.preventDefault();
      complete();
    } else if (event.ctrlKey && event.key.toLowerCase() === 'l') {
      event.preventDefault();
      setEntries([]);
    } else if (event.ctrlKey && event.key.toLowerCase() === 'c') {
      event.preventDefault();
      setEntries((previous) => [...previous, { id: nextId.current++, command: `${input}^C`, output: null }]);
      setInput('');
    }
  };

  const focusInput = (event: React.MouseEvent) => {
    if (!finePointer || window.getSelection()?.toString()) return;
    if ((event.target as HTMLElement).closest('a, button, input')) return;
    inputRef.current?.focus({ preventScroll: true });
  };

  // ------------------------------------------------------------ render

  const terminal = (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-[10px] bg-[#0d0d10]/95 shadow-[0_20px_60px_rgba(0,0,0,0.6)] ring-1 ring-white/10 backdrop-blur-xl">
      <div className="flex h-8 shrink-0 items-center border-b border-white/5 bg-[#1f1f24] px-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1 truncate pr-12 text-center font-mono text-[11px] text-zinc-500 select-none">shreyas@portfolio — zsh</div>
      </div>
      <div
        ref={scrollRef}
        onClick={focusInput}
        className="@container relative min-h-0 flex-1 overflow-y-auto px-4 py-3 font-mono text-[12px] leading-relaxed text-zinc-300 glass-scroll md:text-[13px]"
      >
        <p className="text-zinc-600 select-none">
          Last login: {now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} on ttys001
        </p>
        {entries.map((entry) => (
          <div key={entry.id} data-entry className="mt-3">
            <div className="flex gap-2">
              <span className="font-bold text-emerald-400 select-none">➜</span>
              <span className="font-bold text-sky-400 select-none">~</span>
              <span className="break-all text-zinc-100">{entry.command}</span>
            </div>
            {entry.output && <div className="mt-1.5 animate-fade-in">{entry.output}</div>}
          </div>
        ))}
        <label className="mt-3 flex items-center gap-2">
          <span className="font-bold text-emerald-400 select-none">➜</span>
          <span className="font-bold text-sky-400 select-none">~</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => {
              cancelBoot();
              setInput(event.target.value);
              const el = scrollRef.current;
              if (el && el.scrollHeight - el.scrollTop - el.clientHeight > 4) el.scrollTop = el.scrollHeight;
            }}
            onKeyDown={onKeyDown}
            className="min-w-0 flex-1 bg-transparent text-[16px] text-zinc-100 caret-emerald-400 outline-none md:text-[13px]"
            aria-label="Terminal: type a command, like help"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
          />
        </label>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-t border-white/5 bg-[#141418] px-3 py-2">
        <span className="pr-0.5 font-mono text-[11px] text-zinc-500 select-none">try</span>
        {CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => {
              cancelBoot();
              execute(chip);
            }}
            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11.5px] text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );

  if (variant === 'window') {
    return <div className="h-full w-full">{terminal}</div>;
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-end animate-float-medium">
      {/* Lid */}
      <div className="relative min-h-0 w-[88%] flex-1 rounded-t-[14px] bg-[#0a0a0c] px-[1.3%] pt-[1.3%] shadow-2xl ring-1 ring-white/15">
        <span className="absolute top-[0.45%] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1d1d22]" aria-hidden />
        {/* Screen: a macOS desktop with the Terminal window on it */}
        <div className="relative flex h-full flex-col overflow-hidden rounded-t-[5px] bg-[radial-gradient(120%_90%_at_20%_0%,#3b2a7a_0%,#1b1440_45%,#0a0a16_100%)]">
          <div className="flex h-[22px] shrink-0 items-center justify-between bg-black/30 px-3 text-[11px] text-white/85 backdrop-blur-md select-none">
            <div className="flex items-center gap-3.5">
              <span className="font-bold">Terminal</span>
              <span className="hidden text-white/70 lg:inline">Shell</span>
              <span className="hidden text-white/70 lg:inline">Edit</span>
              <span className="hidden text-white/70 lg:inline">View</span>
              <span className="hidden text-white/70 lg:inline">Window</span>
              <span className="hidden text-white/70 lg:inline">Help</span>
            </div>
            <div className="flex items-center gap-2.5 text-white/80">
              <BatteryFull size={14} />
              <Wifi size={12} />
              <span>{now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
              <span>{now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</span>
            </div>
          </div>
          <div className="min-h-0 flex-1 p-[2.2%] pb-[1.6%]">{terminal}</div>
        </div>
      </div>
      {/* Base */}
      <div className="relative h-[3.6%] w-full rounded-b-[16px] bg-linear-to-b from-[#3d3d42] via-[#2a2a2e] to-[#18181b] shadow-[0_24px_50px_rgba(0,0,0,0.65)]">
        <div className="absolute top-0 left-1/2 h-[45%] w-[13%] -translate-x-1/2 rounded-b-md bg-black/45" />
      </div>
    </div>
  );
};

export default MacBookView;
