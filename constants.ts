import type { LucideIcon } from 'lucide-react';
import { BadgeCheck, CircleCheck, Globe, Landmark, Laptop, ShieldCheck, Smartphone, Sparkles, Tablet, Users, Watch } from 'lucide-react';

// Every claim on this site comes from the résumé or the career record behind it.

export enum DeviceType {
  MACBOOK = 'MacBook',
  IPHONE = 'iPhone',
  IPAD = 'iPad',
  WATCH = 'Watch',
}

export interface NavItem {
  id: DeviceType;
  label: string;
  hash: string;
  hint: string;
  icon: LucideIcon;
}

// One order everywhere: the orbit, the phone carousel and the dock.
export const NAVIGATION_ITEMS: NavItem[] = [
  { id: DeviceType.MACBOOK, label: 'About', hash: 'about', hint: 'Type a command, or tap one below', icon: Laptop },
  { id: DeviceType.IPHONE, label: 'Projects', hash: 'projects', hint: 'Tap a card to open its story', icon: Smartphone },
  { id: DeviceType.IPAD, label: 'Experience', hash: 'experience', hint: 'Pick a chapter to read it', icon: Tablet },
  { id: DeviceType.WATCH, label: 'Skills', hash: 'skills', hint: 'Scroll for the whole stack', icon: Watch },
];

export const DEVICE_ORDER: DeviceType[] = NAVIGATION_ITEMS.map((item) => item.id);

/** Where a device or a command wants to take the visitor. `project` opens (or, as null, closes) an iPhone story. */
export interface NavigateTarget {
  device: DeviceType;
  project?: string | null;
}

export const PROFILE = {
  name: 'Shreyas H Patil',
  role: 'iOS & Full-Stack Engineer',
  headline: 'Founding Mobile Engineer at ConstantLife.AI',
  location: 'Fort Lauderdale, FL',
  education: 'MS Information Systems, Northeastern',
  contact: {
    email: 'shreyespatil@outlook.com',
    linkedin: 'https://linkedin.com/in/shreyes-patil',
    github: 'https://github.com/shreyes-patil',
    website: 'https://shreyaspatil.me',
    resume: 'https://drive.google.com/file/d/1VHMEftO6itfCqUBXK_yJgQxTuOcWkFjx/view?usp=sharing',
  },
  summary:
    'Founding engineer who ships the whole product: native iOS apps (Swift, SwiftUI) on the App Store and the web apps beside them (Next.js, React, TypeScript). In 9 months at ConstantLife.AI I took our product from zero to production: two iOS apps and two web apps for museums, schools and families, with real-time voice and video (LiveKit/WebRTC), Stripe payments, roles and security. I also pitched to investors and customers and ran our live events.',
};

// ---------------------------------------------------------------- Projects (iPhone)

export type ProjectStatus = 'live' | 'coming' | 'project';

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  badge: string;
  status: ProjectStatus;
  role?: string;
  icon?: string; // app icon in /public; without one the card shows the first letter
  gradient: string; // Tailwind classes for the hero when there is no demo video
  tags: string[];
  date: string;
  description: string[];
  link?: string; // App Store for apps, GitHub for projects
  demo?: {
    src: string;
    poster: string;
    caption: string;
  };
}

