
import { Smartphone, Tablet, Watch, Laptop, FileText, Layers, Cpu, GraduationCap } from 'lucide-react';

// Types
export enum DeviceType {
  IPHONE = 'iPhone',
  IPAD = 'iPad',
  WATCH = 'Watch',
  MACBOOK = 'MacBook'
}

export interface Project {
  title: string;
  tags: string[];
  date: string;
  description: string[];
  link?: string;
  badge?: string;    // the small label on the iPhone card, e.g. "LIVE ON THE APP STORE"
  icon?: string;     // app icon in /public; without one the card shows the first letter
  gradient?: string; // Tailwind classes for the card's hero area
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  date: string;
  details: string[];
}

export interface Education {
  school: string;
  location: string;
  degree: string;
  date: string;
}

// Resume Data
export const PROFILE = {
  name: "Shreyas H Patil",
  role: "iOS Engineer",
  contact: {
    phone: "857-693-1155",
    email: "shreyespatil@outlook.com",
    linkedin: "https://linkedin.com/in/shreyes-patil",
    github: "https://github.com/shreyes-patil",
    website: "https://shreyaspatil.me",
    resume: "https://drive.google.com/file/d/1VHMEftO6itfCqUBXK_yJgQxTuOcWkFjx/view?usp=sharing"
  },
  summary: "iOS engineer (Swift, SwiftUI) with apps live on the App Store. As founding mobile engineer at an AI startup, I built its native apps for museums and families: real-time voice and video (LiveKit/WebRTC), roles and security, Swift concurrency and App Store release. I also built its web apps and pitched to investors and customers."
};

