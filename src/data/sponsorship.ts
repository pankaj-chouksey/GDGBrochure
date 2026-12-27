export type AccentColor = "blue" | "red" | "yellow" | "green";

export const SITE_CONFIG = {
  organization: "GDG on Campus – SOIT RGPV",
  shortName: "GDG on Campus",
  chapter: "SOIT RGPV",
  city: "Bhopal",
  eyebrow: "GDG ON CAMPUS · SOIT RGPV · BHOPAL",
  eventName: "Community Orientation Event",
  eventDate: "8 January 2027",
  eventDateShort: "08 January 2027",
  venue: "SOIT, RGPV, Bhopal, Madhya Pradesh, India",
  venueShort: "SOIT, RGPV Bhopal",
  expectedAttendance: "~200 Expected Students",
  expectedAttendanceValue: "~200",
  sponsorshipTarget: 15000,
  sponsorshipTargetFormatted: "₹15,000",
  proposalPdfPath: "/documents/sponsorship-proposal.pdf",
  // Update these editable placeholders before going live
  organizerEmail: "organizer@example.com",
  organizerEmailLabel: "[Organizer Email]",
  contactNumber: "[Contact Number]",
  copyrightYear: 2027,
  siteUrl: "https://gdg-soit-rgpv.vercel.app",
  seo: {
    title: "GDG on Campus SOIT RGPV | Sponsorship & Partnership 2027",
    description:
      "Partner with GDG on Campus SOIT RGPV for its community orientation event on 8 January 2027 in Bhopal. Support student learning, innovation and technology.",
  },
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Community", href: "#ecosystem" },
  { label: "Event", href: "#event" },
  { label: "Why Sponsor", href: "#why-sponsor" },
  { label: "Packages", href: "#packages" },
] as const;

export interface CommunityPrinciple {
  number: string;
  title: string;
  description: string;
  accent: AccentColor;
  accentHex: string;
  softBg: string;
}

export const COMMUNITY_PRINCIPLES: CommunityPrinciple[] = [
  {
    number: "01",
    title: "Learn",
    description:
      "Explore modern tools, core engineering fundamentals and emerging fields through peer-led sessions and guided resources.",
    accent: "blue",
    accentHex: "#4285F4",
    softBg: "#EEF4FE",
  },
  {
    number: "02",
    title: "Connect",
    description:
      "Meet fellow engineering students, designers, problem solvers and organizers who share a curiosity for technology.",
    accent: "red",
    accentHex: "#EA4335",
    softBg: "#FDEEEB",
  },
  {
    number: "03",
    title: "Experiment",
    description:
      "Test new ideas in a welcoming space—try unfamiliar stacks, prototype concepts and learn openly from iteration.",
    accent: "yellow",
    accentHex: "#FBBC05",
    softBg: "#FEF7E0",
  },
  {
    number: "04",
    title: "Build",
    description:
      "Turn curiosity into working projects through collaborative learning, hands-on practice and community initiatives.",
    accent: "green",
    accentHex: "#34A853",
    softBg: "#EBF6EE",
  },
];

export interface EcosystemDomain {
  id: string;
  title: string;
  description: string;
  tags: string[];
  accent: AccentColor;
  accentHex: string;
  icon: "globe" | "sparkles" | "cloud" | "code" | "palette" | "users";
  colSpan: string;
  rowSpan?: string;
  variant: "feature-dark" | "light-blue" | "light-red" | "light-yellow" | "light-green" | "wide-navy";
}

