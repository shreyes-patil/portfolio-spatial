import type { LucideIcon } from 'lucide-react';
import { BadgeCheck, CircleCheck, FileCheck2, Globe, Landmark, Laptop, Rocket, ShieldCheck, Smartphone, Sparkles, Tablet, TestTube2, Users, Watch } from 'lucide-react';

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
    'Founding engineer who builds the same product on the web and on iOS: Next.js, React and TypeScript in the browser, Swift and SwiftUI on the iPhone. In 9 months at ConstantLife.AI I took our product from zero to production: two web apps and two iOS apps for museums, schools and families, with live conversations with AI personas, real-time voice and video, Stripe payments, roles and security. I also pitched to investors and customers and ran our live events. On my own time I build to learn: TieOut checks every number an AI model reads against the source document, and Steady is a web + iPhone concept on one shared data model.',
};

// ---------------------------------------------------------------- Projects (iPhone)

// status is about the App Store only: 'live' and 'coming' feed the Watch's App Store count.
export type ProjectStatus = 'live' | 'coming' | 'project';

export type Platform = 'Web' | 'iOS' | 'visionOS';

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
  platforms: Platform[];
  link?: string; // App Store for apps, GitHub for projects
  site?: { url: string; label: string }; // the website or live demo
  /** A still screenshot when there is no recording: a phone screen or a browser window. */
  still?: { src: string; alt: string; frame: 'phone' | 'browser' };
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
    subtitle: 'Kids video-call a live AI Santa, on the web and on iPhone',
    badge: 'LIVE NOW',
    status: 'live',
    platforms: ['Web', 'iOS'],
    role: 'Built the website and the iOS app',
    icon: '/icons/santa.jpg',
    gradient: 'bg-linear-to-br from-[#7f1d1d] via-[#b91c1c] to-[#d97706]',
    tags: ['Next.js', 'Stripe', 'SwiftUI', 'LiveKit (WebRTC)', 'Core Image', 'Metal'],
    date: 'November – December 2026',
    description: [
      'Kids video-call a live AI Santa. I built both versions: the website first, then the native app. Together, they reached 100+ paying customers in the first month.',
      'The website, santa.constantlife.ai, went from first page to paid live video calls in 15 days: a parent purchase flow on Stripe, email-code sign-in, and Santa keyed into his scene in WebGL.',
      'The SwiftUI app was approved on its first App Store review, the same day work began. Calls run in real time over LiveKit (WebRTC), with a Core Image chroma-key kernel running on Metal.',
      'Santa is COPPA-compliant: payment doubles as verified parental consent, and the kids\' pages carry no analytics.',
    ],
    link: 'https://apps.apple.com/us/app/the-real-santa-video-call/id6842989669',
    site: { url: 'https://santa.constantlife.ai', label: 'Website' },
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
    subtitle: 'Museums and organizations turn their archives into AI personas that talk live with their audiences',
    badge: 'ON THE WEB',
    status: 'coming',
    platforms: ['Web', 'iOS'],
    role: 'Built the web app and the iOS app',
    icon: '/icons/constantlife.png',
    gradient: 'bg-linear-to-br from-[#0b1d3a] via-[#123a6b] to-[#b8893b]',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Playwright', 'SwiftUI', 'LiveKit (WebRTC)', 'XCTest'],
    date: 'March 2026 – Present',
    description: [
      'Museums and organizations upload their archives (PDFs, scans, handwritten notes) and turn them into AI personas, such as historical figures, that hold live conversations with visitors, with cited-answer testing to check every answer against its sources.',
      'On the web, I took constantlife.app from a blank Next.js repo to production in under 4 days (Supabase auth, authenticator-app 2FA, S3 uploads), then built its organization tier: 4 roles, 16 capabilities, default-deny, covered by 61 Playwright specs.',
      'On iPhone and iPad, I am the sole iOS engineer: the SwiftUI app keeps feature parity with the web for every role (Knowledge, Testing and Timeline ported in 3 weeks), with unit testing taken from zero to 255 XCTest tests.',
      'I prepared both web apps for a SOC 2-style security certification: fail-closed MFA, a Content Security Policy staged then enforced, and 11 audit findings fixed.',
      "Since December 10 the personas can see: switch your camera on and the persona sees who it's talking to.",
    ],
    site: { url: 'https://constantlife.app', label: 'Web app' },
    demo: {
      src: '/demos/constantlife.mp4',
      poster: '/demos/constantlife-poster.jpg',
      caption: "A museum's Mark Twain persona: its knowledge and its life on a timeline",
    },
  },
  {
    id: 'tieout',
    title: 'TieOut',
    shortTitle: 'TieOut',
    subtitle: 'AI reads the documents; code checks every number',
    badge: 'LIVE DEMO',
    status: 'project',
    platforms: ['Web'],
    role: 'Built solo, end to end',
    gradient: 'bg-linear-to-br from-[#0b1736] via-[#13306b] to-[#0f766e]',
    tags: ['TypeScript', 'React Router', 'Claude API', 'pdf.js', 'Vitest'],
    date: 'December 2026',
    description: [
      "Reads a property's rent roll and its operating statement and ties every unit to the books, or flags each gap with the dollar amount, the units involved and the page to check.",
      'A model does one job: read values exactly as printed. Everything after is plain code: it checks every value against the PDF\'s own text and printed totals, then rebuilds each line of the books from the units.',
      'On a real 134-unit public filing it verified all 1,614 values against the PDF, for $1.24 of model time. On test files with planted problems it caught every one, with no false alarms.',
    ],
    site: { url: 'https://tieout26.vercel.app', label: 'Live' },
    still: { src: '/demos/tieout.jpg', alt: 'TieOut: every unit ties to the books, or the gap gets flagged', frame: 'browser' },
  },
  {
    id: 'steady',
    title: 'Steady',
    shortTitle: 'Steady',
    subtitle: 'A prescription-skincare companion, on iPhone and the web',
    badge: 'CONCEPT',
    status: 'project',
    platforms: ['Web', 'iOS'],
    role: 'Built solo in 3 days',
    gradient: 'bg-linear-to-br from-[#1f3d34] via-[#2f5d50] to-[#a7c4b5]',
    tags: ['SwiftUI', 'SwiftData', 'Foundation Models', 'Next.js', 'Playwright'],
    date: 'December 2026',
    description: [
      'A companion that keeps people on prescription skincare through the irritation weeks, built as a working concept.',
      'On iPhone (SwiftUI, SwiftData): a 10-second nightly check-in, progress photos that line up week to week, and a note for the care team drafted on device with Apple Foundation Models. The patient reads and edits it before anything is sent.',
      'On the web (Next.js): a patient visit flow and a care-team dashboard that asks for a review before a refill when irritation runs high. Both read one shared data model, with tests and CI on every push.',
      'Synthetic data only, and the app never gives treatment advice.',
    ],
    site: { url: 'https://steady26.vercel.app', label: 'Demo' },
    still: { src: '/demos/steady-checkin.png', alt: 'Steady: the 10-second nightly check-in', frame: 'phone' },
  },
  {
    id: 'flashgen',
    title: 'FlashGen',
    shortTitle: 'FlashGen',
    subtitle: 'AI flashcards from any topic',
    badge: 'ON THE APP STORE',
    status: 'live',
    platforms: ['iOS'],
    role: 'My own app, built and shipped',
    icon: '/icons/flashgen.png',
    gradient: 'bg-linear-to-br from-[#4158D0] to-[#C850C0]',
    tags: ['SwiftUI', 'MVVM', 'Realm', 'Supabase', 'Gemini API', 'Claude API', 'SpeechAnalyzer'],
    date: 'July 2025 – Present',
    description: [
      'An AI flashcard app on the App Store that generates study cards from topics with configurable difficulty.',
      'Google and Apple Sign-In with Supabase, plus guest mode and multi-language localization.',
      'In testing for 1.1, Talk mode: instead of an AI quizzing you, you explain a topic out loud and each card flips as you cover it. Whatever stays face down is what to review next.',
      "The phone transcribes on device with Apple's SpeechAnalyzer and matches your words to each card. During the talk Claude Haiku checks only the likely answers, then reads the whole talk once at the end, so each talk stays cheap. I tune it by replaying recorded talks through the app's own code.",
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
    platforms: ['visionOS'],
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
    platforms: ['iOS'],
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
    platforms: ['iOS'],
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
      'Built the web apps and the native iOS apps of an AI startup for museums and families: live AI personas, real-time voice and video, payments, roles and security, from first commit to production and the App Store. Also pitched to investors and customers.',
    milestones: [
      { date: 'Mar 2026', title: 'Joined as founding mobile engineer', detail: 'Computer Biology Labs (ConstantLife.AI), Fort Lauderdale.' },
      { date: 'Apr 2026', title: 'Live voice, then TestFlight', detail: 'Real-time voice over LiveKit (WebRTC) went live behind a flag, and the native app reached TestFlight a week later.' },
      { date: 'May 2026', title: 'Apple Foundation Models in a day', detail: 'Replaced a crashing ~3 GB on-device LLM (Gemma via llama.cpp) with Foundation Models tool calling: @Generable, 21 tools, proposed and built in a single day.' },
      { date: 'Jun 2026', title: 'George Washington goes public', detail: "The company's first public AI persona, for America's 250th: no-login live voice in the browser 10 days after the first commit, with a History Fort Lauderdale debut, and coverage by WSVN 7News and Mashable." },
      { date: 'Jul 2026', title: 'Museum organization accounts', detail: 'Accounts for museum teams with 4 roles: owner, admin, contributor and viewer.' },
      { date: 'Aug 2026', title: 'Tests from zero, fail-closed MFA', detail: 'Added unit testing (now 255 XCTest tests) and routed every sign-in path through a fail-closed MFA gate.' },
      { date: 'Sep 2026', title: 'A school mascot that talks', detail: "The first school persona: the school's own mascot. For its 100-inch lobby TV I built a stage layout with captions students can switch on, and pre-made video loops by default, with the live avatar opt-in." },
      { date: 'Oct 2026', title: 'Web parity in 3 weeks', detail: 'Ported Knowledge, Testing and Timeline from the web app for every role, on one default-deny access model.' },
      { date: 'Nov 2026', title: 'Santa website: 15 days to paid calls', detail: 'Built santa.constantlife.ai in Next.js, React and TypeScript, from first page to paid live video calls.' },
      { date: 'Dec 2026', title: 'ConstantLife submitted to the App Store', detail: 'First submission in a day, with compile-time feature flags splitting two products in one codebase.', project: 'constantlife' },
      { date: 'Dec 2026', title: 'The Real Santa ships', detail: 'Approved on its first App Store review, the same day work began.', project: 'santa' },
      { date: 'Dec 2026', title: 'Personas that can see', detail: "Switch your camera on and the persona sees who it's talking to.", project: 'constantlife' },
    ],
    details: [
      "Built and ran the company's web apps in Next.js, React and TypeScript: the persona platform's web app (constantlife.app), from a blank repo to production in under 4 days, then its 4-role organization tier (16 capabilities, default-deny) and 61 Playwright specs; and the Santa website (santa.constantlife.ai), first page to paid live video calls in 15 days",
      'Prepared both web apps for a SOC 2-style security certification: fail-closed MFA, clickjacking protection, a Content Security Policy staged then enforced, 11 audit findings fixed',
      'Built and shipped The Real Santa: Video Call, a SwiftUI app where kids video-call a live AI Santa (LiveKit/WebRTC, Core Image chroma-key kernel on Metal), approved on its first App Store review the same day work began',
      'Sole iOS engineer of ConstantLife, a SwiftUI iPhone/iPad app for museums to turn archives into AI personas of historical figures: uploads, knowledge curation, cited answer testing and live voice',
      'Kept the native app at feature parity with a fast-moving web app for every role, porting Knowledge, Testing and Timeline in 3 weeks; took unit testing from zero to 255 XCTest tests',
      'Designed organization accounts with 4 roles (owner, admin, contributor, viewer), unified 13 permission flags into one default-deny access model mirroring the web, and routed every sign-in path through a fail-closed MFA gate',
      'Took a two-product codebase to its first App Store submission in a day using compile-time feature flags; traced a private-API rejection into the LiveKit SDK and resubmitted within the hour',
      'Replaced a crashing ~3 GB on-device LLM (Gemma via llama.cpp) with Apple Foundation Models tool calling (@Generable, 21 tools), proposed and built in a single day',
      "Launched the company's first public AI persona (George Washington, for America's 250th) 10 days after the first commit: no-login live voice in the browser, a History Fort Lauderdale debut, and WSVN 7News and Mashable coverage",
      'Pitched investors and buyers, demoed at 3 industry conferences and ran 5 live events on site (hundreds of museum visitors, thousands at schools); delivered for 3 museums, 2 schools and an enterprise client',
    ],
  },
  {
    id: 'side-builds-2026',
    kind: 'milestone',
    year: '2026',
    period: 'December 2026',
    title: 'TieOut and Steady',
    org: 'Side builds',
    summary:
      'TieOut: a model reads rent rolls and operating statements, and code verifies every value against the PDF (1,614 of 1,614 on a real filing). Steady: a SwiftUI iPhone app and a Next.js care-team dashboard on one shared data model.',
    projects: ['tieout', 'steady'],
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
    id: 'web',
    label: 'Web & Backend',
    skills: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Stripe', 'REST APIs', 'JSON', 'SSE', 'Supabase', 'AWS S3/CloudFront', 'Realm', 'Firebase', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Playwright', 'Vitest', 'Zod', 'Vercel'],
  },
  {
    id: 'ios',
    label: 'iOS',
    skills: ['Swift', 'SwiftUI', 'UIKit', 'Swift Concurrency', 'async/await', 'GCD', 'Combine', 'Observation', 'MVVM', 'Core Data', 'SwiftData', 'Codable', 'URLSession', 'Keychain', 'AVFoundation', 'Core Image', 'MetalKit', 'Accessibility', 'Dynamic Type', 'XCTest', 'WatchKit', 'App Intents', 'HealthKit', 'MusicKit'],
  },
  {
    id: 'ai',
    label: 'Real-time & AI',
    skills: ['LLM apps (Claude, GPT, Gemini)', 'Verifying model output', 'LiveKit (WebRTC)', 'Apple Foundation Models', 'Core ML', 'ONNX Runtime', 'llama.cpp', 'Vision', 'Speech', 'ARKit', 'RealityKit'],
  },
  {
    id: 'tools',
    label: 'Tools',
    skills: ['Xcode', 'Swift Package Manager', 'TestFlight', 'App Store Connect', 'Git', 'GitHub', 'Sentry', 'GitHub Actions', 'Claude Code', 'Codex'],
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
  { kicker: 'Web', value: '< 4', unit: 'days', label: 'constantlife.app: blank Next.js repo to production', tone: 'blue', icon: Rocket },
  { kicker: 'Web tests', value: '61', unit: 'specs', label: 'Playwright end-to-end specs, every role', tone: 'green', icon: TestTube2 },
  { kicker: 'AI, checked', value: '1,614', unit: 'values', label: 'Read by a model, verified by code against the PDF (TieOut)', tone: 'purple', icon: FileCheck2 },
  { kicker: 'Security', value: '4', unit: 'roles', label: 'Org accounts on one default-deny access model', tone: 'blue', icon: ShieldCheck },
  { kicker: 'Delivered', value: '3 + 2', label: 'Museums and schools delivered for, plus an enterprise client', tone: 'cyan', icon: Landmark },
  { kicker: 'On stage', value: '5', unit: 'events', label: 'Live events run on site, plus 3 conferences', tone: 'yellow', icon: Users },
];
