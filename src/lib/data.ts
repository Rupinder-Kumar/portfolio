export const profile = {
  name: "Rupinder Kumar",
  role: "Senior Frontend Engineer",
  tagline: "React.js, TypeScript & AI-native development",
  location: "Bengaluru, India",
  email: "rupinder3972@gmail.com",
  phone: "+91-9041396394",
  linkedin: "https://linkedin.com/in/rupinder-kumar-15aba176",
  summary:
    "Senior Frontend Engineer with 9+ years of experience architecting and building enterprise SaaS products and large-scale web applications using React.js, TypeScript, Next.js, and modern state management (Redux, Zustand, Redux Saga). Deep expertise in frontend architecture, component library design, analytics dashboards, performance optimization, and design-system driven UI development, with working knowledge of Node.js for API integration. AI-native developer with hands-on, daily use of Claude Code and GitHub Copilot to accelerate delivery, refactoring, and code quality across the development lifecycle. Delivered large-scale frontend solutions across warehouse management, logistics, healthcare, and employee experience domains while collaborating with global, distributed teams in Agile environments.",
  availability:
    "Immediate joiner — 0 day notice period. Open to relocation and visa sponsorship.",
};

export const skills = {
  Frontend: [
    "React.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Next.js",
    "Micro-frontends",
    "Redux / Redux Saga / Redux Toolkit",
    "Zustand",
    "Tailwind CSS",
    "Storybook",
  ],
  "AI-native development": [
    "Claude Code",
    "GitHub Copilot",
    "AI-assisted code review",
    "Prompt-driven workflows",
  ],
  "Backend & APIs": ["Node.js", "Express.js", "REST APIs", "MongoDB"],
  Tooling: ["Git", "Jenkins", "CI/CD", "Webpack", "Jira", "Postman"],
};

export type TimelineItem = {
  company: string;
  role: string;
  period: string;
  points: string[];
};

