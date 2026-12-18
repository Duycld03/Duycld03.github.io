export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
  technologies: string[];
}

export const profile = {
  name: "Duy Nguyễn",
  fullName: "Nguyễn Trường Duy",
  handle: "Duycld03",
  role: "Backend-Oriented Software Engineer",
  tagline:
    "Backend-oriented Software Engineer focusing on ASP.NET Core and PostgreSQL, with fullstack delivery across Vue / Nuxt and React.",
  status: "Available for new opportunities",
  location: "Can Tho, Vietnam",
  avatarUrl: "https://github.com/Duycld03.png",
  socials: {
    github: "https://github.com/Duycld03",
    email: "mailto:truongduy2003@gmail.com",
  },
  skills: [
    {
      category: "Backend & Systems",
      skills: [
        "C#",
        "ASP.NET Core",
        "Clean Architecture",
        "EF Core",
        "SignalR",
        "RESTful APIs",
        "Node.js / Express.js",
      ],
    },
    {
      category: "Databases & Frontend",
      skills: [
        "PostgreSQL",
        "PostGIS",
        "pgvector",
        "MongoDB",
        "TypeScript",
        "Vue / Nuxt",
        "React",
        "Pinia",
        "Tailwind CSS",
      ],
    },
    {
      category: "Testing, DevOps & Integrations",
      skills: [
        "xUnit",
        "Vitest",
        "Docker",
        "Nginx",
        "GitHub Actions (CI/CD)",
        "Gemini API (Structured JSON)",
        "MoMo & VNPay IPN Webhooks",
        "QuestPDF",
      ],
    },
  ] as SkillGroup[],
  experiences: [
    {
      period: "2025 — 2026",
      role: "Geospatial Data Processing",
      company: "Aero Asahi Viet Nam (Project: Oruso)",
      description:
        "Processed and reviewed GIS spatial datasets to meet strict accuracy standards for Japanese client deliverables, checking map data for coordinate, attribute, and boundary discrepancies.",
      technologies: ["Spatial Data", "GIS QA", "Deliverable Review"],
    },
    {
      period: "2024 — 2025",
      role: "Frontend Developer Intern",
      company: "UTA Solution (Project: Pago)",
      description:
        "Developed and optimized React web interfaces for an agricultural production management platform, built agricultural data visualization and process management features, and participated in developing an AI pest-detection model.",
      technologies: ["React", "Tailwind CSS", "Data Visualization"],
    },
    {
      period: "2021 — 2025",
      role: "B.Sc. in Software Engineering (GPA: 8.3 / 10)",
      company: "FPT University",
      description:
        "Graduated in Software Engineering with strong foundations in data structures, relational/spatial databases, clean software architecture, and fullstack delivery.",
      technologies: ["C#", ".NET", "TypeScript", "SQL", "Software Engineering"],
    },
  ] as ExperienceItem[],
};
