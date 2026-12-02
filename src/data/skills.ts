
export type Skill = {
  name: string;
  icon: string;
  color: string;
};

export type SkillCategory = {
  id: string;
  name: string;
  label: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    name: "Languages",
    label: "Programming Languages",
    skills: [
      {
        name: "JavaScript",
        icon: "javascript",
        color: "#F7DF1E",
      },
      {
        name: "TypeScript",
        icon: "typescript",
        color: "#3178C6",
      },
      {
        name: "Python",
        icon: "python",
        color: "#3776AB",
      },
      {
        name: "Java",
        icon: "java",
        color: "#ED8B00",
      },
      {
        name: "C#",
        icon: "csharp",
        color: "#A179DC",
      },
      {
        name: "PHP",
        icon: "php",
        color: "#777BB4",
      },
    ],
  },
  {
    id: "frameworks",
    name: "Frameworks",
    label: "Frameworks & Libraries",
    skills: [
      {
        name: "React",
        icon: "react",
        color: "#61DAFB",
      },
      {
        name: "Next.js",
        icon: "nextjs",
        color: "#FFFFFF",
      },
      {
        name: "Node.js",
        icon: "nodejs",
        color: "#68A063",
      },
      {
        name: "Express.js",
        icon: "express",
        color: "#FFFFFF",
      },
      {
        name: "Laravel",
        icon: "laravel",
        color: "#FF2D20",
      },
      {
        name: "Tailwind CSS",
        icon: "tailwindcss",
        color: "#38BDF8",
      },
      {
        name: "Vite",
        icon: "vite",
        color: "#A78BFA",
      },
      {
        name: "Flask",
        icon: "flask",
        color: "#FFFFFF",
      },
    ],
  },
  {
    id: "databases",
    name: "Databases",
    label: "Databases & Backend",
    skills: [
      {
        name: "MongoDB",
        icon: "mongodb",
        color: "#47A248",
      },
      {
        name: "MySQL",
        icon: "mysql",
        color: "#4479A1",
      },
      {
        name: "Firebase",
        icon: "firebase",
        color: "#FFCA28",
      },
      {
        name: "SQLite",
        icon: "sqlite",
        color: "#44A9DC",
      },
      {
        name: "Prisma",
        icon: "prisma",
        color: "#A5B4FC",
      },
    ],
  },
  {
    id: "devops",
    name: "DevOps",
    label: "Development & DevOps Tools",
    skills: [
      {
        name: "Git",
        icon: "git",
        color: "#F05032",
      },
      {
        name: "GitHub",
        icon: "github",
        color: "#FFFFFF",
      },
      {
        name: "Docker",
        icon: "docker",
        color: "#2496ED",
      },
      {
        name: "Jenkins",
        icon: "jenkins",
        color: "#D24939",
      },
      {
        name: "VS Code",
        icon: "vscode",
        color: "#007ACC",
      },
      {
        name: "Linux",
        icon: "linux",
        color: "#FCC624",
      },
    ],
  },
  {
    id: "testing",
    name: "Testing",
    label: "Testing & Quality Assurance",
    skills: [
      {
        name: "Jest",
        icon: "jest",
        color: "#C21325",
      },
      {
        name: "Vitest",
        icon: "vitest",
        color: "#A8CF45",
      },
      {
        name: "SonarQube",
        icon: "sonarqube",
        color: "#4E9BCD",
      },
    ],
  },
  {
    id: "design",
    name: "Design",
    label: "Design & Web Fundamentals",
    skills: [
      {
        name: "Figma",
        icon: "figma",
        color: "#A259FF",
      },
      {
        name: "HTML5",
        icon: "html5",
        color: "#E34F26",
      },
      {
        name: "CSS3",
        icon: "css3",
        color: "#1572B6",
      },
    ],
  },
];