// ConstantLife: when it goes live, set status 'live', badge 'ON THE APP STORE' and
// link 'https://apps.apple.com/app/id6764077395'. The Watch's app count follows.
export const PROJECTS: Project[] = [
  {
    id: 'santa',
    title: 'The Real Santa: Video Call',
    shortTitle: 'The Real Santa',
    subtitle: 'Kids video-call a live AI Santa',
    badge: 'LIVE ON THE APP STORE',
    status: 'live',
    role: 'Built and shipped the iOS app',
    icon: '/icons/santa.jpg',
    gradient: 'bg-linear-to-br from-[#7f1d1d] via-[#b91c1c] to-[#d97706]',
    tags: ['SwiftUI', 'LiveKit (WebRTC)', 'Core Image', 'Metal'],
    date: 'December 2026',
    description: [
      'A SwiftUI app where kids video-call a live AI Santa. It was approved on its first App Store review, the same day work began.',
      'Calls run in real time over LiveKit (WebRTC), and Santa is keyed into his scene by a Core Image chroma-key kernel running on Metal.',
      'I also built the Santa website, santa.constantlife.ai, in Next.js: first page to paid live video calls in 15 days.',
      'Santa is COPPA-compliant: payment doubles as verified parental consent, and the kids\' pages carry no analytics.',
    ],
    link: 'https://apps.apple.com/us/app/the-real-santa-video-call/id6842989669',
    demo: {
      src: '/demos/santa.mp4',
      poster: '/demos/santa-poster.jpg',
      caption: 'A call with Santa, recorded in the iOS Simulator',
    },
  },
  {
    id: 'constantlife',
    title: 'ConstantLife',
    shortTitle: 'ConstantLife',
    subtitle: 'Museums turn archives into AI personas',
    badge: 'COMING TO THE APP STORE',
    status: 'coming',
    role: 'Sole iOS engineer',
    icon: '/icons/constantlife.png',
    gradient: 'bg-linear-to-br from-[#0b1d3a] via-[#123a6b] to-[#b8893b]',
    tags: ['SwiftUI', 'LiveKit (WebRTC)', 'Swift Concurrency', 'XCTest'],
    date: 'March 2026 – Present',
    description: [
      'A SwiftUI iPhone and iPad app for museums to turn their archives into AI personas of historical figures: uploads, knowledge curation, cited answer testing and live voice. I am its sole iOS engineer.',
      'I kept it at feature parity with a fast-moving web app for every role, porting Knowledge, Testing and Timeline in 3 weeks, and took unit testing from zero to 255 XCTest tests.',
      'Organization accounts have 4 roles (owner, admin, contributor, viewer) on one default-deny access model, and every sign-in path goes through a fail-closed MFA gate.',
    ],
    demo: {
      src: '/demos/constantlife.mp4',
      poster: '/demos/constantlife-poster.jpg',
      caption: "A museum's Mark Twain persona: its knowledge and its life on a timeline",
    },
  },
  {
    id: 'flashgen',
    title: 'FlashGen',
    shortTitle: 'FlashGen',
    subtitle: 'AI flashcards from any topic',
    badge: 'ON THE APP STORE',
    status: 'live',
    role: 'My own app, built and shipped',
    icon: '/icons/flashgen.png',
    gradient: 'bg-linear-to-br from-[#4158D0] to-[#C850C0]',
    tags: ['SwiftUI', 'MVVM', 'Realm', 'Supabase', 'Gemini API'],
    date: 'July 2025 – Present',
    description: [
      'An AI flashcard app on the App Store that generates study cards from topics with configurable difficulty.',
      'Google and Apple Sign-In with Supabase, plus guest mode and multi-language localization.',
    ],
    link: 'https://apps.apple.com/us/app/flashgen-ai/id6755900236',
  },
  {
    id: 'vision3d',
    title: 'Vision3D',
    shortTitle: 'Vision3D',
    subtitle: 'Immersive 3D on visionOS',
    badge: 'VISIONOS PROJECT',
    status: 'project',
    gradient: 'bg-linear-to-br from-[#0093E9] to-[#80D0C7]',
    tags: ['SwiftUI', 'visionOS', 'ARKit', 'RealityKit'],
    date: 'Oct 2024 – Dec 2024',
    description: [
      'Built an iOS application using RealityKit to deliver immersive 3D vision features on visionOS.',
      "Created interactive 3D experiences demonstrating proficiency in Apple's AR frameworks.",
    ],
    link: 'https://github.com/shreyes-patil/vision3d',
  },
  {
    id: 'flash',
    title: 'Flash',
    shortTitle: 'Flash',
    subtitle: 'Photo editing with on-device ML',
    badge: 'CORE ML PROJECT',
    status: 'project',
    gradient: 'bg-linear-to-br from-[#FF9A9E] to-[#FECFEF]',
    tags: ['SwiftUI', 'Core Image', 'Core ML', 'MVVM'],
    date: 'Oct 2024 – Nov 2024',
    description: [
      'Developed an iOS photo editing app with real-time image adjustments and intelligent filters.',
      'Leveraged Core ML for on-device color and object detection.',
    ],
    link: 'https://github.com/shreyes-patil/flash',
  },
  {
    id: 'forecast',
    title: 'Forecast',
    shortTitle: 'Forecast',
    subtitle: 'Cash-flow forecasts, built in 48 hours',
    badge: '48-HOUR BUILD',
    status: 'project',
    gradient: 'bg-linear-to-br from-[#134E5E] to-[#71B280]',
    tags: ['SwiftUI', 'Charts', 'Clean Architecture', 'AI'],
    date: 'Nov 2024 – Dec 2024',
    description: [
      'A cash flow projection MVP built in 48 hours featuring 30-day interactive balance forecasts.',
      "Integrated AI chat for 'what-if' financial scenarios using a modular, swappable architecture.",
    ],
    link: 'https://github.com/shreyes-patil/Forecast',
  },
];

