export type SkillLevel = "Intermediate" | "Familiar" | "Basic";

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: "programming" | "analytics" | "ml" | "tools";
  label: string;
  items: SkillItem[];
}

export type ProjectVisualType =
  | "healthcare"
  | "sales"
  | "railway"
  | "nlp"
  | "ml";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  visual: ProjectVisualType;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl: string | null;
  isPlaceholder?: boolean;
}

export interface EducationNode {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  note: string;
}

export const PROFILE = {
  firstName: "SNEHA",
  fullName: "Sneha Sahu",
  roleLine: "Data Analyst · Machine Learning Enthusiast · Generative AI Developer",
  shortIntro:
    "B.Tech CS (Cyber Security) fresher transforming raw data into meaningful insights and intelligent AI applications.",
  aboutStatement:
    "I am a B.Tech Computer Science (Cyber Security) fresher with hands-on project work across Python, SQL, Power BI, Machine Learning, Deep Learning, and Generative AI — focused on solving real-world problems through data-driven analysis and intelligent applications.",
  // Replace with your real email address before deploying.
  email: "ADD YOUR EMAIL HERE",
  githubUrl: "https://github.com/snehasahu01",
  linkedinUrl:
    "https://www.linkedin.com/in/sneha-sahu-4677a2382?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  // Replace with your hosted PDF resume link (or /resume.pdf inside public/).
  resumeUrl: "https://github.com/snehasahu01",
  characterImage: "/images/sneha-character.webp",
};

// Strictly factual values derived from provided details (no invented metrics).
export const FACT_STRIP = [
  { value: 5, displaySuffix: "", label: "Featured Projects", isNumeric: true },
  { value: 4, displaySuffix: "", label: "Skill Domains", isNumeric: true },
  { value: 0, displayText: "B.Tech", label: "CS · Cyber Security", isNumeric: false },
  { value: 0, displayText: "SIRT", label: "Bhopal · Fresher", isNumeric: false },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    items: [
      { name: "Python", level: "Intermediate" },
      { name: "SQL", level: "Intermediate" },
      { name: "Java", level: "Basic" },
      { name: "HTML", level: "Basic" },
      { name: "CSS", level: "Basic" },
    ],
  },
  {
    id: "analytics",
    label: "Data & Viz",
    items: [
      { name: "Power BI", level: "Intermediate" },
      { name: "Tableau", level: "Familiar" },
      { name: "Pandas", level: "Intermediate" },
      { name: "NumPy", level: "Intermediate" },
      { name: "Matplotlib", level: "Familiar" },
      { name: "Data Analysis", level: "Intermediate" },
      { name: "MySQL", level: "Intermediate" },
      { name: "Excel", level: "Intermediate" },
    ],
  },
  {
    id: "ml",
    label: "ML & Gen AI",
    items: [
      { name: "Machine Learning", level: "Intermediate" },
      { name: "Deep Learning", level: "Familiar" },
      { name: "Generative AI", level: "Familiar" },
      { name: "LangChain", level: "Familiar" },
      { name: "RAG", level: "Familiar" },
      { name: "AI App Dev", level: "Familiar" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Deploy",
    items: [
      { name: "Streamlit", level: "Intermediate" },
      { name: "Git", level: "Intermediate" },
      { name: "GitHub", level: "Intermediate" },
      { name: "Replit", level: "Familiar" },
      { name: "Docker", level: "Familiar" },
      { name: "Caddy", level: "Basic" },
      { name: "SSL / sslip.io", level: "Basic" },
      { name: "Server Config", level: "Basic" },
    ],
  },
];

// Dynamic projects array — append new objects here to display them automatically.
export const PROJECTS: ProjectItem[] = [
  {
    id: "healthcare-analytics",
    index: "01",
    title: "Healthcare Analytics Dashboard",
    description:
      "An interactive healthcare analytics dashboard analyzing hospital admissions, patient demographics, medical conditions, billing, insurance providers, and hospital performance.",
    technologies: ["Python", "MySQL", "Power BI", "DAX", "Power Query"],
    githubUrl: null,
    liveDemoUrl: null,
    visual: "healthcare",
  },
  {
    id: "blinkit-sales",
    index: "02",
    title: "Blinkit Sales Analytics Dashboard",
    description:
      "Interactive Power BI dashboard analyzing sales performance, outlet performance, product categories, and customer insights.",
    technologies: ["Power BI", "Excel", "DAX", "Power Query"],
    githubUrl: "https://github.com/snehasahu01/Blinkit-powerbi-dashboard",
    liveDemoUrl: null,
    visual: "sales",
  },
  {
    id: "railway-booking",
    index: "03",
    title: "Railway Booking System",
    description:
      "A Python and Streamlit-based railway booking application featuring OTP login, passenger information, train selection, ticket booking, PNR generation, QR codes, editing, and cancellation.",
    technologies: ["Python", "Streamlit", "MySQL", "QR Code"],
    githubUrl: "https://github.com/snehasahu01/Railway-booking-system",
    liveDemoUrl: null,
    visual: "railway",
  },
  {
    id: "fake-job-detector",
    index: "04",
    title: "Fake Job & Internship Detector",
    description:
      "A Machine Learning application that analyzes job descriptions and identifies potentially fraudulent job postings using NLP and classification techniques.",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "TF-IDF",
      "Logistic Regression",
    ],
    githubUrl: "https://github.com/snehasahu01/Fake_Job_Internship_Detector",
    liveDemoUrl: null,
    visual: "nlp",
  },
  {
    id: "ml-prediction-app",
    index: "05",
    title: "Machine Learning Prediction App",
    description:
      "A machine learning-based prediction application with an interactive Streamlit interface for live model inference.",
    technologies: ["Python", "Machine Learning", "Scikit-learn", "Streamlit"],
    githubUrl: "https://github.com/snehasahu01/Ml-project",
    liveDemoUrl: "https://ml-project-wyjzxhxjhuuyzqfuxessdh.streamlit.app/",
    visual: "ml",
  },
];

// Leave empty ([]) to hide the Certifications section entirely.
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-1",
    name: "Certification Name",
    issuer: "Issuing Organization",
    date: "Completion Date",
    credentialUrl: null,
    isPlaceholder: true,
  },
  {
    id: "cert-2",
    name: "Certification Name",
    issuer: "Issuing Organization",
    date: "Completion Date",
    credentialUrl: null,
    isPlaceholder: true,
  },
  {
    id: "cert-3",
    name: "Certification Name",
    issuer: "Issuing Organization",
    date: "Completion Date",
    credentialUrl: null,
    isPlaceholder: true,
  },
];

export const EDUCATION_JOURNEY: EducationNode[] = [
  {
    id: "edu-btech",
    tag: "Education",
    title: "B.Tech — Computer Science (Cyber Security)",
    subtitle: "Sagar Institute of Research & Technology (SIRT), Bhopal",
    note: "Core focus in Data Analytics, Python, SQL, Machine Learning, and Generative AI projects.",
  },
  {
    id: "edu-status",
    tag: "Current Status",
    title: "Fresher · Open to Opportunities",
    subtitle: "Data Analyst · ML Engineer · Generative AI",
    note: "Actively building portfolio applications and seeking entry-level roles to apply analytical and AI skills.",
  },
];
