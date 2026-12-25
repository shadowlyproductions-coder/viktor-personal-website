import { BookOpen, BrainCircuit, Gamepad2, Headphones, Plane, ScanLine, UserRoundCheck, UsersRound } from "lucide-react";

export const personalInfo = {
  name: "Viktor Stojanoski",
  location: "Zagreb, Croatia",
  email: "stojanoskiv24@gmail.com",
  phone: "+385 95 3606 329",
  languages: [
    { name: "English", level: "Advanced" },
    { name: "Croatian", level: "Advanced" },
    { name: "Macedonian", level: "Native" },
  ],
};

const contactSubject = "Website Contact";

export const contactEmailHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(contactSubject)}`;
export const gmailComposeHref = `https://mail.google.com/mail/?${new URLSearchParams({
  view: "cm",
  fs: "1",
  to: personalInfo.email,
  su: contactSubject,
})}`;

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Certifications", href: "#certifications" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Mindset", href: "#brand" },
  { label: "Direction", href: "#direction" },
  { label: "Contact", href: "#contact" },
];

export const certifications = [
  {
    name: "Applied AI Foundations",
    issuer: "OpenAI Academy",
    issued: "25 December 2026",
    icon: BrainCircuit,
    verification: {
      label: "Verify badge",
      url: "https://www.credential.net/a28db2e5-59f5-40d2-873d-bc5e9353dfda",
    },
  },
  {
    name: "AI Foundations",
    issuer: "OpenAI Academy",
    issued: "23 December 2026",
    icon: BrainCircuit,
    verification: {
      label: "Verify certificate",
      url: "https://www.credential.net/3aae85cf-1708-454e-a2e4-56848fed3fc0",
    },
  },
  {
    name: "Building Effective Human-Agent Teams (Beta)",
    issuer: "Claude Academy",
    issued: "20 December 2026",
    icon: UsersRound,
    verification: {
      label: "Verify badge",
      url: "https://academy.claude.com/verify/c1935290a79ecb2c129f86a5bffe568e",
    },
  },
  {
    name: "Aviation Security Certificates",
    issuer: "Croatian Civil Aviation Agency",
    issued: "11 June 2026",
    icon: Plane,
    details: [
      { label: "M1, M3", value: "Valid until 26 May 2029" },
      { label: "M4, M5", value: "Valid until 26 May 2031" },
    ],
  },
  {
    name: "120-Hour TESOL/TEFL Certificate",
    issuer: "World TESOL Academy",
    issued: "2026",
    icon: BookOpen,
    details: [{ label: "Credential ID", value: "WTA222130217" }],
  },
];

export const experience = [
  {
    company: "Zagreb Airport",
    role: "Security Operator",
    dates: "2025 – Present",
    location: "Zagreb, Croatia",
    description: "At Franjo Tuđman Airport, I screen passengers, staff and baggage, operate X-ray equipment, control access to restricted areas and respond to incidents. I explain the screening process to passengers and work with colleagues across the airport.",
  },
  {
    company: "Dubrovnik Airport",
    role: "Security Operator",
    dates: "2025",
    location: "Dubrovnik, Croatia",
    description: "At Ruđer Bošković Airport, I guided passengers through screening, screened staff and baggage, and coordinated with airport authorities and security teams.",
  },
  {
    company: "Marriott Hotels",
    role: "Guest Experience Expert",
    dates: "2023 – 2025",
    location: "Skopje, North Macedonia",
    description: "I managed front desk check-ins, check-outs, reservations and billing. I worked with hotel departments to resolve guest concerns and arrange welcome amenities.",
  },
  {
    company: "Charlie’s Stationery",
    role: "Sales & Printing Assistant",
    dates: "2022 – 2023",
    location: "Malta",
    description: "I helped customers with print orders, scanning and product selection. I coordinated production deadlines and looked after email, data entry and supplies.",
  },
  {
    company: "Wine Bar & Restaurant Forca",
    role: "Waiter",
    dates: "2021 – 2022",
    description: "I welcomed guests, handled reservations, took orders and kept the service area ready throughout each shift.",
  },
  {
    company: "Sport Vision",
    role: "Sales Assistant",
    dates: "2021 – 2022",
    description: "I helped customers find products, recommended options based on their needs and handled checkout.",
  },
  {
    company: "Carpe Diem Beach",
    role: "Assistant Waiter",
    dates: "2021",
    location: "Hvar, Croatia",
    description: "During a three-month season, I prepared the service area, took orders and served food and drinks alongside the team during busy shifts.",
  },
  {
    company: "Johnson Matthey",
    role: "Security Operator",
    dates: "2020 – 2021",
    location: "Skopje, North Macedonia",
    description: "As a licensed guard with NIKOB Security, I patrolled the site, monitored surveillance equipment and controlled entry to the premises.",
  },
];

export const skillGroups = [
  {
    title: "Security & Operations",
    icon: ScanLine,
    skills: ["Airport screening", "X-ray operation", "Access control", "Procedure compliance", "Risk awareness", "Incident response"],
  },
  {
    title: "Customer Service",
    icon: Headphones,
    skills: ["Guest relations", "Professional communication", "Problem solving", "Complaint handling", "Multicultural communication", "Conflict resolution"],
  },
  {
    title: "Digital Skills",
    icon: Gamepad2,
    skills: ["Game development", "Unity", "Blender", "AI-assisted workflows"],
  },
  {
    title: "Personal Strengths",
    icon: UserRoundCheck,
    skills: ["Discipline", "Reliability", "Adaptability", "Composure under pressure", "Teamwork", "Time management"],
  },
  {
    title: "Career Interests",
    icon: BookOpen,
    skills: ["English teaching", "Copywriting", "iGaming risk and fraud", "IT and cybersecurity", "Artificial intelligence"],
  },
];
