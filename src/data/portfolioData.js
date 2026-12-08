export const PROFILE = {
  name: "Revanth H M",
  shortName: "Revanth",
  lastName: "H M",
  handle: "Rev0nix",
  creativeHandle: "@rev_lyrics_73",
  personalInstagramHandle: "@revanth_hm_gowda",
  location: "Bengaluru, Karnataka, India",
  email: "revanthhmgowda@gmail.com",
  headline: "Full-Stack Developer · Aspiring DevOps Engineer · Creative Technologist",
  availability: "Open to Internships & Collaborations",
  degree: "BE — Information Science & Engineering (2024–2028)",
  college: "Sri Venkateshwara College of Engineering, Bengaluru",
  links: {
    github: "https://github.com/Rev0nix",
    linkedin: "https://www.linkedin.com/in/revanth-hm-939476331/",
    instagramCreative: "https://www.instagram.com/rev_lyrics_73/",
    instagramPersonal: "https://www.instagram.com/revanth_hm_gowda/",
    portfolio: "https://rev0nix.github.io/portfolio/",
  },
};

export const HERO_STATS = [
  { value: "10+", label: "Projects Engineered" },
  { value: "2028", label: "BE ISE Graduating" },
  { value: "39 KAR", label: "Inf Bn NCC Cadet" },
  { value: "CI / CD", label: "DevOps & Full-Stack" },
];

export const ABOUT_PILLARS = [
  {
    code: "01",
    title: "Full-Stack Product Engineering",
    description:
      "Designing and shipping end-to-end applications across MERN, FastAPI, TypeScript, and Kotlin — from clean APIs to responsive UI.",
  },
  {
    code: "02",
    title: "DevOps, Cloud & Security",
    description:
      "Building CI/CD pipelines, containerized Docker/Kubernetes workflows, Terraform IaC, and AWS Cloud Security Posture Management tooling.",
  },
  {
    code: "03",
    title: "Cross-Platform Systems & AI",
    description:
      "Exploring native Android (Jetpack Compose), Rust + Tauri desktop bridges, and practical AI/ML assistants.",
  },
  {
    code: "04",
    title: "Discipline & Visual Storytelling",
    description:
      "Balancing engineering rigor with 39 Kar Inf Bn NCC leadership training and rhythmic motion editing at @rev_lyrics_73.",
  },
];

export const EXPERIENCES = [
  {
    id: "devops-fullstack",
    number: "01",
    period: "2024 — PRESENT",
    role: "Independent Full-Stack & DevOps Builder",
    organization: "Personal & Production-Oriented Builds",
    location: "Bengaluru, India",
    type: "ENGINEERING",
    summary:
      "Architecting full-stack web apps, cloud security scanners, and automated DevOps platforms from concept to deployment.",
    highlights: [
      "Engineered VaultMesh — an AWS Cloud Security Posture Management (CSPM) & threat detection platform using FastAPI, React, TypeScript, and Terraform.",
      "Built NexOps to practice production Docker containerization, Kubernetes orchestration, GitHub Actions CI/CD pipelines, and security scanning.",
      "Shipped AETHRIX, Lokify, and AI Health Predict using React, Node.js, Express, MongoDB, FastAPI, and Scikit-learn.",
    ],
    stack: ["React", "Node.js", "FastAPI", "Docker", "AWS", "Terraform"],
  },
  {
    id: "systems-oss",
    number: "02",
    period: "2025 — PRESENT",
    role: "Systems, Mobile & Open-Source Contributor",
    organization: "GitHub (@Rev0nix)",
    location: "Remote / Linux",
    type: "SYSTEMS & OSS",
    summary:
      "Exploring cross-platform device connectivity, Android/Kotlin apps, and collaborative GitHub workflows.",
    highlights: [
      "Developing Vexyron — a Rust, Tauri, React, and Kotlin wireless bridge connecting Android phones and desktop systems.",
      "Created Hey RG (Kotlin & Jetpack Compose voice AI assistant) and Lokify (civic infrastructure tracker with Leaflet & OpenStreetMap).",
      "Practicing open-source contribution workflows, pull requests, Linux/Ubuntu system tooling, and GitHub Pages automation.",
    ],
    stack: ["Rust", "Tauri", "Kotlin", "Jetpack Compose", "Linux", "GitHub Actions"],
  },
  {
    id: "creative-3d",
    number: "03",
    period: "2025 — PRESENT",
    role: "Interactive 3D & Creative Technologist",
    organization: "WebGL / @rev_lyrics_73",
    location: "Bengaluru, India",
    type: "3D & MOTION",
    summary:
      "Merging real-time browser graphics with rhythmic video editing, motion choreography, and editorial dark interfaces.",
    highlights: [
      "Building interactive 3D scenes with Three.js, React Three Fiber, Framer Motion, GSAP, and Lenis smooth scrolling.",
      "Directing rhythm-synced reels, anime visual edits, color grading, and sound design under @rev_lyrics_73.",
    ],
    stack: ["Three.js", "WebGL", "Framer Motion", "GSAP", "UI/UX", "Video Editing"],
  },
  {
    id: "ncc-cadet",
    number: "04",
    period: "OCT 2024 — PRESENT",
    role: "NCC Cadet — Infantry Battalion",
    organization: "39 Kar Inf Bn NCC",
    location: "Bengaluru, Karnataka",
    type: "LEADERSHIP",
    summary:
      "Cultivating resilience, drill precision, and collaborative leadership alongside engineering studies.",
    highlights: [
      "Enrolled on 23 October 2024 in the 39 Karnataka Infantry Battalion NCC.",
      "Completed and participated in TSC, OT, and IGC camp training & selection experiences.",
      "Practicing team coordination, time discipline, and composure under pressure.",
    ],
    stack: ["Drill", "TSC / OT / IGC", "Teamwork", "Leadership", "Discipline"],
  },
];

