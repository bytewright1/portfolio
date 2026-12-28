/** All portfolio content, constants, media, links, and labels migrated from old portfolio. */

export const IMAGES = {
  avatar: "/profile.png",
  portrait: "/profile.png",
  taskManagerProject: "https://framerusercontent.com/assets/bfWflSyiePvgWvTpfV3BH9mRIY.png",
  footerCta: "https://framerusercontent.com/assets/9fw8QpQh9MDfYPE7lBglCTPZEU.png",
} as const;

export const PROFILE = {
  name: "Aravindhan Senthilkumar",
  firstName: "Aravindhan",
  initials: "AS",
  title: "Full Stack Mobile Developer",
  headline: [
    "React Native",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Redux Toolkit",
  ],
  location: "Tiruchirappalli, Tamil Nadu, India",
  bio: "I'm a passionate React Native developer with a strong foundation in building cross-platform mobile applications. My skills extend to full-stack development, including MongoDB, Express.js, and Node.js, along with API integration. I'm proficient in Git and always eager to learn new technologies to build efficient, user-centric solutions. I have a problem-solving mindset and a collaborative approach, and I thrive in dynamic environments where I can contribute to meaningful projects. I'm seeking opportunities to apply my skills, grow as a developer, and make a positive impact in mobile app development.",
  heroDescription:
    "I build cross-platform mobile applications and full-stack products using React Native, TypeScript, Node.js and MongoDB, with a strong focus on scalable architecture and user experience.",
  email: "",
  github: "",
  linkedin: "https://www.linkedin.com/in/aravindhan-senthilkumar-199355310/",
  resume: "/resume/aravindhan-senthilkumar-resume.pdf",
  avatarImage: IMAGES.avatar,
  profileImage: IMAGES.portrait,
  availableForWork: true,
  availabilityText: "Open to opportunities",
  currentCompany: "Looperex Technologies",
  professionalStartDate: "2025-04-01",
} as const;

export const HERO_STATS = [
  { type: "experience" as const, label: "Professional Experience" },
  { value: "Web + Mobile", label: "Development" },
  { value: "Full Stack", label: "Engineering" },
  { value: "Cross Platform", label: "Applications" },
];

export const CAPABILITIES = [
  {
    title: "Mobile Development",
    description:
      "Cross-platform mobile applications built with React Native and TypeScript.",
    icon: "Smartphone",
  },
  {
    title: "Frontend Development",
    description:
      "Responsive web interfaces built with React and modern frontend patterns.",
    icon: "Monitor",
  },
  {
    title: "Backend Development",
    description:
      "REST APIs and application services using Node.js and Express.js.",
    icon: "Server",
  },
  {
    title: "Database Development",
    description: "Application data modeling and persistence using MongoDB.",
    icon: "Database",
  },
] as const;

export const SKILL_GROUPS = [
  {
    id: "mobile",
    title: "Mobile Development",
    skills: [
      "React Native",
      "Redux Toolkit",
      "Expo",
      "Cross-platform Development",
      "Push Notifications",
      "REST API Integration",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    skills: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "Vite",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "RTK Query",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication",
      "Authorization",
      "Webhooks",
    ],
  },
  {
    id: "database",
    title: "Database",
    skills: ["MongoDB", "Mongoose"],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    skills: ["Git", "GitHub", "Postman", "Docker", "Nginx", "Linux"],
  },
  {
    id: "additional",
    title: "Additional Experience",
    skills: [
      "API Integration",
      "Role Based Access Control",
      "File Uploads",
      "PDF Generation",
      "Push Notifications",
      "Real-time Communication",
      "Video Calling",
      "WhatsApp API Integration",
    ],
  },
] as const;

export const SKILL_ICONS: Record<string, string> = {
  HTML5: "https://framerusercontent.com/assets/QUMZjLBEaefCugbhkaTAFcprOWQ.svg",
  CSS3: "https://framerusercontent.com/assets/CPCoZIHh5IhKplr3oPeQOTLRy4A.svg",
  JavaScript:
    "https://framerusercontent.com/assets/U4WwaSswiaWDacNalJbEKDXNj7w.png",
  "React.js":
    "https://framerusercontent.com/assets/1XkLbWWmnowcE9PvrezLNvsFZw.png",
  "React Native":
    "https://framerusercontent.com/assets/1XkLbWWmnowcE9PvrezLNvsFZw.png",
  "Redux Toolkit":
    "https://framerusercontent.com/assets/dMTyUNYFKn4FNDoOM2XVPeWLI.png",
  "Tailwind CSS":
    "https://framerusercontent.com/assets/ntr6KUGqNxMQW1AP6w7IPChNIM.png",
  TypeScript:
    "https://framerusercontent.com/assets/wfmZJb4V5pKZfdVVDZx1fggVXU.png",
  Git: "https://framerusercontent.com/assets/RMsp0LaPuNuXwPhZgGHJWTPZWLY.svg",
};