export const projectById = (id: string | null | undefined): Project | undefined =>
  PROJECTS.find((project) => project.id === id);

// ---------------------------------------------------------------- Timeline (iPad)

export type TimelineKind = 'role' | 'education' | 'milestone';

export interface Milestone {
  date: string;
  title: string;
  detail: string;
  project?: string; // opens that story on the iPhone
}

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  year: string;
  period: string;
  title: string;
  org: string;
  location?: string;
  summary?: string;
  milestones?: Milestone[];
  details?: string[];
  projects?: string[]; // related project ids
}

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'constantlife-ai',
    kind: 'role',
    year: '2026',
    period: 'March 2026 – Present',
    title: 'Founding Mobile Engineer',
    org: 'Computer Biology Labs (ConstantLife.AI)',
    location: 'Fort Lauderdale, FL',
    summary:
      'Built the native apps of an AI startup for museums and families: real-time voice and video, roles and security, Swift concurrency and App Store release. Also built its web apps and pitched to investors and customers.',
    milestones: [
      { date: 'Mar 2026', title: 'Joined as founding mobile engineer', detail: 'Computer Biology Labs (ConstantLife.AI), Fort Lauderdale.' },
      { date: 'Apr 2026', title: 'Live voice, then TestFlight', detail: 'Real-time voice over LiveKit (WebRTC) went live behind a flag, and the native app reached TestFlight a week later.' },
      { date: 'May 2026', title: 'Apple Foundation Models in a day', detail: 'Replaced a crashing ~3 GB on-device LLM (Gemma via llama.cpp) with Foundation Models tool calling: @Generable, 21 tools, proposed and built in a single day.' },
      { date: 'Jun 2026', title: 'George Washington goes public', detail: "The company's first public AI persona, for America's 250th: no-login live voice in the browser 10 days after the first commit, with a History Fort Lauderdale debut and WSVN 7News coverage." },
      { date: 'Jul 2026', title: 'Museum organization accounts', detail: 'Accounts for museum teams with 4 roles: owner, admin, contributor and viewer.' },
      { date: 'Aug 2026', title: 'Tests from zero, fail-closed MFA', detail: 'Added unit testing (now 255 XCTest tests) and routed every sign-in path through a fail-closed MFA gate.' },
      { date: 'Oct 2026', title: 'Web parity in 3 weeks', detail: 'Ported Knowledge, Testing and Timeline from the web app for every role, on one default-deny access model.' },
      { date: 'Nov 2026', title: 'Santa website: 15 days to paid calls', detail: 'Built santa.constantlife.ai in Next.js, React and TypeScript, from first page to paid live video calls.' },
      { date: 'Dec 2026', title: 'ConstantLife submitted to the App Store', detail: 'First submission in a day, with compile-time feature flags splitting two products in one codebase.', project: 'constantlife' },
      { date: 'Dec 2026', title: 'The Real Santa ships', detail: 'Approved on its first App Store review, the same day work began.', project: 'santa' },
    ],
    details: [
      'Built and shipped The Real Santa: Video Call, a SwiftUI app where kids video-call a live AI Santa (LiveKit/WebRTC, Core Image chroma-key kernel on Metal), approved on its first App Store review the same day work began',
      'Sole iOS engineer of ConstantLife, a SwiftUI iPhone/iPad app for museums to turn archives into AI personas of historical figures: uploads, knowledge curation, cited answer testing and live voice',
      'Kept the native app at feature parity with a fast-moving web app for every role, porting Knowledge, Testing and Timeline in 3 weeks; took unit testing from zero to 255 XCTest tests',
      'Designed organization accounts with 4 roles (owner, admin, contributor, viewer), unified 13 permission flags into one default-deny access model mirroring the web, and routed every sign-in path through a fail-closed MFA gate',
      'Took a two-product codebase to its first App Store submission in a day using compile-time feature flags; traced a private-API rejection into the LiveKit SDK and resubmitted within the hour',
      'Replaced a crashing ~3 GB on-device LLM (Gemma via llama.cpp) with Apple Foundation Models tool calling (@Generable, 21 tools), proposed and built in a single day',
      "Also built and ran the company's web apps in Next.js, React and TypeScript: the persona platform's web app (constantlife.app) and the Santa website (santa.constantlife.ai), first page to paid live video calls in 15 days",
      "Launched the company's first public AI persona (George Washington, for America's 250th) 10 days after the first commit: no-login live voice in the browser, a History Fort Lauderdale debut and WSVN 7News coverage",
      'Pitched investors and buyers, demoed at 3 industry conferences and ran 5 live events on site (hundreds of museum visitors, thousands at schools); delivered for 3 museums, 2 schools and an enterprise client',
    ],
  },
  {
    id: 'northeastern',
    kind: 'education',
    year: '2025',
    period: 'December 2025',
    title: 'MS, Information Systems',
    org: 'Northeastern University',
    location: 'Boston, MA',
    projects: ['vision3d', 'flash', 'forecast'],
  },
  {
    id: 'flashgen-launch',
    kind: 'milestone',
    year: '2025',
    period: 'December 2025',
    title: 'FlashGen on the App Store',
    org: 'My own app',
    summary: 'Shipped FlashGen, an AI flashcard app with SwiftUI, Supabase sign-in and Gemini-generated cards, to the App Store.',
    projects: ['flashgen'],
  },
  {
    id: 'goomi',
    kind: 'role',
    year: '2025',
    period: 'Jan 2025 – July 2025',
    title: 'Software Engineering Intern',
    org: 'Goomi Academy Education and Technology LLC',
    location: 'Boston, MA',
    details: [
      'Delivered a scalable social learning iOS app (Goomi Community) by leading end-to-end development in SwiftUI, Realm, AWS, and Supabase.',
      'Enhanced engagement with core features including home feed, community posts, comments, notifications, moderation, and real-time direct messaging powered by Stream.',
      'Improved performance by 40% through Realm-based offline caching, reducing API dependency.',
      'Accelerated media delivery by 55% by building an AWS-backed pipeline (S3 + CloudFront).',
    ],
  },
  {
    id: 'headstarter',
    kind: 'role',
    year: '2024',
    period: 'July 2024 – September 2024',
    title: 'Software Engineering Fellow',
    org: 'Headstarter',
    location: 'Remote',
    details: [
      'Shipped 5 AI-powered projects in 5 weeks, leveraging React, Next.js, and Firebase with CI/CD pipelines.',
      'Built and deployed a SaaS product for dynamic flashcard generation using GPT-4 API; integrated Stripe for custom pricing and paywalls.',
    ],
  },
  {
    id: 'krushi-mitra',
    kind: 'role',
    year: '2021',
    period: 'May 2021 – June 2022',
    title: 'Software Developer',
    org: 'Krushi Mitra',
    location: 'Bengaluru, India',
    details: [
      'Improved agricultural decision-making by building an intuitive frontend platform that integrated machine learning outputs.',
      'Worked on mobile-first design principles, helping create responsive user flows.',
    ],
  },
  {
    id: 'cmr',
    kind: 'education',
    year: '2021',
    period: 'May 2021',
    title: 'B.Tech, Computer Science',
    org: 'CMR University',
    location: 'Bengaluru, India',
  },
];