export const PROJECTS = [
  {
    number: "01",
    title: "NEXOPS",
    category: "DEVOPS & CLOUD",
    filter: "DevOps & Cloud",
    year: "2026",
    featured: true,
    tagline: "Cloud & DevOps Engineering Automation Platform",
    description:
      "A production-oriented cloud and DevOps engineering platform featuring Docker workflows, Kubernetes orchestration, CI/CD automation via GitHub Actions, infrastructure monitoring, and security scanning.",
    tech: ["React", "Node.js", "Docker", "Kubernetes", "GitHub Actions", "CI/CD"],
    github: "https://github.com/Rev0nix/nexops",
    live: null,
  },
  {
    number: "02",
    title: "VAULTMESH",
    category: "CLOUD SECURITY / CSPM",
    filter: "DevOps & Cloud",
    year: "2026",
    featured: true,
    tagline: "AWS Cloud Security Posture Management & Threat Detection",
    description:
      "AWS CSPM and threat detection platform built with FastAPI, React, TypeScript, and Terraform — featuring STS AssumeRole integration, multi-service posture scanners, IAM & network exposure analyzers, CloudTrail threat detection, and compliance reporting.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "Terraform", "AWS"],
    github: "https://github.com/Rev0nix/VaultMesh",
    live: null,
  },
  {
    number: "03",
    title: "VEXYRON",
    category: "CROSS-PLATFORM SYSTEMS",
    filter: "Systems & Mobile",
    year: "2026",
    featured: true,
    tagline: "Wireless Android-to-Desktop Connectivity Bridge",
    description:
      "Intelligent cross-platform device connectivity application uniting Android smartphones and desktop computers for wireless communication, file sharing, remote access, synchronization, and device management.",
    tech: ["Rust", "Tauri", "Kotlin", "React", "TypeScript"],
    github: "https://github.com/Rev0nix/Vexyron",
    live: "https://rev0nix.github.io/Vexyron/",
  },
  {
    number: "04",
    title: "LOKIFY",
    category: "CIVIC TECH / FULL STACK",
    filter: "AI & Civic",
    year: "2026",
    featured: true,
    tagline: "Public Infrastructure & Civic Issue Tracker",
    description:
      "Civic issue reporting and tracking platform enabling citizens to report local infrastructure problems with location-based OpenStreetMap & Leaflet mapping, status tracking, and mobile support.",
    tech: ["Kotlin", "React", "Node.js", "MongoDB", "Leaflet"],
    github: "https://github.com/Rev0nix/Lokify",
    live: "https://rev0nix.github.io/Lokify",
  },
  {
    number: "05",
    title: "AETHRIX",
    category: "FULL STACK / E-COMMERCE",
    filter: "Full-Stack",
    year: "2026",
    featured: false,
    tagline: "Production-Ready MERN Storefront & Admin Suite",
    description:
      "Multi-category MERN stack e-commerce platform with a customer-facing storefront and dedicated admin panel, featuring authentication, product & order management, Cloudinary multi-image uploads, wishlist, cart, reviews, and analytics.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Cloudinary"],
    github: "https://github.com/Rev0nix/AETHRIX",
    live: null,
  },
  {
    number: "06",
    title: "AI HEALTH PREDICT",
    category: "AI / HEALTHCARE",
    filter: "AI & Civic",
    year: "2026",
    featured: false,
    tagline: "Smart Healthcare Assistant & Prediction Engine",
    description:
      "Smart healthcare assistant web system pairing a responsive React interface with a FastAPI backend, SQLite storage, and Scikit-learn predictive models.",
    tech: ["React", "FastAPI", "Python", "Scikit-learn", "SQLite"],
    github: "https://github.com/Rev0nix/ai-health-predict",
    live: null,
  },
  {
    number: "07",
    title: "HEY RG",
    category: "ANDROID / AI ASSISTANT",
    filter: "Systems & Mobile",
    year: "2026",
    featured: false,
    tagline: "Voice-First Android AI Assistant",
    description:
      "Native Android AI assistant focused on natural voice interaction, task automation, and intelligent mobile workflows built with modern Jetpack Compose.",
    tech: ["Kotlin", "Jetpack Compose", "Android", "Voice AI"],
    github: "https://github.com/Rev0nix",
    live: null,
  },
  {
    number: "08",
    title: "ATTENDANCE SYSTEM",
    category: "WEB APPLICATION",
    filter: "Full-Stack",
    year: "2026",
    featured: false,
    tagline: "Academic Attendance Management Portal",
    description:
      "Streamlined attendance tracking and management web application designed for fast daily record workflows and clean reporting, deployed live on Vercel.",
    tech: ["JavaScript", "React", "Vercel"],
    github: "https://github.com/Rev0nix/Attendance_Management_System",
    live: "https://attendance-management-system-eta-ten.vercel.app",
  },
  {
    number: "09",
    title: "PINCODE EXPLORER",
    category: "FULL STACK / REST API",
    filter: "Full-Stack",
    year: "2026",
    featured: false,
    tagline: "Bangalore Postal & Locality Search Engine",
    description:
      "Full-stack Bangalore Pincode Explorer built with React, Node.js, and Express for fast lookup of postal codes, regions, and area details.",
    tech: ["React", "Node.js", "Express", "REST API"],
    github: "https://github.com/Rev0nix/bangalore-pincode-explorer",
    live: null,
  },
  {
    number: "10",
    title: "AGROSENTINEL",
    category: "SMART AGRICULTURE / IOT",
    filter: "AI & Civic",
    year: "2026",
    featured: false,
    tagline: "Real-Time Irrigation & Drought-Warning System",
    description:
      "Smart agriculture telemetry and drought-warning concept combining sensor data visualization with automated irrigation insights.",
    tech: ["React", "Data Viz", "IoT Concept"],
    github: "https://github.com/Rev0nix",
    live: null,
  },
];

