/**
 * Single source of truth for every word on the site.
 *
 * Everything here is taken from verifiable sources:
 *  - GitHub profile & repositories (github.com/PakeezaIlyas)
 *  - Coursera certificates (each has a public verify URL)
 *  - Contact details supplied by Pakeeza
 *
 * LinkedIn blocks automated reading, so anything that only lives there
 * (work history, spoken languages, interests, recommendations) is left as an
 * empty list below. Sections whose list is empty are hidden automatically:
 * fill a list in and the section appears.
 */

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://codebypakeeza.vercel.app",
  name: "Pakeeza Ilyas",
  shortName: "Pakeeza",
  initials: "PI",
  role: "Full Stack Developer",
  /** Rotating phrases for the hero typing animation. */
  roles: [
    "Full Stack Developer",
    "React & Next.js Developer",
    "Laravel Developer",
    "UI/UX Enthusiast",
    "Problem Solver",
  ],
  tagline:
    "Building scalable, modern, and high-performance web applications with beautiful user experiences.",
  description:
    "Pakeeza Ilyas is a Full Stack and Mobile Developer from Sargodha, Pakistan. Meta-certified Android Developer with five development internships, building apps with Flutter, Kotlin, Firebase, Next.js, React, TypeScript, PostgreSQL and PHP.",
  location: "Sargodha, Pakistan",
  email: "pakeezadeveloper385@gmail.com",
  phone: "+92 305 6469872",
  whatsapp: "https://wa.me/923056469872",
  github: "https://github.com/PakeezaIlyas",
  githubUser: "PakeezaIlyas",
  linkedin: "https://www.linkedin.com/in/pakeeza-ilyas-296b06342",
  leetcode: "https://leetcode.com/u/Pakeeza_Engineer/",
  /** Put your CV at public/resume.pdf; the hero button links here. */
  resume: "/resume.pdf",
  /** Put a portrait at public/profile.webp and set this to "/profile.webp". */
  profileImage: "/profile.webp" as string | null,
  keywords: [
    "Pakeeza Ilyas",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Android Developer",
    "Mobile App Developer",
    "Kotlin",
    "Jetpack Compose",
    "Flutter",
    "PHP Developer",
    "Pakistan",
    "Portfolio",
  ],
};

export const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

/* ------------------------------------------------------------------ About */

export const about = {
  paragraphs: [
    "I'm Pakeeza, a software engineer from Sargodha, Pakistan, studying BS Software Engineering at the University of Sargodha. I build user-centric applications across mobile and web, and I enjoy turning complex problems into clean, user-friendly solutions.",
    "On mobile I work with Flutter, Kotlin, Jetpack Compose and Firebase, using MVVM architecture, Room, Retrofit and REST APIs. I've sharpened that through five remote development internships, at HiSkyTech, HexSoftwares, Syntecxhub, Arch Technologies and CodeAlpha, and through Meta's 12-course Android Developer Professional Certificate.",
    "On the web I build full-stack products. My latest, Karan Collection, is a luxury e-commerce platform on Next.js, React 19, TypeScript, Drizzle ORM and PostgreSQL with Stripe and PayPal checkout, role-based admin access and sales reporting. I care about clean code, modular architecture and apps that deliver real value.",
  ],
  highlights: [
    { value: "5", label: "Development internships" },
    { value: "15", label: "Certificates earned" },
    { value: "11", label: "Public repositories" },
    { value: "3", label: "Platforms: Android, Flutter, web" },
  ],
};

export const education = [
  {
    degree: "BS Software Engineering",
    school: "University of Sargodha",
    period: "Sep 2024 – Dec 2028",
    detail: "Software Engineering, Computer Science",
  },
  {
    degree: "ICS, Computer Science",
    school: "Comprehensive College Sargodha",
    period: "Jan 2022 – Jan 2024",
    detail: "Intermediate in Computer Science",
  },
  {
    degree: "Matric, Science",
    school: "Al-Asar School",
    period: "Apr 2020 – Jan 2022",
    detail: "Secondary School Certificate",
  },
];