// ---------------------------------------------------------------- Skills and stats (Watch)

export const SKILL_GROUPS: { id: string; label: string; skills: string[] }[] = [
  {
    id: 'ios',
    label: 'iOS',
    skills: ['Swift', 'SwiftUI', 'UIKit', 'Swift Concurrency', 'async/await', 'GCD', 'Combine', 'Observation', 'MVVM', 'Core Data', 'SwiftData', 'Codable', 'URLSession', 'Keychain', 'AVFoundation', 'Core Image', 'MetalKit', 'Accessibility', 'Dynamic Type', 'XCTest', 'WatchKit', 'App Intents', 'HealthKit', 'MusicKit'],
  },
  {
    id: 'ai',
    label: 'Real-time & AI',
    skills: ['LiveKit (WebRTC)', 'Apple Foundation Models', 'Core ML', 'ONNX Runtime', 'llama.cpp', 'Vision', 'Speech', 'ARKit', 'RealityKit'],
  },
  {
    id: 'web',
    label: 'Web & Backend',
    skills: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Stripe', 'REST APIs', 'JSON', 'SSE', 'Supabase', 'AWS S3/CloudFront', 'Realm', 'Firebase', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Playwright', 'Vercel'],
  },
  {
    id: 'tools',
    label: 'Tools',
    skills: ['Xcode', 'Swift Package Manager', 'TestFlight', 'App Store Connect', 'Git', 'GitHub', 'Sentry', 'Claude Code', 'Codex'],
  },
];