export const SKILL_CATEGORIES = [
  {
    number: "01",
    category: "Languages",
    title: "CORE LANGUAGES",
    subtitle: "Type-safe web, backend, systems & mobile foundations",
    level: "Primary Stack",
    items: ["JavaScript (ES6+)", "TypeScript", "Python", "Java", "Rust", "Kotlin", "SQL", "HTML5 & CSS3"],
  },
  {
    number: "02",
    category: "Frontend & 3D",
    title: "FRONTEND & 3D MOTION",
    subtitle: "High-craft interfaces, spatial WebGL & kinetic choreography",
    level: "Production",
    items: ["React", "Vite", "Tailwind CSS", "Three.js", "React Three Fiber", "Framer Motion", "GSAP", "Lenis"],
  },
  {
    number: "03",
    category: "Backend & DB",
    title: "BACKEND & DATABASES",
    subtitle: "Scalable REST APIs, auth flows & relational/document stores",
    level: "Production",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "MongoDB", "MySQL", "SQLite", "Cloudinary"],
  },
  {
    number: "04",
    category: "DevOps & Cloud",
    title: "DEVOPS, CLOUD & SECURITY",
    subtitle: "Automation pipelines, containers, IaC & AWS security posture",
    level: "Active Focus",
    items: ["Docker", "Kubernetes", "AWS (IAM / STS / CloudTrail)", "Terraform", "GitHub Actions", "CI/CD", "Linux / Ubuntu"],
  },
  {
    number: "05",
    category: "Mobile & Systems",
    title: "MOBILE & DESKTOP",
    subtitle: "Native Android UI and lightweight Rust-powered desktop tools",
    level: "Cross-Platform",
    items: ["Android", "Kotlin", "Jetpack Compose", "Tauri", "Rust Systems", "Scikit-learn"],
  },
  {
    number: "06",
    category: "Creative & Tools",
    title: "TOOLING & CREATIVE",
    subtitle: "Developer workflows paired with visual storytelling",
    level: "Daily Workflow",
    items: ["Git & GitHub", "VS Code", "Android Studio", "Postman", "Video Editing", "Motion Timing", "Color Grading"],
  },
];