export const achievements = [
  "Completed five remote Android & app development internships between May 2025 and July 2026.",
  "Earned Meta's 12-course Android Developer Professional Certificate in about six weeks (Jun 23 – Aug 6, 2025).",
  "Built a full-stack e-commerce platform with Stripe, PayPal and bank-transfer payments, role-based admin and PDF/Excel reports.",
  "Shipped a live production website for a trading academy at tradewithshoaibfx.com.",
  "Certified in Introduction to Generative AI by Google Cloud.",
  "Served as General Secretary of the Technical Society and took part in coding competitions.",
];

/** Fill from LinkedIn, e.g. [{ name: "English", level: "Professional" }] */
export const languages: { name: string; level: string }[] = [
  { name: "English", level: "" },
  { name: "Urdu", level: "" },
];

/** Fill from LinkedIn, e.g. ["UI design", "Open source"] */
export const interests: string[] = [];

/* ----------------------------------------------------------------- Skills */

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  skills: { name: string; icon: string; proof: string }[];
};

/** Every skill lists the project or certificate that proves it. */
export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Interfaces that are fast, accessible and animated with intent.",
    skills: [
      { name: "React", icon: "react", proof: "Karan Collection · Meta React Basics" },
      { name: "Next.js", icon: "nextjs", proof: "Karan Collection (App Router)" },
      { name: "TypeScript", icon: "typescript", proof: "Karan Collection" },
      { name: "Tailwind CSS", icon: "tailwind", proof: "Karan Collection" },
      { name: "Motion", icon: "motion", proof: "Karan Collection" },
      { name: "JavaScript", icon: "javascript", proof: "Calculator · Watch Store · Trading Academy" },
      { name: "HTML5", icon: "html", proof: "Trade with Shoaib · Calculator" },
      { name: "CSS3", icon: "css", proof: "Trade with Shoaib · Exdoria" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "Server logic, APIs, auth and payments that hold up in production.",
    skills: [
      { name: "Next.js Route Handlers", icon: "nextjs", proof: "Karan Collection APIs" },
      { name: "Node.js", icon: "node", proof: "Karan Collection" },
      { name: "PHP", icon: "php", proof: "Exdoria · Watch Store · Trading Academy" },
      { name: "Drizzle ORM", icon: "drizzle", proof: "Karan Collection" },
      { name: "Zod validation", icon: "zod", proof: "Karan Collection" },
      { name: "Stripe & PayPal", icon: "stripe", proof: "Karan Collection checkout" },
      { name: "Auth & RBAC", icon: "shield", proof: "Karan Collection · Exdoria · PetCare" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    blurb: "Native Android and cross-platform apps: my core focus.",
    skills: [
      { name: "Android", icon: "android", proof: "Meta Android Developer certificate" },
      { name: "Kotlin", icon: "kotlin", proof: "PetCareApp · Meta Kotlin courses" },
      { name: "Flutter", icon: "flutter", proof: "BMI Calculator · Calculator App" },
      { name: "Jetpack Compose", icon: "jetpackcompose", proof: "Listed on LinkedIn" },
      { name: "MVVM Architecture", icon: "layers", proof: "Listed on LinkedIn" },
      { name: "Room DB", icon: "database", proof: "Listed on LinkedIn" },
      { name: "Retrofit & REST APIs", icon: "api", proof: "Listed on LinkedIn" },
      { name: "Material Design", icon: "materialdesign", proof: "Listed on LinkedIn" },
      { name: "React Native", icon: "react", proof: "Meta React Native course" },
      { name: "XML Layouts", icon: "code", proof: "PetCareApp" },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    blurb: "The languages behind the repositories.",
    skills: [
      { name: "TypeScript", icon: "typescript", proof: "Karan Collection" },
      { name: "JavaScript", icon: "javascript", proof: "Web projects" },
      { name: "Kotlin", icon: "kotlin", proof: "PetCareApp" },
      { name: "Dart", icon: "dart", proof: "Flutter apps" },
      { name: "Java", icon: "java", proof: "Listed on LinkedIn" },
      { name: "Python", icon: "python", proof: "Listed on LinkedIn" },
      { name: "PHP", icon: "php", proof: "Exdoria · Watch Store" },
      { name: "SQL", icon: "database", proof: "PostgreSQL & MySQL schemas" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    blurb: "Relational modelling, migrations and transactions.",
    skills: [
      { name: "PostgreSQL", icon: "postgres", proof: "Karan Collection (Neon / PGlite)" },
      { name: "MySQL", icon: "mysql", proof: "Exdoria · Watch Store · Trading Academy" },
      { name: "Firebase Auth", icon: "firebase", proof: "PetCareApp" },
      { name: "Data in Android", icon: "database", proof: "Meta: Working with Data in Android" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Hosting",
    blurb: "Deploying and running what I build.",
    skills: [
      { name: "Vercel", icon: "vercel", proof: "Karan Collection deployment" },
      { name: "Neon", icon: "postgres", proof: "Karan Collection database" },
      { name: "Cloudinary", icon: "cloud", proof: "Karan Collection media" },
      { name: "GitHub Pages", icon: "github", proof: "Trade with Shoaib · Calculator" },
      { name: "Firebase", icon: "firebase", proof: "PetCareApp" },
    ],
  },
  {
    id: "ai",
    title: "AI Tools",
    blurb: "Using AI deliberately to build faster.",
    skills: [
      { name: "Generative AI", icon: "sparkles", proof: "Google Cloud certificate" },
      { name: "Claude Code", icon: "terminal", proof: "Karan Collection workflow" },
    ],
  },
  {
    id: "vcs",
    title: "Version Control",
    blurb: "Clean history and collaborative workflows.",
    skills: [
      { name: "Git", icon: "git", proof: "Meta Version Control certificate" },
      { name: "GitHub", icon: "github", proof: "11 public repositories" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Design",
    blurb: "The workbench.",
    skills: [
      { name: "Android Studio", icon: "androidstudio", proof: "Meta Android courses" },
      { name: "UX/UI Design", icon: "figma", proof: "Meta Principles of UX/UI Design" },
      { name: "npm", icon: "npm", proof: "Karan Collection" },
      { name: "Nodemailer / SMTP", icon: "mail", proof: "Karan Collection notifications" },
    ],
  },
];

/* --------------------------------------------------------------- Journey */

export type JourneyItem = {
  date: string;
  title: string;
  org: string;
  location?: string;
  kind: "work" | "build" | "learning" | "launch";
  summary: string;
  points: string[];
  tech: string[];
  link?: string;
};

/** Work experience (from LinkedIn) interleaved with key builds and milestones. */
export const journey: JourneyItem[] = [
  {
    date: "Dec 2026",
    title: "Karan Collection: Full-Stack E-Commerce",
    org: "Independent project",
    kind: "build",
    summary:
      "A luxury storefront with online checkout and a Shopify-style admin panel, built on the modern Next.js stack.",
    points: [
      "Server-side cart pricing and transactional orders with atomic stock reservation.",
      "Stripe Checkout, PayPal and manual bank-transfer / JazzCash / Easypaisa payments.",
      "Admin panel with owner, manager and staff roles, plus PDF and Excel sales reports.",
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Drizzle", "PostgreSQL", "Stripe"],
    link: "https://github.com/PakeezaIlyas/KcWeb",
  },
  {
    date: "Apr – Jul 2026",
    title: "App Development Intern",
    org: "CodeAlpha",
    location: "Remote · India",
    kind: "work",
    summary: "Remote app development internship focused on building functional mobile applications.",
    points: [
      "Developed functional mobile applications by completing multiple hands-on technical tasks.",
      "Created and managed dedicated GitHub repositories for project deliverables.",
      "Documented progress through video demonstrations and project presentations.",
    ],
    tech: ["Android", "Kotlin", "Flutter", "Git"],
  },
  {
    date: "May – Jun 2026",
    title: "Android App Development Intern",
    org: "Arch Technologies",
    location: "Remote · Pakistan",
    kind: "work",
    summary: "8-week Android App Developer internship and training programme.",
    points: [
      "Took part in a structured online training and practical development programme.",
      "Gained industry exposure and advanced hands-on programming skills.",
      "Completed all assigned technical tracks within the deadline.",
    ],
    tech: ["Android", "Kotlin"],
  },
  {
    date: "Apr – May 2026",
    title: "Android App Development Intern",
    org: "Syntecxhub",
    location: "Remote · India",
    kind: "work",
    summary: "Virtual internship working on real-world Android projects in a structured remote environment.",
    points: [
      "Gained direct exposure to real-world projects while building a professional portfolio.",
      "Managed tasks independently within a flexible, remote framework.",
      "Maintained strict confidentiality of proprietary company information.",
    ],
    tech: ["Android", "Mobile Development", "Remote Collaboration"],
  },
  {
    date: "Apr – May 2026",
    title: "Android App Development Intern",
    org: "HexSoftwares",
    location: "Remote · Kanpur, India",
    kind: "work",
    summary: "Remote internship at Hex Softwares Pvt. Ltd. working on industry projects.",
    points: [
      "Worked on meaningful industry projects with hands-on Android development.",
      "Collaborated with team members and attended project review meetings.",
      "Mentored by experienced professionals.",
    ],
    tech: ["Android", "Mobile Development", "Remote Collaboration"],
  },
  {
    date: "Sep 2025",
    title: "Trade with Shoaib: Live Website",
    org: "tradewithshoaibfx.com",
    kind: "launch",
    summary: "Designed and launched a trading-education website on a custom domain.",
    points: ["Course landing sections for binary and forex trading programmes, with WhatsApp contact integration."],
    tech: ["HTML", "CSS", "JavaScript"],
    link: "http://tradewithshoaibfx.com/",
  },
  {
    date: "May – Sep 2025",
    title: "Android App Developer Intern",
    org: "HiSkyTech",
    location: "Remote · Pakistan",
    kind: "work",
    summary: "Remote Android internship contributing to mobile application projects, alongside HiSkyTech's Android and UI/UX courses.",
    points: [
      "Contributed to mobile application projects with practical development work.",
      "Applied clean code principles and built user-friendly interface components.",
      "Collaborated with the technical team in a remote setup to deliver assigned tasks.",
    ],
    tech: ["Android", "Kotlin", "UI/UX"],
  },
  {
    date: "Jun – Aug 2025",
    title: "Meta Android Developer Professional Certificate",
    org: "Meta · Coursera",
    kind: "learning",
    summary: "Completed all 12 courses, from Kotlin fundamentals to a published-app capstone.",
    points: [
      "Kotlin (fundamentals and advanced), Android Studio UI, data in Android.",
      "JavaScript, React Basics and React Native, plus version control and UX/UI principles.",
    ],
    tech: ["Kotlin", "Android", "React", "React Native", "Git"],
    link: "https://coursera.org/verify/professional-cert/ALHOKK9F6ZKR",
  },
];

/* --------------------------------------------------------------- Projects */

export type Project = {
  slug: string;
  title: string;
  repo: string;
  category: "Web" | "Mobile" | "Full Stack";
  year: string;
  summary: string;
  features: string[];
  tech: string[];
  live?: string;
  /** Real screenshot in /public/projects, otherwise generated artwork. */
  image?: string;
  art: "commerce" | "store" | "academy" | "platform" | "pet" | "bmi" | "calc" | "trade";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "karan-collection",
    title: "Karan Collection",
    repo: "KcWeb",
    category: "Full Stack",
    year: "2026",
    summary:
      "Luxury e-commerce storefront for watches, perfumes and sportswear with online checkout and a full admin panel.",
    features: [
      "Stripe, PayPal & bank-transfer payments",
      "Owner / manager / staff roles",
      "Atomic stock reservation",
      "PDF & Excel reports",
    ],
    tech: ["Next.js", "React 19", "TypeScript", "Tailwind", "Drizzle", "PostgreSQL", "Stripe"],
    art: "commerce",
    featured: true,
  },
  {
    slug: "trade-with-shoaib",
    title: "Trade with Shoaib",
    repo: "Website",
    category: "Web",
    year: "2025",
    summary:
      "Live trading-education website with binary and forex course offerings, published on a custom domain.",
    features: ["Live in production", "Course landing pages", "WhatsApp integration"],
    tech: ["HTML", "CSS", "JavaScript"],
    live: "http://tradewithshoaibfx.com/",
    image: "/projects/trade-with-shoaib.webp",
    art: "trade",
    featured: true,
  },
  {
    slug: "pet-care-app",
    title: "PetCareApp",
    repo: "PetCareApp",
    category: "Mobile",
    year: "2026",
    summary:
      "Android app for pet owners and veterinarians: pet profiles, appointment requests with vet approval, activity tracking and reports.",
    features: ["User & vet authentication", "Appointment approval flow", "Activity tracking", "Report generation"],
    tech: ["Kotlin", "XML", "Android", "Firebase"],
    art: "pet",
    featured: true,
  },
  {
    slug: "trading-academy",
    title: "Trading Academy",
    repo: "Trading_AcademyWebsite",
    category: "Full Stack",
    year: "2026",
    summary:
      "Educational platform with structured course management, user dashboard, payments and testimonials for beginner and advanced traders.",
    features: ["Course management", "User dashboard", "Payment page", "Auth"],
    tech: ["PHP", "MySQL", "JavaScript", "CSS"],
    art: "academy",
  },
  {
    slug: "watch-store",
    title: "Watch Store",
    repo: "Watches-Website",
    category: "Full Stack",
    year: "2026",
    summary:
      "Online store for premium watches with product browsing, customer accounts, testimonial moderation and an admin panel.",
    features: ["Product catalogue", "Customer accounts", "Admin panel", "Testimonial approval"],
    tech: ["PHP", "MySQL", "JavaScript", "CSS"],
    art: "store",
  },
  {
    slug: "exdoria",
    title: "Exdoria",
    repo: "Exdoria",
    category: "Full Stack",
    year: "2025",
    summary:
      "Responsive services platform focused on clean design, performance and usability, with ordering and an admin dashboard.",
    features: ["Signup & login", "Order management", "Admin dashboard", "Portfolio & services"],
    tech: ["PHP", "MySQL", "CSS"],
    art: "platform",
  },
  {
    slug: "bmi-calculator",
    title: "BMI Calculator",
    repo: "BMI_Calculator",
    category: "Mobile",
    year: "2026",
    summary:
      "Flutter app that calculates Body Mass Index and tells users how much weight to gain or lose, with gender selection and slider input.",
    features: ["Gender selection", "Slider height input", "Weight guidance", "Multi-platform"],
    tech: ["Flutter", "Dart"],
    art: "bmi",
  },
  {
    slug: "calculator-app",
    title: "Calculator App",
    repo: "Calculator_App",
    category: "Mobile",
    year: "2026",
    summary:
      "A clean, user-friendly Flutter calculator built for quick, accurate calculations on the go.",
    features: ["Clean UI", "Simple & complex operations"],
    tech: ["Flutter", "Dart"],
    art: "calc",
  },
  {
    slug: "web-calculator",
    title: "Web Calculator",
    repo: "Calculator",
    category: "Web",
    year: "2025",
    summary:
      "A fully functional web calculator with arithmetic operations, a responsive display, clear/delete, decimal support and error handling.",
    features: ["Responsive display", "Error handling", "Decimal support"],
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://pakeezailyas.github.io/Calculator/pakeeza.html",
    image: "/projects/web-calculator.webp",
    art: "calc",
  },
];

/* --------------------------------------------------------- Certifications */

export type Certificate = {
  title: string;
  issuer: "Meta" | "Google Cloud" | "Coursera Project Network" | "HiSkyTech";
  date: string;
  /** Coursera verification URL, or the certificate image for offline certificates. */
  verify: string;
  featured?: boolean;
  detail?: string;
};

export const certifications: Certificate[] = [
  {
    title: "Meta Android Developer Professional Certificate",
    issuer: "Meta",
    date: "Aug 6, 2025",
    verify: "https://coursera.org/verify/professional-cert/ALHOKK9F6ZKR",
    featured: true,
    detail: "12-course programme covering Kotlin, Android Studio, data, React, React Native, version control and UX/UI.",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google Cloud",
    date: "Aug 10, 2025",
    verify: "https://coursera.org/verify/KGQVYORG40L6",
    featured: true,
    detail: "What generative AI is, how it works and where it is applied, authorised by Google Cloud.",
  },
  {
    title: "Android App Development Course",
    issuer: "HiSkyTech",
    date: "6-month course",
    verify: "/certificates/hiskytech-android-app-development.webp",
  },
  {
    title: "UI/UX Design Course",
    issuer: "HiSkyTech",
    date: "4-month course",
    verify: "/certificates/hiskytech-ui-ux-design.webp",
  },
  { title: "Android App Capstone", issuer: "Meta", date: "Aug 6, 2025", verify: "https://coursera.org/verify/5N01UNMMAHV5" },
  { title: "Coding Interview Preparation", issuer: "Meta", date: "Aug 5, 2025", verify: "https://coursera.org/verify/AT0EWP6D8NBY" },
  { title: "React Basics", issuer: "Meta", date: "Aug 4, 2025", verify: "https://coursera.org/verify/5ILQCFE0902Y" },
  { title: "Working with Data in Android", issuer: "Meta", date: "Aug 1, 2025", verify: "https://coursera.org/verify/2T3K1DG9HQV9" },
  { title: "Create the User Interface in Android Studio", issuer: "Meta", date: "Jul 23, 2025", verify: "https://coursera.org/verify/G6HPBFB4TPPD" },
  { title: "Advanced Programming in Kotlin", issuer: "Meta", date: "Jul 22, 2025", verify: "https://coursera.org/verify/QDXJ88LDW8B1" },
  { title: "Programming Fundamentals in Kotlin", issuer: "Meta", date: "Jun 24, 2025", verify: "https://coursera.org/verify/6RYEDBG59ESW" },
  { title: "Principles of UX/UI Design", issuer: "Meta", date: "Jun 24, 2025", verify: "https://coursera.org/verify/CMLJP8EI107V" },
  { title: "Version Control", issuer: "Meta", date: "Jun 24, 2025", verify: "https://coursera.org/verify/L2KMLDPSPEVV" },
  { title: "Introduction to Android Mobile Application Development", issuer: "Meta", date: "Jun 23, 2025", verify: "https://coursera.org/verify/Y43PL302EHUK" },
  { title: "Create a Profile and Network on LinkedIn", issuer: "Coursera Project Network", date: "Jun 21, 2025", verify: "https://coursera.org/verify/AUGEG97WW1Z3" },
];

/* ----------------------------------------------------------- Testimonials */

export type Testimonial = { quote: string; name: string; role: string };

/**
 * Only real recommendations belong here (e.g. copied from LinkedIn
 * with permission). The section stays hidden while this list is empty.
 */
export const testimonials: Testimonial[] = [];