export const timeline: TimelineItem[] = [
  {
    company: "HCLSoftware",
    role: "Senior Software Engineer III",
    period: "Nov 2025 — Jun 2026",
    points: [
      "Contributed to HCL BigFix DEX, an enterprise digital employee experience analytics platform.",
      "Architected micro-frontend modules for independent, scalable feature development across teams.",
      "Built KPI dashboards and real-time monitoring for endpoint health, crashes, and productivity tracking.",
      "Adopted Claude Code and GitHub Copilot into daily workflow to speed up implementation and debugging.",
    ],
  },
  {
    company: "Blue Yonder",
    role: "Senior Software Engineer",
    period: "Mar 2022 — Nov 2025",
    points: [
      "Led modernization of a warehouse management platform spanning 600+ business capabilities.",
      "Built reusable UI component libraries and drag-and-drop form builders.",
      "Improved critical rendering workflows by ~2x through architectural refactoring.",
      "Mentored junior engineers and championed engineering best practices.",
    ],
  },
  {
    company: "Accion Labs",
    role: "Software Engineer",
    period: "Mar 2020 — Mar 2022",
    points: [
      "Led migration of enterprise logistics applications from Angular to React.",
      "Built parcel scanning, geolocation tracking, and operational dashboard features.",
      "Implemented Redux Saga for scalable state management with TypeScript.",
    ],
  },
  {
    company: "Firminiq Systems",
    role: "Software Engineer",
    period: "Sep 2019 — Feb 2020",
    points: [
      "Built healthcare and workplace monitoring applications with React, TypeScript, and Next.js.",
      "Developed patient monitoring dashboards and reporting modules.",
    ],
  },
  {
    company: "Manras Technologies",
    role: "Frontend Developer",
    period: "Mar 2018 — Jun 2019",
    points: [
      "Developed Salesforce CRM interfaces using Lightning Components.",
      "Built reusable frontend modules for enterprise applications.",
    ],
  },
  {
    company: "1Solutions.biz",
    role: "Frontend Developer",
    period: "Mar 2017 — Mar 2018",
    points: [
      "Developed responsive web applications for multiple clients.",
      "Owned frontend delivery end-to-end, from requirements through deployment.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Technology, Computer Science & Engineering",
  school: "Punjab Technical University",
  period: "2014 — 2017",
};

export const certifications = [
  "React Certification — HackerRank",
  "AI For Everyone — DeepLearning.AI",
  "OWASP API Security Overview",
  "CI/CD Foundations",
  "JavaScript Intermediate",
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string[];
  tech: string[];
  year: string;
  featured?: boolean;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "techtinder",
    title: "TechTinder",
    category: "Full-stack · Developer networking platform",
    summary:
      "A full-stack platform that helps engineers discover, connect, and collaborate based on skills, interests, and career goals.",
    description: [
      "TechTinder is a developer networking platform built to make it easier for engineers to find collaborators with complementary skills. It covers the full product loop: registration, profiles, a discovery feed, connection requests, search, and skill-based matching.",
      "The frontend is built with React, React Router, and Redux Toolkit for state, with Axios for data fetching and a Tailwind / Daisy UI combination for the interface. The backend is a Node.js and Express.js API with JWT authentication, Bcrypt password hashing, and MongoDB via Mongoose for data modelling.",
      "Infrastructure is containerised with Docker and served through Nginx, deployed on AWS EC2/ECS. Profile images are stored in S3 and delivered through CloudFront CDN for fast, cached delivery.",
    ],
    tech: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Docker",
      "AWS",
    ],
    year: "2026",
    featured: true,
    links: [
      {
        label: "Github Repository",
        href: "https://github.com/Rupinder-Kumar/TechTinder",
      },
    ],
  },
  {
    slug: "habitable-planets",
    title: "Exploring Habitable Planets",
    category: "Full-stack · Data analysis",
    summary:
      "A full-stack application that analyses NASA Kepler spacecraft data to help identify potentially habitable exoplanets.",
    description: [
      "Built to make sense of a large, technical public dataset, this application processes data from NASA\u2019s Kepler mission and surfaces candidates that meet known habitability criteria.",
      "The React.js frontend presents the dataset through filterable, sortable views designed for quick scanning of large result sets, while a Node.js backend handles data processing and serves the filtered results through a REST API.",
    ],
    tech: ["React", "Node.js", "REST API", "Data Visualization"],
    year: "2024",
    featured: true,
    links: [
      {
        label: "Github Repository",
        href: "https://github.com/Rupinder-Kumar/nasa-project",
      },
    ],
  },
  {
    slug: "warehouse-platform-modernization",
    title: "Warehouse Platform Modernization",
    category: "Enterprise · Blue Yonder",
    summary:
      "Led the frontend modernization of a warehouse management platform spanning 600+ business capabilities.",
    description: [
      "At Blue Yonder, I led the modernization of a large warehouse management platform used across global logistics operations, spanning over 600 distinct business capabilities.",
      "This included building high-performance React.js applications for workflow management, analytics, and operational dashboards, alongside reusable UI component libraries and drag-and-drop form builders that cut feature delivery time and improved long-term maintainability.",
      "Working closely with backend teams on REST API design across Node.js and Spring Boot services, I also drove architectural refactoring that achieved roughly a 2x improvement in critical rendering workflows.",
    ],
    tech: ["React", "TypeScript", "Redux", "Node.js", "Spring Boot", "Jenkins"],
    year: "2022 — 2025",
    featured: true,
  },
  {
    slug: "bigfix-dex-analytics",
    title: "BigFix DEX Analytics Dashboards",
    category: "Enterprise · HCLSoftware",
    summary:
      "Architected micro-frontend analytics dashboards for an enterprise digital employee experience platform.",
    description: [
      "HCL BigFix DEX is an enterprise SaaS platform for digital employee experience analytics. I architected micro-frontend modules that let teams ship dashboard features independently without blocking on a shared release.",
      "I built KPI visualizations and real-time monitoring views for endpoint health, crashes, freezes, and productivity tracking, optimizing rendering for high-volume, real-time data using React.js and Zustand.",
    ],
    tech: ["React", "Zustand", "Micro-frontends", "Data Visualization"],
    year: "2025 — 2026",
  },
];
