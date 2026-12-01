import cvPdfUrl from "@/assets/sumaya-akter-cv.pdf?url";

export const profile = {
  name: "Sumaya Akter",
  shortName: "Sumaya",
  role: "Full-Stack Software Engineer",
  company: "NovaZen",
  tagline:
    "I don't just develop software — I craft digital stories that are as elegant under the hood as they are in the user's hands.",
  bio: "I'm a Full-Stack Software Engineer with a strong backend foundation in Laravel, PHP, Node.js, and FastAPI, paired with modern frontend development in React, Next.js, Vue.js, and TypeScript. I design scalable databases, real-time workflows, and Generative AI integrations (RAG, embeddings, LangChain, and AI agents) across e-commerce, ERP, healthcare, recruitment, education, and microfinance platforms — building with purpose, security, and a constant eye on improvement.",
  email: "sumaya0akter45@gmail.com",
  phoneDisplay: "+880 1690-253986",
  phoneHref: "tel:+8801690253986",
  location: "House-18, Road-10, Sector-10, Uttara, Dhaka-1230",
  shortLocation: "Uttara, Dhaka-1230",
  github: "https://github.com/sumaya76",
  linkedin: "https://www.linkedin.com/in/sumaya-1920921a5/",
  portfolioUrl: "https://sumayaportfolio.lovable.app/",
  cvUrl: cvPdfUrl,
  cvFilename: "Sumaya-Akter-CV.pdf",
} as const;

export const stats = [
  { label: "Years of Experience", value: "03+" },
  { label: "Completed Projects", value: "50+" },
  { label: "Companies Worked", value: "04" },
];

export type Skill = { name: string; level: "Advanced" | "Intermediate" };

export const backendSkills: Skill[] = [
  { name: "PHP", level: "Advanced" },
  { name: "Laravel", level: "Advanced" },
  { name: "Node.js", level: "Advanced" },
  { name: "FastAPI", level: "Advanced" },
  { name: "RESTful API", level: "Advanced" },
  { name: "API Integration", level: "Advanced" },
  { name: "MVC Architecture", level: "Advanced" },
  { name: "Backend System Design", level: "Advanced" },
  { name: "Auth & Authorization", level: "Advanced" },
  { name: "SEO Implementation", level: "Advanced" },
  { name: "Django", level: "Intermediate" },
];

export const frontendSkills: Skill[] = [
  { name: "HTML", level: "Advanced" },
  { name: "CSS", level: "Advanced" },
  { name: "JavaScript", level: "Advanced" },
  { name: "TypeScript", level: "Advanced" },
  { name: "React", level: "Advanced" },
  { name: "Next.js", level: "Advanced" },
  { name: "Vue.js", level: "Advanced" },
  { name: "Tailwind CSS", level: "Advanced" },
  { name: "Bootstrap", level: "Advanced" },
  { name: "AJAX", level: "Advanced" },
  { name: "Figma", level: "Advanced" },
  { name: "Axios", level: "Advanced" },
  { name: "Fetch API", level: "Advanced" },
  { name: "Context API", level: "Advanced" },
  { name: "Redux", level: "Advanced" },
];

export const databaseSkills: Skill[] = [
  { name: "MySQL", level: "Advanced" },
  { name: "PostgreSQL", level: "Advanced" },
  { name: "MongoDB", level: "Intermediate" },
  { name: "Database Design", level: "Advanced" },
  { name: "Query Optimization", level: "Advanced" },
  { name: "Data Management", level: "Advanced" },
  { name: "LocalWP", level: "Advanced" },
];

export const aiSkills: Skill[] = [
  { name: "LLM", level: "Advanced" },
  { name: "LangChain", level: "Intermediate" },
  { name: "RAG", level: "Intermediate" },
  { name: "Prompt Engineering", level: "Advanced" },
  { name: "AI Agents", level: "Intermediate" },
  { name: "OpenAI API", level: "Advanced" },
  { name: "pgvector", level: "Intermediate" },
];

export const paymentSkills: Skill[] = [
  { name: "SSLCommerz", level: "Advanced" },
  { name: "PayPal", level: "Advanced" },
  { name: "Stripe", level: "Intermediate" },
  { name: "bKash", level: "Intermediate" },
];