export const EXPERTISE = [
  {
    title: "React Native Development",
    description:
      "Building cross-platform mobile applications using React Native, TypeScript and reusable component architecture.",
    icon: "Smartphone",
  },
  {
    title: "Frontend Development",
    description:
      "Creating responsive and maintainable interfaces with React.js, TypeScript and modern state management.",
    icon: "Monitor",
  },
  {
    title: "Backend Development",
    description:
      "Building application services and REST APIs using Node.js and Express.js.",
    icon: "Server",
  },
  {
    title: "Database Development",
    description:
      "Working with MongoDB and Mongoose for data modeling and application persistence.",
    icon: "Database",
  },
  {
    title: "API Integration",
    description:
      "Connecting frontend and mobile applications to internal and third-party APIs.",
    icon: "Plug",
  },
  {
    title: "Problem Solving",
    description:
      "Debugging application issues and turning product requirements into maintainable technical solutions.",
    icon: "Wrench",
  },
] as const;

export const PROJECTS = [
  {
    id: "mobile-task-manager",
    slug: "mobile-task-manager",
    title: "Cross-Platform Task Manager",
    category: "React Native Application",
    shortDescription:
      "A clean cross-platform productivity application for creating, organizing and tracking personal tasks.",
    description:
      "A portfolio demonstration project focused on React Native application architecture, TypeScript, local state management and a clean mobile-first user experience.",
    technologies: ["React Native", "TypeScript", "Redux Toolkit", "REST API"],
    features: [
      "Create and manage tasks",
      "Task status tracking",
      "Reusable mobile UI components",
      "Centralized application state",
      "Responsive Android and iOS layout",
      "API-ready architecture",
    ],
    problem:
      "Many task management apps are either overly bloated or lack clean state management across platforms.",
    solution:
      "Engineered a lightweight, performant mobile app leveraging Redux Toolkit for state synchronization, clean component composition, and smooth touch transitions.",
    responsibilities: [
      "Architected cross-platform component hierarchy in React Native with TypeScript.",
      "Configured centralized Redux Toolkit store for offline-first task updates.",
      "Built custom responsive mobile UI components with smooth feedback animations.",
    ],
    challenges: [
      "Ensuring consistent layout rendering across varied screen density ratios on mobile devices.",
    ],
    learnings: [
      "Deepened expertise in mobile state immutability patterns and React Native performance tuning.",
    ],
    image: IMAGES.taskManagerProject,
    alt: "Cross-Platform Task Manager Mockup",
    source: "",
    live: "",
  },
] as const;

export const EXPERIENCES = [
  {
    id: "looperex-full-stack-developer",
    title: "Full Stack Developer — Looperex Technologies",
    company: "Looperex Technologies",
    role: "Full Stack Developer",
    employmentType: "Full-time",
    workMode: "On-site",
    location: "Trichy, Tamil Nadu, India",
    duration: "Apr 2025 — Present",
    contributions: [
      "Build and maintain responsive web and cross-platform mobile application features using React, React Native and TypeScript.",
      "Develop and integrate REST APIs using Node.js and Express.js while working with MongoDB for application data.",
      "Manage application state and API communication using Redux Toolkit and RTK Query to create maintainable frontend workflows.",
      "Collaborate on real-world product features, troubleshoot application issues and contribute to production-ready solutions across the full stack.",
    ],
    technologies: [
      "TypeScript",
      "React.js",
      "React Native",
      "Node.js",
      "MongoDB",
      "Redux Toolkit",
    ],
  },
] as const;

export const EDUCATION = [
  {
    id: "btech-fisheries-engineering",
    degree: "B.Tech, Fisheries Engineering",
    institution: "College of Fisheries Engineering",
    duration: "",
  },
  {
    id: "hsc-vairams",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Vairams Matric Hr. Sec. School",
    duration: "Jun 2017 — Apr 2019",
  },
] as const;

export const LEARNING_TOPICS = [
  "Advanced TypeScript",
  "React Native Architecture",
  "System Design",
  "Backend Scalability",
  "Application Performance",
  "Docker",
  "Cloud Infrastructure",
  "AI-powered Applications",
] as const;