export const EXPERIENCE: Experience[] = [
  {
    role: "Founding Mobile Engineer",
    company: "Computer Biology Labs (ConstantLife.AI)",
    location: "Fort Lauderdale, FL",
    date: "March 2026 – Present",
    details: [
      "Built and shipped The Real Santa: Video Call, a SwiftUI app where kids video-call a live AI Santa (LiveKit/WebRTC, Core Image chroma-key kernel on Metal), approved on its first App Store review the same day work began",
      "Sole iOS engineer of ConstantLife, a SwiftUI iPhone/iPad app for museums to turn archives into AI personas of historical figures: uploads, knowledge curation, cited answer testing and live voice",
      "Kept the native app at feature parity with a fast-moving web app for every role, porting Knowledge, Testing and Timeline in 3 weeks; took unit testing from zero to 255 XCTest tests",
      "Designed organization accounts with 4 roles (owner, admin, contributor, viewer), unified 13 permission flags into one default-deny access model mirroring the web, and routed every sign-in path through a fail-closed MFA gate",
      "Took a two-product codebase to its first App Store submission in a day using compile-time feature flags; traced a private-API rejection into the LiveKit SDK and resubmitted within the hour",
      "Replaced a crashing ~3 GB on-device LLM (Gemma via llama.cpp) with Apple Foundation Models tool calling (@Generable, 21 tools), proposed and built in a single day",
      "Also built and ran the company's web apps in Next.js, React and TypeScript: the persona platform's web app (constantlife.app) and the Santa website (santa.constantlife.ai), first page to paid live video calls in 15 days",
      "Launched the company's first public AI persona (George Washington, for America's 250th) 10 days after the first commit: no-login live voice in the browser, a History Fort Lauderdale debut and WSVN 7News coverage",
      "Pitched investors and buyers, demoed at 3 industry conferences and ran 5 live events on site (hundreds of museum visitors, thousands at schools); delivered for 3 museums, 2 schools and an enterprise client"
    ]
  },
  {
    role: "Software Engineering Intern",
    company: "Goomi Academy Education and Technology LLC",
    location: "Boston, MA",
    date: "Jan 2025 – July 2025",
    details: [
      "Delivered a scalable social learning iOS app (Goomi Community) by leading end-to-end development in SwiftUI, Realm, AWS, and Supabase.",
      "Enhanced engagement with core features including home feed, community posts, comments, notifications, moderation, and real-time direct messaging powered by Stream.",
      "Improved performance by 40% through Realm-based offline caching, reducing API dependency.",
      "Accelerated media delivery by 55% by building an AWS-backed pipeline (S3 + CloudFront)."
    ]
  },
  {
    role: "Software Engineering Fellow",
    company: "Headstarter",
    location: "Remote",
    date: "July 2024 – September 2024",
    details: [
      "Shipped 5 AI-powered projects in 5 weeks, leveraging React, Next.js, and Firebase with CI/CD pipelines.",
      "Built and deployed a SaaS product for dynamic flashcard generation using GPT-4 API; integrated Stripe for custom pricing and paywalls."
    ]
  },
  {
    role: "Software Developer",
    company: "Krushi Mitra",
    location: "Bengaluru, India",
    date: "May 2021 – June 2022",
    details: [
      "Improved agricultural decision-making by building an intuitive frontend platform that integrated machine learning outputs.",
      "Worked on mobile-first design principles, helping create responsive user flows."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "The Real Santa: Video Call",
    badge: "LIVE ON THE APP STORE",
    icon: "/icons/santa.jpg",
    gradient: "bg-gradient-to-br from-[#7f1d1d] via-[#b91c1c] to-[#d97706]",
    tags: ["SwiftUI", "LiveKit (WebRTC)", "Core Image", "Metal"],
    date: "December 2026",
    description: [
      "Kids video-call a live AI Santa. Built in SwiftUI and approved on its first App Store review the same day work began.",
      "Real-time video over LiveKit (WebRTC), with Santa keyed into the scene by a Core Image chroma-key kernel on Metal."
    ],
    link: "https://apps.apple.com/us/app/the-real-santa-video-call/id6842989669"
  },
  {
    title: "FlashGen",
    badge: "ON THE APP STORE",
    icon: "/icons/flashgen.png",
    gradient: "bg-gradient-to-br from-[#4158D0] to-[#C850C0]",
    tags: ["SwiftUI", "MVVM", "Realm", "Supabase", "Gemini API"],
    date: "July 2025 – Present",
    description: [
      "An AI flashcard app on the App Store that generates study cards from topics with configurable difficulty.",
      "Google and Apple Sign-In with Supabase, plus guest mode and multi-language localization."
    ],
    link: "https://apps.apple.com/us/app/flashgen-ai/id6755900236"
  },
  {
    title: "Vision3D",
    badge: "VISIONOS PROJECT",
    gradient: "bg-gradient-to-br from-[#0093E9] to-[#80D0C7]",
    tags: ["SwiftUI", "VisionOS", "ARKit", "RealityKit"],
    date: "Oct 2024 – Dec 2024",
    description: [
      "Built an iOS application using RealityKit to deliver immersive 3D vision features on VisionOS.",
      "Created interactive 3D experiences demonstrating proficiency in Apple’s AR frameworks."
    ],
    link: "https://github.com/shreyes-patil/vision3d"
  },
  {
    title: "Flash",
    badge: "CORE ML PROJECT",
    gradient: "bg-gradient-to-br from-[#FF9A9E] to-[#FECFEF]",
    tags: ["SwiftUI", "Core Image", "Core ML", "MVVM"],
    date: "Oct 2024 – Nov 2024",
    description: [
      "Developed an iOS photo editing app with real-time image adjustments and intelligent filters.",
      "Leveraged Core ML for on-device color and object detection."
    ],
    link: "https://github.com/shreyes-patil/flash"
  },
  {
    title: "Forecast",
    badge: "48-HOUR BUILD",
    gradient: "bg-gradient-to-br from-[#134E5E] to-[#71B280]",
    tags: ["SwiftUI", "Charts", "Clean Arch", "AI"],
    date: "Nov 2024 – Dec 2024",
    description: [
      "A cash flow projection MVP built in 48 hours featuring 30-day interactive balance forecasts.",
      "Integrated AI chat for 'what-if' financial scenarios using a modular, swappable architecture."
    ],
    link: "https://github.com/shreyes-patil/Forecast"
  }
];

export const EDUCATION: Education[] = [
  {
    school: "Northeastern University",
    location: "Boston, MA",
    degree: "Master of Science in Information Systems",
    date: "December 2025"
  },
  {
    school: "CMR University",
    location: "Bengaluru, India",
    degree: "B.Tech in Computer Science",
    date: "May 2021"
  }
];

export const SKILLS = {
  ios: ["Swift", "SwiftUI", "UIKit", "Swift Concurrency", "async/await", "GCD", "Combine", "Observation", "MVVM", "Core Data", "SwiftData", "Codable", "URLSession", "Keychain", "AVFoundation", "Core Image", "MetalKit", "Accessibility", "Dynamic Type", "XCTest", "WatchKit", "App Intents", "HealthKit", "MusicKit"],
  mlFrameworks: ["LiveKit (WebRTC)", "Apple Foundation Models", "Core ML", "ONNX Runtime", "llama.cpp", "Vision", "Speech", "ARKit", "RealityKit"],
  architectureBackend: ["REST APIs", "JSON", "SSE", "Supabase", "Stripe", "AWS S3/CloudFront", "Realm", "Firebase", "Next.js", "React", "TypeScript", "JavaScript", "Node.js", "Python", "FastAPI", "PostgreSQL", "Playwright", "Vercel"],
  toolsLanguages: ["Xcode", "Swift Package Manager", "TestFlight", "App Store Connect", "Git", "GitHub", "Sentry", "Claude Code", "Codex"]
};

export const NAVIGATION_ITEMS = [
  { id: DeviceType.IPHONE, label: 'Projects', icon: Smartphone, color: 'bg-blue-500' },
  { id: DeviceType.IPAD, label: 'Experience', icon: Tablet, color: 'bg-pink-500' },
  { id: DeviceType.WATCH, label: 'Skills', icon: Watch, color: 'bg-orange-500' },
  { id: DeviceType.MACBOOK, label: 'About', icon: Laptop, color: 'bg-indigo-500' },
];
