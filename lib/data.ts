// All content is taken from Abdul Nabeel A's CV. Edit here; components read from this file.

export const site = {
  name: "Abdul Nabeel A",
  firstName: "Abdul",
  lastName: "Nabeel A",
  role: "Full Stack Developer",
  title: "Full Stack Developer | MERN Stack | Next.js | TypeScript",
  location: "Calicut, Kerala, India",
  email: "abdulnabeel054@gmail.com",
  github: "https://github.com/abdulnabeell",
  githubHandle: "abdulnabeell",
  linkedin: "https://linkedin.com/in/abdulnabeel",
  linkedinHandle: "in/abdulnabeel",
  resume: "/resume/Abdul_Nabeel_A_Resume.pdf",
  // Your public address, used for SEO tags, the sitemap and link previews.
  // On Vercel it is picked up automatically; set NEXT_PUBLIC_SITE_URL once you add a custom domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  description:
    "Abdul Nabeel A is a Full Stack Developer in Calicut, Kerala, building SaaS platforms, web applications and client websites with React, Next.js, Node.js, TypeScript, PostgreSQL, MongoDB and AWS.",
  availability: "Open to new opportunities",
};

export const hero = {
  headline: "Full Stack Developer building scalable digital experiences.",
  intro:
    "I build modern web applications, SaaS platforms and responsive digital products using React, Next.js and Node.js.",
};

export const about = [
  "I'm a Full Stack Developer passionate about building useful digital products and solving real-world problems through technology.",
  "With experience developing SaaS platforms and client websites, I work across frontend and backend development, API design, database optimization and cloud deployment.",
  "I enjoy transforming ideas into reliable, scalable and user-friendly applications.",
];

export const aboutFacts = [
  { label: "Experience", value: "1.5 years" },
  { label: "Based in", value: "Calicut, Kerala" },
  { label: "Focus", value: "SaaS, web apps, client websites" },
  { label: "Core stack", value: "React, Next.js, Node.js, TypeScript" },
];

export type Metric = { value: string; label: string };
export type Job = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  metrics?: Metric[];
  highlights: string[];
};

export const experience: Job[] = [
  {
    role: "Full Stack Developer",
    company: "Acculead International",
    location: "Calicut, Kerala",
    period: "May 2026 – Present",
    current: true,
    highlights: [
      "Shipped full-stack features across 3 client products, including the Catlo.ai SaaS platform and 2 business websites, using React.js, Next.js, Node.js and Express.js.",
      "Engineered catalog management, AI-generated product descriptions, branded PDF export and role-based team permissions for Catlo.ai, an AI-powered catalog SaaS platform.",
      "Launched 2 responsive, SEO-optimized corporate websites for construction and facade-engineering clients, with project portfolios and WhatsApp lead capture.",
      "Designed RESTful APIs with request validation, centralized error handling and optimized PostgreSQL queries for relational data.",
    ],
  },
  {
    role: "MERN Stack Developer Intern",
    company: "Future By Catalyst",
    location: "Calicut, Kerala",
    period: "June 2025 – May 2026",
    metrics: [
      { value: "40%", label: "faster average API response with Redis caching" },
      { value: "35%", label: "less query execution time after schema tuning" },
      { value: "<100ms", label: "live notifications over WebSocket" },
      { value: "15+", label: "REST API endpoints built" },
    ],
    highlights: [
      "Reduced average API response time by 40% by adding Redis caching to high-frequency read operations, lowering peak database load.",
      "Cut query execution time by 35% by tuning MongoDB and PostgreSQL schemas to each data access pattern.",
      "Delivered live notifications in under 100ms by adding WebSocket communication to 3 platform features, eliminating polling.",
      "Built 15+ REST API endpoints for authentication, data sync and third-party integrations with full input validation.",
      "Containerized microservices with Docker Compose and deployed them to AWS EC2 and S3 for staging and production.",
      "Secured all portals with JWT and role-based access control, maintaining zero unauthorized access incidents.",
    ],
  },
];

export const skills: { category: string; items: string[] }[] = [
  { category: "Languages", items: ["JavaScript", "TypeScript", "SQL", "HTML5", "CSS3"] },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Redux", "Context API", "Tailwind CSS", "Responsive Design"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "WebSocket", "Microservices", "JWT", "RBAC"],
  },
  { category: "Databases", items: ["PostgreSQL", "MongoDB", "Mongoose", "Redis"] },
  {
    category: "Cloud & tools",
    items: [
      "AWS",
      "EC2",
      "S3",
      "Docker",
      "Docker Compose",
      "Vercel",
      "Render",
      "CI/CD",
      "Git",
      "Postman",
      "OpenAI API",
      "GitHub Copilot",
    ],
  },
];