export const CONTENT = {
  site: {
    name: PROFILE.name,
    initials: PROFILE.initials,
    avatar: PROFILE.avatarImage,
    portrait: PROFILE.profileImage,
    contact: "/#contact",
    cv: PROFILE.resume,
    copyright: `© ${new Date().getFullYear()} — ${PROFILE.name}. All Rights reserved`,
  },
  nav: [
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    // { label: "Education", href: "/#education" },
  ],
  hero: {
    status: PROFILE.availabilityText,
    title: `${PROFILE.title}.`,
    description: PROFILE.heroDescription,
    worksLabel: "See my works",
    contactLabel: "Contact Me",
  },
  headings: {
    about: {
      caption: "ABOUT ME",
      title: "Engineering Across Mobile & Full Stack",
      description: PROFILE.bio,
    },
    skills: {
      caption: "TECH STACK",
      title: "Tools I Build With",
      description:
        "A curated set of technologies I rely on to build cross-platform mobile apps and full-stack products",
    },
    projects: {
      caption: "PROJECTS",
      title: "Projects I’ve Shipped",
      description:
        "A focused look at how I architect mobile and full-stack experiences from problem to solution",
    },
    experience: {
      caption: "EXPERIENCE",
      title: "Where I’ve Worked",
      description:
        "A summary of my professional journey and the impact I’ve made",
    },
    expertise: {
      caption: "EXPERTISE",
      title: "Engineering Focus Areas",
      description:
        "Core technical pillars I apply when designing, building, and scaling applications",
    },
    education: {
      caption: "EDUCATION & LEARNING",
      title: "Academic Background & Growth",
      description:
        "Formal education alongside the engineering topics I am actively exploring",
    },
    contact: {
      caption: "CONTACT",
      title: "Let's build something meaningful",
      description:
        "I'm open to software development opportunities, especially roles involving React Native, TypeScript and full-stack product development.",
    },
  },
  ticker: [
    {
      image:
        "https://framerusercontent.com/assets/1XkLbWWmnowcE9PvrezLNvsFZw.png",
      alt: "React & React Native",
    },
    {
      image:
        "https://framerusercontent.com/assets/wfmZJb4V5pKZfdVVDZx1fggVXU.png",
      alt: "TypeScript",
    },
    {
      image:
        "https://framerusercontent.com/assets/dMTyUNYFKn4FNDoOM2XVPeWLI.png",
      alt: "Redux Toolkit",
    },
    {
      image:
        "https://framerusercontent.com/assets/U4WwaSswiaWDacNalJbEKDXNj7w.png",
      alt: "JavaScript",
    },
    {
      image:
        "https://framerusercontent.com/assets/ntr6KUGqNxMQW1AP6w7IPChNIM.png",
      alt: "Tailwind CSS",
    },
    {
      image:
        "https://framerusercontent.com/assets/RMsp0LaPuNuXwPhZgGHJWTPZWLY.svg",
      alt: "Git",
    },
    {
      image:
        "https://framerusercontent.com/assets/QUMZjLBEaefCugbhkaTAFcprOWQ.svg",
      alt: "HTML5",
    },
  ],
  footer: {
    title: "Have an opportunity or project in mind?",
    description:
      "I'm interested in building useful mobile and full-stack products and growing alongside teams that care about quality software.",
    ctaLabel: "Get In Touch",
    ctaHref: "/#contact",
    bio: PROFILE.heroDescription,
    image: IMAGES.footerCta,
    socials: [
      {
        id: "linkedin",
        label: "LinkedIn",
        href: PROFILE.linkedin,
      },
      ...(PROFILE.github
        ? [{ id: "github", label: "GitHub", href: PROFILE.github }]
        : []),
      ...(PROFILE.email
        ? [{ id: "email", label: "Email", href: `mailto:${PROFILE.email}` }]
        : []),
    ],
  },
  labels: {
    source: "Source Code",
    live: "Live Website",
    cv: "Download My CV",
    home: "Back to Home",
    notFound: "The page you're looking for doesn't exist.",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    skip: "Skip to content",
  },
} as const;

export const DESIGN = {
  colors: {
    dark: "rgb(20, 20, 20)",
    charcoal: "rgb(24, 24, 24)",
    white: "#ffffff",
    muted: "rgba(255,255,255,0.4)",
    subtle: "rgba(255,255,255,0.65)",
    border: "rgba(255,255,255,0.05)",
    outline: "rgba(255,255,255,0.75)",
    green: "rgb(29,191,115)",
  },
  layout: {
    maxWidth: 1200,
    desktopBreakpoint: 1440,
    phoneBreakpoint: 810,
  },
  motion: {
    tickerSpeed: 35,
  },
} as const;