export const ECOSYSTEM_DOMAINS: EcosystemDomain[] = [
  {
    id: "ai-data",
    title: "AI & Data Science",
    description:
      "Machine learning foundations, generative AI workflows, data analysis and practical experimentation with modern model APIs.",
    tags: ["ML", "GenAI", "Data"],
    accent: "blue",
    accentHex: "#4285F4",
    icon: "sparkles",
    colSpan: "md:col-span-2 lg:col-span-2",
    variant: "feature-dark",
  },
  {
    id: "web-dev",
    title: "Web Development",
    description:
      "Full-stack engineering, modern React frameworks, accessible interfaces and resilient web performance.",
    tags: ["Frontend", "APIs", "Full-Stack"],
    accent: "green",
    accentHex: "#34A853",
    icon: "globe",
    colSpan: "md:col-span-1 lg:col-span-1",
    variant: "light-green",
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description:
      "Cloud infrastructure, containers, CI/CD pipelines and scalable deployment practices for student projects.",
    tags: ["Cloud", "Containers", "CI/CD"],
    accent: "blue",
    accentHex: "#4285F4",
    icon: "cloud",
    colSpan: "md:col-span-1 lg:col-span-1",
    variant: "light-blue",
  },
  {
    id: "cp-dsa",
    title: "Competitive Programming & DSA",
    description:
      "Algorithmic thinking, data structures and structured problem solving to build sharp engineering fundamentals.",
    tags: ["Algorithms", "Problem Solving"],
    accent: "red",
    accentHex: "#EA4335",
    icon: "code",
    colSpan: "md:col-span-1 lg:col-span-1",
    variant: "light-red",
  },
  {
    id: "ui-ux",
    title: "UI/UX & Graphics",
    description:
      "Design systems, visual hierarchy, interactive prototyping and thoughtful digital product experiences.",
    tags: ["Product Design", "Figma", "Brand"],
    accent: "yellow",
    accentHex: "#FBBC05",
    icon: "palette",
    colSpan: "md:col-span-1 lg:col-span-1",
    variant: "light-yellow",
  },
  {
    id: "community",
    title: "Community & Leadership",
    description:
      "Public speaking, event organization, peer mentorship and collaborative teamwork that prepares students to lead.",
    tags: ["Mentorship", "Collaboration", "Open Culture"],
    accent: "green",
    accentHex: "#34A853",
    icon: "users",
    colSpan: "md:col-span-2 lg:col-span-3",
    variant: "wide-navy",
  },
];

export interface EventHighlight {
  step: string;
  title: string;
  description: string;
  accentHex: string;
  icon: "compass" | "handshake" | "rocket";
}

export const EVENT_HIGHLIGHTS: EventHighlight[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "Explore modern technology domains and learning opportunities across web, AI, cloud, design and engineering.",
    accentHex: "#4285F4",
    icon: "compass",
  },
  {
    step: "02",
    title: "Connect",
    description:
      "Meet fellow students, organizers and like-minded learners ready to collaborate on campus.",
    accentHex: "#EA4335",
    icon: "handshake",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Start your journey through projects, activities and collaborative learning throughout the academic year.",
    accentHex: "#34A853",
    icon: "rocket",
  },
];

export interface SponsorBenefit {
  id: string;
  number: string;
  title: string;
  description: string;
  accentHex: string;
  softBg: string;
  icon: "eye" | "megaphone" | "mic" | "qr";
}

export const SPONSOR_BENEFITS: SponsorBenefit[] = [
  {
    id: "brand-visibility",
    number: "01",
    title: "Brand Visibility",
    description:
      "Logo placement on approved digital event creatives and promotional materials.",
    accentHex: "#4285F4",
    softBg: "#EEF4FE",
    icon: "eye",
  },
  {
    id: "digital-recognition",
    number: "02",
    title: "Digital Recognition",
    description:
      "Sponsor mentions and acknowledgements through available community social media channels.",
    accentHex: "#EA4335",
    softBg: "#FDEEEB",
    icon: "megaphone",
  },
  {
    id: "event-recognition",
    number: "03",
    title: "Event Recognition",
    description:
      "Brand acknowledgement during the orientation event.",
    accentHex: "#FBBC05",
    softBg: "#FEF7E0",
    icon: "mic",
  },
  {
    id: "direct-engagement",
    number: "04",
    title: "Direct Engagement",
    description:
      "Opportunity to share approved company resources, brochures, QR codes, learning materials or hiring information with attendees.",
    accentHex: "#34A853",
    softBg: "#EBF6EE",
    icon: "qr",
  },
];

export interface SponsorshipPackage {
  id: string;
  name: string;
  tierLabel: string;
  price: string;
  featured?: boolean;
  accentHex: string;
  description: string;
  benefits: string[];
  ctaLabel: string;
  emailPackageName: string;
}

