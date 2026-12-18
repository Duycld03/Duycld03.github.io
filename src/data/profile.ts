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
  role: "Software Engineer",
  tagline:
    "Software Engineer specializing in ASP.NET Core (.NET 10), TypeScript, Vue / Nuxt, React, and PostgreSQL.",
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
        "ASP.NET Core (.NET 10)",
        "Clean Architecture",
        "Entity Framework Core",
        "Node.js / Express.js",
        "SignalR",
        "RESTful APIs",
      ],
    },
    {
      category: "Frontend & Mobile",
      skills: [
        "TypeScript",
        "JavaScript",
        "Vue / Nuxt",
        "React",
        "React Native",
        "Pinia",
        "Tailwind CSS",
        "HTML / CSS",
      ],
    },
    {
      category: "Databases, Testing & DevOps",
      skills: [
        "PostgreSQL",
        "pgvector",
        "PostGIS",
        "MongoDB",
        "xUnit",
        "Vitest",
        "Gemini API",
        "Docker",
        "GitHub Actions (CI/CD)",
      ],
    },
  ] as SkillGroup[],
  experiences: [
    {
      period: "2025 — 2026",
      role: "Geospatial Data Processing",
      company: "Aero Asahi Viet Nam (Project: Oruso)",
      description:
        "Processed, cleaned, and validated large-scale spatial datasets to meet strict accuracy standards for Japanese GIS specifications; executed validation pipelines to detect topology anomalies, attribute discrepancies, and coordinate alignment errors.",
      technologies: ["Spatial Data", "GIS Validation", "Topology QA"],
    },
    {
      period: "2024 — 2025",
      role: "Frontend Developer Intern",
      company: "UTA Solution (Project: Pago)",
      description:
        "Developed responsive user interfaces for an agricultural production management web platform; built interactive harvest-analytics visualization widgets and assisted in evaluating computer vision models for early pest detection.",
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