export type Project = {
  name: string;
  kind: string;
  /** Where the work was done, e.g. the employer. */
  context?: string;
  description: string;
  /** What Abdul built on the project, from the CV. */
  built: string[];
  url?: string;
  domain?: string;
  tech?: string[];
  /** Path under /public, e.g. "/projects/catlo.webp" (16:10). Leave empty to show the neutral placeholder. */
  image?: string;
  /** Tiny base64 preview shown while the image loads. */
  blur?: string;
};

export const projects: Project[] = [
  {
    name: "Catlo.ai",
    kind: "AI product catalog SaaS",
    context: "Acculead International",
    description:
      "Worked on an AI-powered catalog SaaS platform with shareable catalog links, website embeds, drag-and-drop category ordering and AI-generated product descriptions.",
    built: [
      "Catalog management",
      "AI-generated product descriptions",
      "Branded PDF export",
      "Role-based team permissions",
      "Auto-updating shareable catalog links",
      "Website embeds",
      "Drag-and-drop category ordering",
    ],
    url: "https://catlo.ai",
    domain: "catlo.ai",
    tech: ["React.js", "Next.js", "Node.js", "Express.js"],
    image: "/projects/catlo.webp",
    blur: "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAwAgCdASoQAAoAAoBCJZwC7H8AGCFWAFG/4AD++0m5F5G5V+RX906E9gFiLt1383A7Aqg4uqxliJm2uOI2nm5zj2NYPIJVr1hepZMAAAA=",
  },
  {
    name: "MGM Artisan Glaziers",
    kind: "Corporate website",
    context: "Acculead International",
    description:
      "Built a corporate website presenting five service lines and a project portfolio covering hotels, malls and hospitals, with WhatsApp lead capture.",
    built: [
      "Five service-line pages",
      "Hotel, mall and hospital project portfolio",
      "Enquiries routed straight to WhatsApp",
      "Responsive, SEO-optimized build",
    ],
    url: "https://mgmartisan.com",
    domain: "mgmartisan.com",
    image: "/projects/mgm.webp",
    blur: "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADQAQCdASoQAAoAAoBCJYwCsADpzvFiCAD++B4Vnmm7tyeI5/i1aa6d5n1QWJ0BBjvByuTph9KyvvCPO+7y9Qa7/q+itmGxqJhllE5s8NAAAA==",
  },
  {
    name: "Yes Green Builders",
    kind: "Business website",
    context: "Acculead International",
    description:
      "Developed a responsive website showcasing construction and interior services, past projects and lead-generation channels.",
    built: [
      "8 construction and interior service pages",
      "Past-projects showcase",
      "3 lead channels: WhatsApp, phone and email",
    ],
    url: "https://yesgreenbuilders.com",
    domain: "yesgreenbuilders.com",
    image: "/projects/yes-green.webp",
    blur: "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAwAgCdASoQAAoAAoBCJQBOgMX6396w76y4AAD2sdL3DZcXDZllpq4u4zPy/bbv3G5NaWWJFf2B5CcimBxhkSyh0GvW8pJKYGwhbIP4y9jkxU++Fhh+S4rssMkFsC0E+42svOgikXCaHBAUwwwgAA==",
  },
  {
    name: "Hospitality Guest Management System",
    kind: "Real-time web application",
    description:
      "Developed real-time guest request tracking for hotel staff, digital amenity requests and automated Google Review prompts.",
    built: ["Real-time guest request tracking", "Digital amenity requests", "Automated Google Review prompts"],
    tech: ["MERN", "PostgreSQL", "Redis", "WebSocket", "Docker", "AWS"],
  },
  {
    name: "Cherry Doodle",
    kind: "E-commerce platform",
    description:
      "Built a responsive storefront with reusable product, cart and checkout components, plus an admin portal for products and orders.",
    built: ["Reusable product, cart and checkout components", "Admin portal for products and orders"],
    url: "https://cherrydoodle.in",
    domain: "cherrydoodle.in",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/projects/cherry-doodle.webp",
    blur: "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADwAQCdASoQAAoAAoBCJQBOgCICqgcDgAAA/vl5VNHcZhWnQ6Cjc9HAXu08fIA8Lgl5uTuk8KAAAA==",
  },
];

export const education = {
  degree: "B.Sc. Computer Science",
  school: "University of Calicut, Kerala",
  period: "2022 – 2025",
};

export const certifications = [
  { name: "Node.js Certification", issuer: "OneRoadmap", year: "2024" },
  { name: "Prompt Engineering with GitHub Copilot", issuer: "Microsoft", year: "2024" },
  { name: "Emerging Technologies Workshop", issuer: "Tata Elxsi", year: "2024" },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];
