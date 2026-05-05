export const identity = {
  name: "Arwa Mohamed Salah",
  photoSrc: "/arwa.png",
  titles: [
    "Frontend Developer",
    "Mobile App Developer",
    "UI/UX Designer",
  ] as const,
  location: "Aswan, Egypt",
  focus:
    "Frontend Developer || Mobile App Developer || UI/UX Designer — bridging design and code for modern web & cross‑platform mobile apps.",
  email: "arwamohamedsalah05@gmail.com",
  phone: "+20 1020237237",
  links: {
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
  },
};

export const about = {
  headline: "Design-minded developer who ships pixel-perfect products.",
  summary: [
    "Passionate Full Stack Developer with expertise in modern web technologies and cross‑platform mobile development.",
    "Strong technical foundation in Front‑End Development and UI/UX Design — turning complex requirements into intuitive wireframes and high‑fidelity prototypes, then translating them into scalable, maintainable code.",
    "Business-aware mindset supported by an Accounting background, helping align product decisions with real-world goals.",
  ],
  bullets: [
    "Recently completed intensive training at ITI across Software Fundamentals, Front‑End, Mobile, and UI/UX tracks (2024–2026).",
    "Experienced in delivering freelance projects and building scalable digital solutions.",
    "Strong focus on user‑centric design, accessibility, performance, and modern brand styling.",
  ],
};

export const experiences = [
  {
    period: "2024–2025",
    title: "ITI Intensive Training Camp — Software Fundamentals",
    description:
      "Software fundamentals, networking basics, operating systems, Linux, and core CS topics (data structures & algorithms).",
  },
  {
    period: "2025",
    title: "ITI Intensive Training Camp — Front‑End & Cross‑Platform Mobile",
    description:
      "Built responsive, component-driven UIs for web and mobile with strong UX focus and modern styling systems.",
  },
  {
    period: "2026",
    title: "ITI Intensive Training Camp — UI/UX Design",
    description:
      "End‑to‑end UI/UX process: user research, flows, wireframes, high‑fidelity UI, and interactive prototypes in Figma.",
  },
] as const;

export const projects = [
  {
    name: "ITI Graduation Project (Flucca)",
    type: "Full Stack Web/Mobile Application",
    highlight:
      "Nile boat booking platform across web and mobile with MERN + React Native, JWT authentication, and Agile delivery.",
    tags: ["React", "React Native", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    cta: { label: "View Case", href: "#" },
    mock: "ios",
  },
  {
    name: "Magdi Yacoub Foundation Website",
    type: "Healthcare Institution (Team Project)",
    highlight:
      "Front website with accessibility-first responsive design, donation flow, and volunteer registration experience.",
    tags: ["React", "Tailwind CSS", "Accessibility", "Responsive Design"],
    cta: { label: "View", href: "#" },
    mock: "web",
  },
  {
    name: "Service Provider Platform (Khaylak)",
    type: "Freelance Project",
    highlight:
      "Service provider platform with JWT authentication, service catalog, and mobile-first UX optimized for SEO.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    cta: { label: "Details", href: "#" },
    mock: "web",
  },
  {
    name: "Kafaa ElMetmiza Website",
    type: "Freelance Project",
    highlight:
      "Professional business website with responsive layout, interactive UI elements, contact forms, and social media integration.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    cta: { label: "View", href: "#" },
    mock: "web",
  },
  {
    name: "Masftco",
    type: "Freelance Full‑Stack Project",
    highlight:
      "MERN business application with secure API integration, scalable MongoDB schema, and optimized performance.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Redux"],
    cta: { label: "Details", href: "#" },
    mock: "web",
  },
  {
    name: "TAM ALARABIYA",
    type: "Full‑Stack E‑commerce Project",
    highlight:
      "Complete e‑commerce solution with category management, responsive UI, secure backend, inventory and order flows, and production deployment.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
    cta: { label: "Details", href: "#" },
    mock: "web",
  },
] as const;

export const uxCaseStudies = [
  {
    name: "Flucca — UI/UX Case Study (Mobile App)",
    description:
      "Led end‑to‑end design: research, personas, user flows, wireframes, high‑fidelity UI, and interactive Figma prototype.",
    href: "#",
  },
  {
    name: "Homa — Home Services Website",
    description:
      "Full responsive UI/UX case study: user research, flows, wireframes, high‑fidelity screens, and interactive prototype in Figma.",
    href: "#",
  },
  {
    name: "PingPong Game",
    description:
      "A playful interaction case study focused on motion, feedback, and clarity.",
    href: "#",
  },
  {
    name: "HealthCare — AI Doctor Booking Platform",
    description:
      "UI/UX for booking journey with accessibility focus and AI-based doctor recommendation flow.",
    href: "#",
  },
  {
    name: "Thrifting — Second‑Hand Fashion Marketplace",
    description:
      "A marketplace UX: filters, trust signals, listing clarity, and conversion-minded UI.",
    href: "#",
  },
] as const;

export const techStack = {
  "Frontend Languages": ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Sass"],
  "Frameworks/Libraries": ["React.js", "Next.js", "React Native", "Express.js"],
  Styling: ["Tailwind CSS", "Bootstrap 5", "Material UI", "Responsive Design"],
  "UI/UX & Visual Identity": [
    "User Research",
    "Interaction Design",
    "Design Systems",
    "UX Writing",
    "Usability Testing",
    "Modern Brand Styling",
    "Figma Prototyping",
  ],
  Backend: ["Node.js", "PHP", "RESTful APIs", "JWT Authentication"],
  "Cross‑Platform": ["React Native", "Flutter", "Dart"],
  Databases: ["MongoDB", "SQL"],
  "Cloud & Platforms": ["Firebase", "AWS", "Azure", "Google Cloud"],
  "Tools & Version Control": ["Git", "GitHub"],
  Fundamentals: ["Network Fundamentals", "Operating Systems & Linux", "Data Structures & Algorithms"],
} as const;

export const skillBubbles = [
  "React",
  "Next.js",
  "React Native",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Bootstrap",
  "Material UI",
  "Node.js",
  "Express",
  "REST APIs",
  "JWT",
  "MongoDB",
  "SQL",
  "Flutter",
  "Dart",
  "Figma",
  "UX Research",
  "Usability Testing",
] as const;

export const education = [
  {
    period: "2019 – 2023",
    title: "Bachelor of Commerce — Accounting (Good Grade)",
    org: "Faculty of Commerce (English Section), Aswan University",
  },
] as const;

