export interface SocialLink {
  name: string;
  handle: string;
  href: string;
  key: "github" | "linkedin" | "email" | "leetcode";
}

export interface SkillItem {
  name: string;
  symbol: string;
  level: string;
  accent: "sage" | "slate" | "sand";
  usedIn: string;
}

export interface SkillCategory {
  id: "programming" | "frontend" | "backend" | "database" | "tools-cloud";
  label: string;
  description: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  accent: "sage" | "slate" | "sand";
}

export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  type: "Leadership" | "Internship" | "Hackathon" | "Achievement" | "Certification";
  summary: string;
  bullets: string[];
  badge?: string;
  link?: string;
}

export const PROFILE = {
  name: "Soumajit Chakraborty",
  shortName: "SC",
  role: "Computer Science Student | Full-Stack Developer | Problem Solver",
  availability: "Available for Software Engineering Internships & Full-Stack Roles",
  location: "Asansol, West Bengal, India",
  email: "aec.cse.2024soumajitchakraborty@gmail.com",
  contactFormUrl: "https://forms.gle/9JAueHKPPGhsHV839",
  resumeUrl: "/Resume.pdf",
  intro:
    "I am a Computer Science & Engineering student at Asansol Engineering College focused on building reliable full-stack web applications, structured APIs, and thoughtful software systems.",
  stats: [
    { value: "110+", label: "LeetCode Problems Solved" },
    { value: "SIH 2026", label: "Smart India Hackathon Shortlisted" },
    { value: "4+", label: "End-to-End Full-Stack Builds" },
    { value: "2024–2028", label: "B.Tech CSE · AEC" },
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    key: "github",
    name: "GitHub",
    handle: "github.com/Soumajit1",
    href: "https://github.com/Soumajit1",
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    handle: "in/soumajit-chakraborty-aec",
    href: "https://linkedin.com/in/soumajit-chakraborty-aec",
  },
  {
    key: "email",
    name: "Email",
    handle: "aec.cse.2024soumajitchakraborty@gmail.com",
    href: "mailto:aec.cse.2024soumajitchakraborty@gmail.com",
  },
  {
    key: "leetcode",
    name: "LeetCode",
    handle: "leetcode.com/u/SoumajitC9",
    href: "https://leetcode.com/u/SoumajitC9/",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    description: "Core programming languages for systems, OOP, and algorithmic problem solving.",
    items: [
      {
        name: "C",
        symbol: "C",
        level: "Systems & Memory",
        accent: "slate",
        usedIn: "Core Computer Science coursework, pointers, and memory fundamentals",
      },
      {
        name: "C++",
        symbol: "C++",
        level: "Algorithms & DSA",
        accent: "sage",
        usedIn: "110+ LeetCode problems & TCS CodeVita competitive programming",
      },
      {
        name: "Java",
        symbol: "Java",
        level: "Object-Oriented Design",
        accent: "sand",
        usedIn: "Online Job Portal backend architecture, OOP & JDBC systems",
      },
      {
        name: "Python",
        symbol: "Py",
        level: "AI / ML & Scripting",
        accent: "sage",
        usedIn: "Fruit Quality Classifier CNN pipeline & Flask API",
      },
      {
        name: "JavaScript",
        symbol: "JS",
        level: "Full-Stack Web",
        accent: "slate",
        usedIn: "AgriLink, Unified Scholarship Portal & dynamic client workflows",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    description: "Structured, responsive user interfaces built with modern web standards.",
    items: [
      {
        name: "HTML",
        symbol: "HTML",
        level: "Semantic Markup",
        accent: "sage",
        usedIn: "Accessible multi-role web layouts across AgriLink & Job Portal",
      },
      {
        name: "CSS",
        symbol: "CSS",
        level: "Responsive Layout",
        accent: "slate",
        usedIn: "Custom design systems, fluid grid layouts & glassmorphism interfaces",
      },
      {
        name: "JavaScript",
        symbol: "JS",
        level: "Client Logic",
        accent: "sand",
        usedIn: "Interactive state, form validation & real-time API fetching",
      },
      {
        name: "React",
        symbol: "React",
        level: "Component Architecture",
        accent: "sage",
        usedIn: "Unified Scholarship Portal dashboards & component-driven web apps",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Server-side application logic, relational data access, and RESTful APIs.",
    items: [
      {
        name: "Node.js",
        symbol: "Node",
        level: "Server Runtime",
        accent: "sage",
        usedIn: "AgriLink & Unified Scholarship Portal backend services",
      },
      {
        name: "Express.js",
        symbol: "Ex",
        level: "Routing & Middleware",
        accent: "slate",
        usedIn: "REST API routing, role authentication & request validation",
      },
      {
        name: "JSP",
        symbol: "JSP",
        level: "Server Views",
        accent: "sand",
        usedIn: "Online Job Portal dynamic server-rendered templates",
      },
      {
        name: "Servlets",
        symbol: "Srv",
        level: "HTTP Lifecycle",
        accent: "sand",
        usedIn: "Online Job Portal request controllers & session handling",
      },
      {
        name: "JDBC",
        symbol: "JDBC",
        level: "Java DB Access",
        accent: "slate",
        usedIn: "Online Job Portal MySQL persistence & prepared statements",
      },
      {
        name: "REST APIs",
        symbol: "API",
        level: "Service Integration",
        accent: "sage",
        usedIn: "End-to-end JSON endpoints & Google Language API integration",
      },
    ],
  },
  {
    id: "database",
    label: "Database",
    description: "Relational schema design and cloud-hosted data persistence.",
    items: [
      {
        name: "MySQL",
        symbol: "SQL",
        level: "Relational Modeling",
        accent: "slate",
        usedIn: "AgriLink, Unified Scholarship Portal & Online Job Portal schemas",
      },
      {
        name: "Firebase",
        symbol: "FB",
        level: "Auth & Realtime Data",
        accent: "sand",
        usedIn: "Cloud authentication & rapid realtime prototype storage",
      },
    ],
  },
  {
    id: "tools-cloud",
    label: "Tools & Cloud",
    description: "Version control, containerization, and cloud deployment tooling.",
    items: [
      {
        name: "Git",
        symbol: "Git",
        level: "Version Control",
        accent: "slate",
        usedIn: "Branching workflows & collaborative development across all builds",
      },
      {
        name: "GitHub",
        symbol: "GH",
        level: "Code Collaboration",
        accent: "sand",
        usedIn: "Repository management, code reviews & hackathon team collaboration",
      },
      {
        name: "Docker",
        symbol: "Dkr",
        level: "Containers",
        accent: "sage",
        usedIn: "Consistent containerized local & cloud service environments",
      },
      {
        name: "Linux",
        symbol: "Lnx",
        level: "CLI & Environments",
        accent: "slate",
        usedIn: "Shell tooling, process management & deployment environments",
      },
      {
        name: "Google Cloud",
        symbol: "GCP",
        level: "Cloud & Language API",
        accent: "sage",
        usedIn: "Google Cloud Arcade & AgriLink multilingual Language API",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "agrilink",
    number: "01",
    title: "AgriLink – Agricultural Marketplace",
    subtitle: "Digital Marketplace for Farmers, Buyers & FPOs",
    category: "Full-Stack Web Application",
    description:
      "A full-stack agricultural marketplace connecting farmers, buyers, and FPOs with transparent price discovery, role-based order workflows, and multilingual accessibility via Google Language API.",
    highlights: [
      "Role-based modules for produce listings, counter-offers, transactions, and logistics",
      "RESTful Node.js & Express backend backed by normalized MySQL schemas",
      "Multilingual localization powered by Google Language API for regional farmers",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MySQL", "Google Language API"],
    image: "/images/agrilink-thumb.png",
    githubUrl: "https://github.com/Soumajit1",
    liveUrl: "https://agrilink-sih-1pjn.onrender.com/",
    featured: true,
    accent: "sage",
  },
  {
    id: "unified-scholarship",
    number: "02",
    title: "Unified Scholarship Portal",
    subtitle: "Centralized Scholarship Discovery & Verification",
    category: "Full-Stack Platform",
    description:
      "Centralized scholarship discovery and application portal uniting Students, Verifying Officers, and System Administrators with digital document workflows and AI-assisted guidance.",
    highlights: [
      "Automated eligibility matching against structured student academic profiles",
      "Multi-stage digital document verification dashboards for Officers & Admins",
      "Real-time application status tracking and AI scholarship assistance",
    ],
    stack: ["React", "Node.js", "Express.js", "MySQL", "REST APIs", "AI APIs"],
    image: "/images/scholarship-thumb.png",
    githubUrl: "https://github.com/Soumajit1",
    liveUrl: "https://unified-scholarship-mobile-application.onrender.com/login",
    featured: true,
    accent: "slate",
  },
  {
    id: "online-job-portal",
    number: "03",
    title: "Online Job Portal",
    subtitle: "Recruitment & Candidate Management System",
    category: "Full-Stack Java Web App",
    description:
      "An end-to-end recruitment platform engineered for seamless job discovery, filtered search, candidate applications, and recruiter pipeline management.",
    highlights: [
      "Dynamic role filtering by domain, location, and experience level",
      "Dedicated recruiter dashboard to publish, edit, and shortlist applicants",
      "Server-rendered Java web architecture backed by JDBC and MySQL",
    ],
    stack: ["Java", "JSP", "Servlets", "JDBC", "MySQL", "JavaScript"],
    image: "/images/job-portal-thumb.png",
    githubUrl: "https://github.com/Soumajit1",
    accent: "sand",
  },
  {
    id: "fruit-quality-classifier",
    number: "04",
    title: "Fruit Quality Classifier",
    subtitle: "Automated Freshness & Grade Classification",
    category: "Machine Learning & Vision",
    description:
      "An automated image classification pipeline using Convolutional Neural Networks (CNNs) to detect fruit freshness, surface defects, and ripeness grades.",
    highlights: [
      "CNN-based feature extraction and multi-grade freshness scoring pipeline",
      "Confidence breakdown and defect analysis to support agricultural quality control",
      "Lightweight web interface built with Python and Flask",
    ],
    stack: ["Python", "TensorFlow / CNN", "OpenCV", "Flask", "REST APIs"],
    image: "/images/fruit-classifier-thumb.png",
    githubUrl: "https://github.com/Soumajit1",
    accent: "sage",
  },
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    id: "gdgoc",
    period: "Nov 2025 — Present",
    role: "Core Committee Member",
    organization: "Google Developer Group on Campus (GDGoC) · Asansol Engineering College",
    type: "Leadership",
    badge: "500+ Students",
    summary:
      "Coordinating technical workshops, study jams, and hackathons for the campus developer community.",
    bullets: [
      "Led Google Study Jam 2025 and the SPARK Hackathon at Asansol Engineering College",
      "Coordinated mentors, session logistics, and technical evaluations",
      "Supported and engaged a student community of 500+ participants",
    ],
  },
  {
    id: "1m1b",
    period: "Jul 2026 — Sep 2026",
    role: "AI for Sustainability Virtual Intern",
    organization: "1M1B · Supported by AICTE & IBM SkillsBuild",
    type: "Internship",
    badge: "AICTE & IBM",
    summary:
      "Applied artificial intelligence concepts to sustainability-focused problem statements under IBM SkillsBuild mentorship.",
    bullets: [
      "Developed AI-assisted solution prototypes targeting sustainability challenges",
      "Completed structured technical modules through AICTE and IBM SkillsBuild",
    ],
  },
  {
    id: "yuvaintern",
    period: "2025 — 2026",
    role: "Software Engineering Trainee",
    organization: "YuvaIntern",
    type: "Internship",
    badge: "Engineering",
    summary:
      "Gained practical software development experience across frontend modules, API integration, and version control.",
    bullets: [
      "Built responsive UI views and integrated RESTful backend endpoints",
      "Applied Git branching practices and structured debugging workflows",
    ],
  },
  {
    id: "sih-2026",
    period: "2026",
    role: "Smart India Hackathon (SIH 2026) Shortlisted",
    organization: "Internal SIH Cleared · National Shortlist",
    type: "Hackathon",
    badge: "SIH 2026",
    summary:
      "Cleared the internal college selection rounds with AgriLink and received shortlisting for SIH 2026.",
    bullets: [
      "Designed and demonstrated a multi-role agricultural marketplace under hackathon constraints",
      "Presented architecture and live workflows to evaluation panels",
    ],
  },
  {
    id: "codevita",
    period: "AY 2025",
    role: "TCS CodeVita Qualifier & 110+ LeetCode Problems",
    organization: "Competitive Programming & DSA",
    type: "Achievement",
    badge: "Algorithms",
    summary:
      "Cleared a round of TCS CodeVita while maintaining steady algorithmic problem-solving practice.",
    bullets: [
      "Solved 110+ problems on LeetCode covering trees, graphs, dynamic programming, and arrays",
      "Implemented solutions across C++, Java, and Python",
    ],
    link: "https://leetcode.com/u/SoumajitC9/",
  },
  {
    id: "certifications",
    period: "2025 — 2026",
    role: "Technical Certifications",
    organization: "Oracle Cloud · Google Cloud · Udemy",
    type: "Certification",
    badge: "5 Credentials",
    summary:
      "Verified coursework and certifications across cloud AI foundations, analytics, and web development.",
    bullets: [
      "Oracle Cloud Infrastructure AI Foundations Associate (1Z0-1122-25)",
      "Google Cloud Arcade (Google Cloud Skill Boost) & Google Analytics Certification",
      "Python, Flask & HTML Essentials and Full-Stack Web Development Bootcamps",
    ],
    link: "https://mylearn.oracle.com/ou/learning-path/become-an-oci-ai-foundations-associate-2025/147781",
  },
];

export const EDUCATION = {
  degree: "B.Tech in Computer Science and Engineering",
  institution: "Asansol Engineering College",
  location: "Asansol, West Bengal, India",
  duration: "2024 – 2028",
  cgpa: "7.79 CGPA",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Cloud Computing",
    "Operating Systems",
    "Computer Networks",
  ],
};