export const toolsSkills: Skill[] = [
  { name: "Git", level: "Advanced" },
  { name: "GitHub", level: "Advanced" },
  { name: "Postman", level: "Advanced" },
  { name: "Docker", level: "Intermediate" },
  { name: "VS Code", level: "Advanced" },
  { name: "cPanel", level: "Advanced" },
  { name: "Google Maps API", level: "Intermediate" },
  { name: "Deployment & Hosting", level: "Advanced" },
  { name: "Domain & SSL Setup", level: "Advanced" },
  { name: "Cursor IDE", level: "Advanced" },
  { name: "GitHub Copilot", level: "Advanced" },
  { name: "ChatGPT", level: "Advanced" },
  { name: "Codeium", level: "Advanced" },
];

export const education = [
  {
    title: "B.Sc. in Computer Science & Engineering",
    place: "International University of Business Agriculture & Technology (IUBAT)",
    period: "2020 – 2024",
    detail: "CGPA: 3.53 / 4.00",
  },
  {
    title: "Diploma in Computer Science",
    place: "Patuakhali Polytechnic Institute",
    period: "2020",
    detail: "CGPA: 3.52 / 4.00",
  },
  {
    title: "SSC — Science",
    place: "Subidkhali Govt. Rahman Ishaque Pilot High School",
    period: "2015",
    detail: "GPA: 4.61 / 5.00",
  },
];