export const TECH_MARQUEE = [
  "REACT",
  "TYPESCRIPT",
  "NODE.JS",
  "FASTAPI",
  "DOCKER",
  "KUBERNETES",
  "AWS",
  "TERRAFORM",
  "RUST",
  "TAURI",
  "KOTLIN",
  "THREE.JS",
  "MONGODB",
  "GITHUB ACTIONS",
  "LINUX",
  "PYTHON",
];

export const NCC_HIGHLIGHTS = [
  {
    number: "01",
    title: "39 KAR INF BN NCC",
    subtitle: "Infantry Battalion",
    detail: "Serving as an active cadet in the 39 Karnataka Infantry Battalion.",
  },
  {
    number: "02",
    title: "23 OCTOBER 2024",
    subtitle: "Enrollment Milestone",
    detail: "Began structured military-style cadet training alongside engineering.",
  },
  {
    number: "03",
    title: "TSC · OT · IGC",
    subtitle: "Camps & Selections",
    detail: "Hands-on experience across Thal Sainik Camp, Obstacle Training, and Inter-Group Competitions.",
  },
  {
    number: "04",
    title: "CORE ETHOS",
    subtitle: "Discipline & Command",
    detail: "Parade drill, teamwork under pressure, accountability, and mission readiness.",
  },
];

export const EDUCATION_TIMELINE = [
  {
    year: "01",
    period: "2024 — 2028",
    level: "BACHELOR OF ENGINEERING",
    institution: "Sri Venkateshwara College of Engineering",
    location: "Bengaluru, Karnataka",
    focus: "BE — Information Science & Engineering",
    description:
      "Pursuing undergraduate engineering with deep focus on full-stack architectures, cloud & DevOps engineering, security tooling, and applied AI.",
    current: true,
  },
  {
    year: "02",
    period: "PRE-UNIVERSITY",
    level: "PUC — SCIENCE",
    institution: "Sri Adichunchanagiri Vidyavardaka Composite PU College",
    location: "Karnataka, India",
    focus: "Pre-University Education",
    description:
      "Built strong analytical foundations in mathematics, physics, and computer science ahead of engineering.",
    current: false,
  },
  {
    year: "03",
    period: "FOUNDATION",
    level: "SECONDARY SCHOOL",
    institution: "Sri Adichunchanagiri Vidyavardaka",
    location: "Karnataka, India",
    focus: "School Education",
    description:
      "Early curiosity in technology, problem-solving, and creative digital media.",
    current: false,
  },
];

export const CREATIVE_TRACKS = [
  {
    number: "01",
    title: "VIDEO EDITING",
    tags: "Rhythm · Beat Sync · Pacing",
    description: "Cutting scenes tightly to audio transients for high-retention narrative impact.",
  },
  {
    number: "02",
    title: "SHORT FORM & ANIME",
    tags: "Reels · AMVs · Transitions",
    description: "Dynamic speed-ramps, kinetic typography, and seamless match cuts.",
  },
  {
    number: "03",
    title: "LOOK & SOUND DESIGN",
    tags: "Color Grading · SFX · Atmosphere",
    description: "Mood-driven LUT styling, layered sound effects, and cinematic atmosphere.",
  },
];