export type Tone = 'orange' | 'green' | 'purple' | 'pink' | 'blue' | 'cyan' | 'yellow';

export interface Stat {
  kicker: string;
  value: string;
  unit?: string;
  label: string;
  tone: Tone;
  icon: LucideIcon;
}

// The Watch puts a live App Store count (from PROJECTS) in front of these.
export const STATS: Stat[] = [
  { kicker: 'Testing', value: '255', unit: 'tests', label: 'XCTest unit tests, up from zero', tone: 'green', icon: CircleCheck },
  { kicker: 'App Review', value: 'Same day', label: 'The Real Santa, approved on its first review', tone: 'orange', icon: BadgeCheck },
  { kicker: 'On-device AI', value: '21', unit: 'tools', label: 'Apple Foundation Models tool calling, built in a day', tone: 'purple', icon: Sparkles },
  { kicker: 'Web', value: '15', unit: 'days', label: 'Santa website: first page to paid live calls', tone: 'pink', icon: Globe },
  { kicker: 'Security', value: '4', unit: 'roles', label: 'Org accounts on one default-deny access model', tone: 'blue', icon: ShieldCheck },
  { kicker: 'Delivered', value: '3 + 2', label: 'Museums and schools delivered for, plus an enterprise client', tone: 'cyan', icon: Landmark },
  { kicker: 'On stage', value: '5', unit: 'events', label: 'Live events run on site, plus 3 conferences', tone: 'yellow', icon: Users },
];