export const work = [
  {
    title: "Full-Stack Software Engineer",
    place: "NovaZen",
    period: "July 2026 – Present",
    detail:
      "Developing scalable full-stack web applications using Laravel, PHP, Node.js, React, Next.js, FastAPI, and TypeScript across e-commerce, ERP, healthcare, recruitment, education, and microfinance platforms. Integrating Generative AI (OpenAI, RAG, embeddings, vector databases, AI agents), real-time WebSockets/SSE/Redis/Celery pipelines, JWT/OAuth RBAC, technical SEO, and production deployments.",
  },
  {
    title: "Software Engineer — Backend Developer",
    place: "Time Research & Innovation",
    period: "Nov 2025 – June 2026",
    detail:
      "Developed and maintained scalable PHP and Laravel backends, built responsive React UIs, and designed secure RESTful APIs. Administered cPanel hosting environments, domains, SSL certificates, business emails, DNS, backup/recovery routines, and technical SEO across production systems.",
  },
  {
    title: "IT Admin Officer",
    place: "Zone Sparks Limited",
    period: "July 2024 – Nov 2025",
    detail:
      "Maintained and secured IT infrastructure including networks, servers, domains, hosting, and email systems. Coordinated website performance and UX optimization, managed order fulfillment via integrated courier software, produced social media video ads, and implemented cybersecurity and data backup routines.",
  },
  {
    title: "PHP Web Developer (Intern)",
    place: "BARCODETECH AUTOMATION",
    period: "Feb 2024 – May 2024",
    detail:
      "Built and maintained PHP web applications, implemented responsive cross-browser designs, participated in code reviews, and collaborated with designers, product managers, and fellow developers.",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  year?: string;
  earnedDate?: string;
  credentialId?: string;
  image?: string;
  url?: string;
};

export const certifications: Certification[] = [
  {
    title: "Software Engineer Certification",
    issuer: "HackerRank",
    year: "2025",
    earnedDate: "03 Jan, 2025",
    credentialId: "A0997C3E4E8F",
    image: "cert-software-engineer.png",
    url: "https://www.hackerrank.com/certificates/a0997c3e4e8f",
  },
  {
    title: "SQL (Advanced) Certification",
    issuer: "HackerRank",
    year: "2024",
    earnedDate: "12 Dec, 2024",
    credentialId: "78A75823E326",
    image: "cert-sql-advanced.png",
    url: "https://www.hackerrank.com/certificates/78a75823e326",
  },
  {
    title: "Problem Solving (Intermediate) Certification",
    issuer: "HackerRank",
    year: "2024",
    earnedDate: "12 Dec, 2024",
    credentialId: "75A09B6DEED2",
    image: "cert-problem-solving-intermediate.png",
    url: "https://www.hackerrank.com/certificates/75a09b6deed2",
  },
  {
    title: "JavaScript (Intermediate) Certification",
    issuer: "HackerRank",
    year: "2024",
    earnedDate: "02 Dec, 2024",
    credentialId: "44DCFA307101",
    image: "cert-js-intermediate.png",
    url: "https://www.hackerrank.com/certificates/44dcfa307101",
  },
  {
    title: "JavaScript (Basic) Certification",
    issuer: "HackerRank",
    year: "2024",
    earnedDate: "02 Dec, 2024",
    credentialId: "E1C4790F18BA",
    image: "cert-js-basic.png",
    url: "https://www.hackerrank.com/certificates/e1c4790f18ba",
  },
  {
    title: "Python (Basic) Certification",
    issuer: "HackerRank",
    year: "2024",
    earnedDate: "14 Nov, 2024",
    credentialId: "EF69DC711438",
    image: "cert-python-basic.jpg",
    url: "https://www.hackerrank.com/certificates/ef69dc711438",
  },
  {
    title: "SQL (Basic) Certification",
    issuer: "HackerRank",
    year: "2024",
    earnedDate: "04 Nov, 2024",
    credentialId: "13B939FEEE2F",
    image: "cert-sql-basic.jpg",
    url: "https://www.hackerrank.com/certificates/13b939feee2f",
  },
  {
    title: "Book Reading Program Award",
    issuer: "British Council",
    year: "2020",
  },
];

export const services = [
  {
    title: "Frontend Development",
    description:
      "Crafting responsive, SEO-friendly, and accessible interfaces with React, Next.js, TypeScript, and Tailwind CSS — pixel-perfect and seamlessly interactive.",
    points: [
      "React, Next.js & TypeScript",
      "Tailwind CSS & UI systems",
      "Technical SEO & performance",
    ],
  },
  {
    title: "Backend Development",
    description:
      "Building robust, high-performance server-side systems with Laravel, PHP, FastAPI, and Node.js — secure REST APIs, database modeling, and RBAC.",
    points: [
      "Laravel, PHP, FastAPI & Node.js",
      "PostgreSQL, MySQL & MongoDB",
      "JWT/OAuth, RBAC & Redis/Celery",
    ],
  },
  {
    title: "Full-Stack & AI Web Apps",
    description:
      "End-to-end delivery from architecture and Generative AI integration to production hosting — ERP, healthcare, e-commerce, and SaaS platforms built to scale.",
    points: [
      "OpenAI, RAG, LangChain & Agents",
      "Payment gateways & real-time SSE/WS",
      "cPanel, Docker, SSL & CI/CD",
    ],
  },
];

export type ProjectCategory =
  | "AI & LLM"
  | "Management"
  | "E-commerce"
  | "Educations"
  | "Career & Productivity"
  | "Portfolio"
  | "Apps";

export type Project = {
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  image?: string;
  url?: string;
  liveUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "NovaZen — Solar Energy & Tech E-Commerce Platform",
    description:
      "Full-stack solar e-commerce storefront, RBAC admin console, and versioned Laravel Sanctum API (/api/v1) with product variants, coupons, Steadfast & BD Courier integration, and technical SEO.",
    category: "E-commerce",
    tags: ["Laravel", "PHP", "MySQL", "Sanctum API", "RBAC", "SEO", "Steadfast Courier", "cPanel"],
    image: "novazen.jpg",
    url: "https://github.com/sumaya76/multivendorecommerce",
    liveUrl: "https://www.novazenglobal.com/",
    featured: true,
  },
  {
    title: "BuildDesk — Construction ERP System",
    description:
      "Role-based construction ERP covering workforce, attendance, payroll with overtime, project milestones, procurement & stock ledger, approval workflows, P&L reports, and VAT PDF invoicing.",
    category: "Management",
    tags: ["Laravel 12", "PHP 8.2", "Livewire 4", "MySQL", "Bootstrap 5", "DomPDF", "Vite"],
    image: "builddesk-erp.jpg",
    url: "https://github.com/sumaya76/ERP-System",
    liveUrl: "https://erp.novazenglobal.com/",
    featured: true,
  },
  {
    title: "InterviewVerse — AI Mock Interview Platform",
    description:
      "AI mock interview and career preparation platform with personalized questions, real-time speech transcription, webcam attention tracking, STAR Story Builder, and detailed AI feedback.",
    category: "AI & LLM",
    tags: [
      "Next.js",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Gemini",
      "Groq AI",
      "Clerk OAuth",
      "Drizzle ORM",
    ],
    image: "interviewverse.jpg",
    url: "https://github.com/sumaya76/InterviewVerse",
    liveUrl: "https://interview-verse-six.vercel.app/",
    featured: true,
  },
  {
    title: "Nexora AI CRM — Customer Relationship & Sales System",
    description:
      "AI-powered CRM with JWT & RBAC, sales pipeline tracking, lead scoring, risk analysis, next-best actions, AI email drafting with SMTP, revenue forecasting, and CSV export.",
    category: "AI & LLM",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mistral AI",
      "JWT",
      "Recharts",
      "Nodemailer",
    ],
    image: "nexora-crm.jpg",
    url: "https://github.com/sumaya76/AI-CRM",
    liveUrl: "https://nexora-crm-jet.vercel.app/",
    featured: true,
  },
  {
    title: "Wayfarer — AI Travel Planner",
    description:
      "LangGraph multi-agent travel planner combining live AviationStack flight research and Tavily hotel search with Groq-generated day-by-day itineraries, budget breakdowns, and PDF/Markdown exports.",
    category: "AI & LLM",
    tags: ["Python", "Streamlit", "LangGraph", "Groq", "PostgreSQL", "AviationStack", "Tavily"],
    image: "wayfarer.jpg",
    url: "https://github.com/sumaya76/AI-taravel-Planner",
    liveUrl: "https://wayfarer-travel-planner.streamlit.app/",
    featured: true,
  },
  {
    title: "Somiti Management System — Microfinance & Cooperative Platform",
    description:
      "Complete digital microfinance platform with savings groups, loans, DPS/FDR, double-entry accounting, multi-level approvals with digital signatures, Spatie RBAC, and PDF/Excel financial reports.",
    category: "Management",
    tags: [
      "Laravel 12",
      "PHP 8.2",
      "MySQL",
      "Spatie RBAC",
      "Blade",
      "Vite",
      "DomPDF",
      "DataTables",
      "REST API",
    ],
    image: "shomiti-management-system.png",
    url: "https://github.com/sumaya76/SomitiManagementSystem",
    featured: true,
  },
  {
    title: "HireFlow — AI-Powered Applicant Tracking System (ATS)",
    description:
      "Multi-tenant AI recruitment platform featuring semantic candidate-job matching with OpenAI embeddings & pgvector, real-time Kanban pipelines via WebSockets, and Celery/Redis background jobs.",
    category: "AI & LLM",
    tags: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Celery",
      "OpenAI API",
      "AWS S3",
      "WebSockets",
    ],
    url: "https://github.com/sumaya76/hireflow",
    featured: true,
  },
  {
    title: "MediCore — Full-Stack Hospital Management System",
    description:
      "Comprehensive healthcare platform covering patient, doctor, appointment, billing, pharmacy, and analytics modules with JWT auth, PostgreSQL, PDF exports, and an AI hospital assistant.",
    category: "Management",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Laravel",
      "PostgreSQL",
      "JWT",
      "OpenAI API",
      "PDF Export",
    ],
    url: "https://github.com/sumaya76/HospitalManagement",
    featured: true,
  },
  {
    title: "SwapHub — Skill & Product Swapping Platform",
    description:
      "Full-stack barter marketplace for exchanging skills and products without money, featuring SSE real-time notifications, threaded messaging, swap proposals, reviews, and an admin moderation dashboard.",
    category: "E-commerce",
    tags: [
      "FastAPI",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "JWT",
      "SSE",
    ],
    url: "https://github.com/sumaya76/swap",
    featured: true,
  },
  {
    title: "EduManage Pro — School Management System",
    description:
      "Multi-role education platform supporting student, teacher, parent, and admin roles with attendance, fee management, examinations, library, timetable, and staff analytics.",
    category: "Educations",
    tags: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "React Query",
      "RBAC",
    ],
    url: "https://github.com/sumaya76/schoolmanagement",
    featured: true,
  },
  {
    title: "E-Commerce Order System Backend",
    description:
      "Production-style backend API for e-commerce ordering, product management, checkout, Stripe & bKash webhook handling, JWT authentication, and Swagger/OpenAPI documentation.",
    category: "E-commerce",
    tags: ["Node.js", "Express.js", "TypeScript", "Prisma", "JWT", "Stripe", "bKash", "Swagger"],
    url: "https://github.com/sumaya76/ecommerce-order-system",
  },
  {
    title: "Mini Shop — Multi-Shop E-Commerce Management",
    description:
      "Multi-shop e-commerce platform built with Laravel 12, Sanctum, and Vue 3 where administrators manage shared catalogs and shop owners manage shop-specific pricing and listings.",
    category: "E-commerce",
    tags: ["Laravel 12", "PHP", "Vue 3", "Sanctum", "Vite", "MySQL"],
    url: "https://github.com/sumaya76/SmallE-commerceManagement",
  },
  {
    title: "SEO Rank Tracker",
    description:
      "AI-powered web application for analyzing website SEO performance, tracking keyword rankings, and generating actionable insights to improve search visibility.",
    category: "AI & LLM",
    tags: ["TypeScript", "React", "AI Integration", "SEO Analytics"],
    url: "https://github.com/sumaya76/SEO_RANK_TRACKER",
  },
  {
    title: "LearnHub — Online Learning Platform",
    description:
      "Full-stack online learning platform featuring course discovery, student enrollment, Stripe payments, and JWT authentication.",
    category: "Educations",
    tags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "JWT Auth",
      "Stripe",
    ],
    image: "learnHub.png",
    url: "https://github.com/sumaya76/learnhUB",
  },
  {
    title: "AI Resume Builder",
    description:
      "ATS-optimized AI resume builder with real-time editing, customizable sections, and PDF export.",
    category: "Career & Productivity",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Supabase",
      "PDF Export",
      "TanStack Router",
    ],
    image: "Resumebuilder.png",
    url: "https://github.com/sumaya76/resumyBuilder",
  },
  {
    title: "SmartMeal Backend API",
    description:
      "FastAPI backend using PostgreSQL, Redis, SQLAlchemy migrations, Docker containerization, and Swagger documentation for meal and plan management.",
    category: "Management",
    tags: ["FastAPI", "Python", "PostgreSQL", "Redis", "Docker", "Swagger API", "SQLAlchemy"],
    image: "SmartMeal.png",
    url: "https://github.com/sumaya76/SmartMeal",
  },
  {
    title: "Labish — Hotel Booking System",
    description:
      "Hospitality platform with user registration, hotel search, booking cart, instant confirmations, and a comprehensive admin dashboard.",
    category: "Management",
    tags: ["Laravel 11", "PHP", "MySQL", "Bootstrap", "JavaScript"],
    image: "Hotel management.jpg",
    url: "https://github.com/sumaya76/Hotelmanagement",
  },
  {
    title: "Document Management System (DMS)",
    description:
      "Laravel-based DMS supporting PDF, Word, and image uploads with role-based permissions and admin oversight on files and categories.",
    category: "Management",
    tags: ["Laravel 11", "PHP", "MySQL", "Bootstrap", "JavaScript"],
    image: "document_management.png",
    url: "https://github.com/sumaya76/document-management",
  },
  {
    title: "FurniFrenzy — Furniture E-Commerce",
    description:
      "Responsive furniture e-commerce store with PHP & MySQL backend, SSLCommerz integration, and dynamic CMS for store management.",
    category: "E-commerce",
    tags: ["PHP", "MySQL", "Bootstrap", "SSLCommerz", "HTML/CSS", "JavaScript"],
    image: "ecommerce_furniture.jpg",
    url: "https://github.com/sumaya76/ecommerce_project",
  },
  {
    title: "Food E-Commerce Website",
    description:
      "Mobile-optimized food e-commerce platform with dynamic cart, secure auth, reviews, wishlist, PayPal integration, and newsletter.",
    category: "E-commerce",
    tags: ["Laravel 11", "PHP", "MySQL", "Bootstrap", "PayPal", "JavaScript"],
    image: "ecommerce_food.png",
    url: "https://github.com/sumaya76/E-CommerceProjectLaravel",
  },
  {
    title: "Modern E-Commerce Frontend System",
    description:
      "Interactive e-commerce frontend built with React, TypeScript, Tailwind CSS, Context API, and Framer Motion.",
    category: "E-commerce",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Context API", "Framer Motion"],
    image: "ecommerce-frontend.png",
    url: "https://github.com/sumaya76/ecommerce",
  },
  {
    title: "Personal 3D Portfolio Website",
    description:
      "Immersive 3D developer portfolio featuring dynamic project gallery, animations, and interactive links.",
    category: "Portfolio",
    tags: ["React.js", "Three.js", "Styled-components", "JavaScript"],
    image: "3d-portfolio.png",
    url: "https://github.com/sumaya76/Sumaya_portfolio",
  },
  {
    title: "Personal Portfolio Website",
    description: "Clean, responsive personal portfolio built with HTML, CSS, and JavaScript.",
    category: "Portfolio",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "personal-portfolio.png",
    url: "https://github.com/sumaya76/My-Portfolio",
  },
  {
    title: "GitHub Profiles Search App",
    description:
      "Interactive search app for exploring GitHub user profiles, stats, and repositories via the GitHub API.",
    category: "Apps",
    tags: ["JavaScript", "Fetch API", "CSS"],
    image: "GitHub Profiles.jpg",
    url: "https://github.com/sumaya76/githubprofile",
    liveUrl: "https://hilarious-sawine-903797.netlify.app/",
  },
  {
    title: "Dynamic Dictionary App",
    description:
      "Interactive English dictionary providing definitions, synonyms, antonyms, and audio pronunciation via Dictionary API.",
    category: "Apps",
    tags: ["JavaScript", "Fetch API", "CSS"],
    image: "English Dictionary.png",
    url: "https://github.com/sumaya76/Dynamic-Dictionary-App",
    liveUrl: "https://serene-youtiao-c2112d.netlify.app/",
  },
  {
    title: "Food Search App",
    description:
      "React app for real-time meal search and filtering by Breakfast, Lunch, Dinner, and Snacks.",
    category: "Apps",
    tags: ["React.js", "Styled-components", "Fetch API"],
    image: "Food Search App.jpg",
    url: "https://github.com/sumaya76/project_four",
  },
  {
    title: "Currency Converter",
    description: "Real-time currency conversion utility powered by exchange rate Fetch API calls.",
    category: "Apps",
    tags: ["JavaScript", "Fetch API", "CSS"],
    image: "Currency Converter.png",
    url: "https://github.com/sumaya76/currency-converter",
    liveUrl: "https://nimble-khapse-9d1049.netlify.app/",
  },
  {
    title: "Countdown Timer",
    description:
      "Lightweight responsive countdown timer built with vanilla JavaScript, HTML, and CSS.",
    category: "Apps",
    tags: ["JavaScript", "CSS", "HTML"],
    image: "Countdown Timer.png",
    url: "https://github.com/sumaya76/countdown-timer",
    liveUrl: "https://keen-nasturtium-891d5d.netlify.app/",
  },
];

export const testimonials = [
  {
    quote:
      "Sumaya delivered an exceptional application for our business. Her attention to detail, creative solutions, and commitment to deadlines made the process seamless and enjoyable.",
    name: "Emily Grace",
    role: "CEO, Tech Corp",
  },
  {
    quote:
      "I was amazed by Sumaya's ability to translate complex ideas into a functional and beautiful product. Her dedication and professionalism throughout were truly impressive.",
    name: "David Brooks",
    role: "Entrepreneur",
  },
  {
    quote:
      "Collaborating with Sumaya was fantastic. Her expertise in full-stack development helped us launch our platform on time with clear communication every step of the way.",
    name: "Sophia Anderson",
    role: "Project Manager, Digital Startups",
  },
];