export const SPONSORSHIP_PACKAGES: SponsorshipPackage[] = [
  {
    id: "supporting-partner",
    name: "Supporting Partner",
    tierLabel: "Contribution Tier",
    price: "₹5,000",
    accentHex: "#34A853",
    description:
      "Ideal for startups and organizations looking to support student learning with focused event recognition.",
    benefits: [
      "Logo placement on selected event creatives.",
      "Social media sponsor mention.",
      "Event acknowledgement.",
      "Opportunity to share approved resources.",
    ],
    ctaLabel: "Discuss This Package",
    emailPackageName: "Supporting Partner (₹5,000)",
  },
  {
    id: "presenting-partner",
    name: "Presenting Partner",
    tierLabel: "Featured Partnership",
    price: "₹10,000",
    featured: true,
    accentHex: "#4285F4",
    description:
      "Our highest proposed tier offering prominent recognition and priority visibility across the orientation event.",
    benefits: [
      "Prominent logo placement on approved event creatives.",
      "Priority sponsor acknowledgement.",
      "Dedicated social media recognition.",
      "On-stage acknowledgement.",
      "Opportunity to share approved promotional resources.",
    ],
    ctaLabel: "Discuss This Package",
    emailPackageName: "Presenting Partner (₹10,000)",
  },
  {
    id: "community-partner",
    name: "Community Partner",
    tierLabel: "Starter Support",
    price: "₹2,500",
    accentHex: "#FBBC05",
    description:
      "A meaningful way for local businesses and tech teams to encourage campus builders and student initiatives.",
    benefits: [
      "Logo placement in the partner section.",
      "Social media acknowledgement.",
      "Event partner recognition.",
    ],
    ctaLabel: "Discuss This Package",
    emailPackageName: "Community Partner (₹2,500)",
  },
];

export const IN_KIND_PARTNERSHIP = {
  title: "In-Kind Partnership",
  subtitle: "Support with resources, services or goods",
  description:
    "Organizations can contribute refreshments, merchandise, services or other event support.",
  items: ["Refreshments", "Merchandise", "Printing & Branding", "Learning Resources"],
  ctaLabel: "Discuss This Package",
  emailPackageName: "In-Kind Partnership",
} as const;

export interface BudgetCategory {
  id: string;
  label: string;
  amount: number;
  amountFormatted: string;
  color: string;
  note: string;
}

export const FUNDING_BREAKDOWN: BudgetCategory[] = [
  {
    id: "refreshments",
    label: "Refreshments",
    amount: 5000,
    amountFormatted: "₹5,000",
    color: "#4285F4",
    note: "Light snacks and beverages for attending students",
  },
  {
    id: "event-arrangements",
    label: "Event arrangements",
    amount: 4000,
    amountFormatted: "₹4,000",
    color: "#34A853",
    note: "Stage setup, AV logistics and venue readiness",
  },
  {
    id: "branding-printing",
    label: "Branding and printing",
    amount: 2000,
    amountFormatted: "₹2,000",
    color: "#EA4335",
    note: "Banners, standees and approved printed materials",
  },
  {
    id: "engagement-activities",
    label: "Engagement and activities",
    amount: 2000,
    amountFormatted: "₹2,000",
    color: "#FBBC05",
    note: "Interactive session supplies and activity essentials",
  },
  {
    id: "contingency",
    label: "Contingency",
    amount: 2000,
    amountFormatted: "₹2,000",
    color: "#17233B",
    note: "Buffer for unforeseen event-day requirements",
  },
];

export interface SocialLink {
  label: string;
  href: string;
  platform: "linkedin" | "instagram" | "x" | "github";
}

// Configurable placeholder links — replace with official URLs once finalized.
export const SOCIAL_LINKS: SocialLink[] = [
  { label: "LinkedIn", href: "#contact", platform: "linkedin" },
  { label: "Instagram", href: "#contact", platform: "instagram" },
  { label: "X / Twitter", href: "#contact", platform: "x" },
  { label: "GitHub", href: "#contact", platform: "github" },
];
