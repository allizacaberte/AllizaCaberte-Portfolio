
export type ProjectCategory =
  | "Web Development"
  | "Cybersecurity"
  | "Software Development"
  | "QA & DevOps";

export type Project = {
  id: string;
  title: string;
  category: string;
  filterCategory: ProjectCategory;
  description: string;
  image: string;
  technologies: string[];
  featured: boolean;

  overview?: string;
  projectType?: string;
  role?: string;
  year?: string;
  features?: string[];
  contributions?: string[];
  challenges?: string[];
  screenshots?: string[];
  github?: string;
  demo?: string;
};

export const projectCategories = [
  "All",
  "Web Development",
  "Cybersecurity",
  "QA & DevOps",
] as const;

export const projects: Project[] = [
  /* ========================================
     MERAKI
  ======================================== */

  {
    id: "meraki",
    title: "Meraki",
    category: "Full-Stack Application",
    filterCategory: "Web Development",

    description:
      "Connecting freelancers and entrepreneurs through an all-in-one commission management platform.",

    image: "/images/projects/meraki.png",

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],

    featured: true,

    role: "UI/UX Designer",

    overview:
      "Meraki is a full-stack commission management platform designed to connect freelance creators, clients, and entrepreneurs within a centralized digital marketplace. It combines commission listings, project requests, portfolio displays, integrated shopfronts, messaging, and payment functionalities into a single platform. Through social-feed discovery and real-time commission queue tracking, Meraki simplifies the process of discovering creative services and managing commissions. The platform aims to support not only artists, but also web designers, developers, freelance professionals, and technopreneurs by providing a convenient and secure environment for managing their creative businesses.",

    features: [
      "Centralized commission management dashboard.",
      "Commission listings and client request management.",
      "Integrated shopfront and portfolio displays.",
      "Social-feed discovery for creative services.",
      "Real-time commission queue tracking.",
      "Built-in payment functionality.",
      "Integrated messaging between freelancers and clients.",
      "Support for multiple creative and professional services.",
    ],

    contributions: [
      "Collaborated with the UI/UX design team to develop the platform's visual interface.",
      "Contributed to the design of user-centered interfaces for the commission management platform.",
      "Supported the development of a consistent and intuitive user experience.",
    ],

    challenges: [],

    screenshots: [],

    // Repository link pending.
    github: "",

    // Not currently deployed.
    demo: "",
  },

  /* ========================================
     NYXENOS
  ======================================== */

  {
    id: "nyxenos",
    title: "NyxenOS",
    category: "Cybersecurity & Operating Systems",
    filterCategory: "Cybersecurity",

    description:
      "A lightweight Linux-based operating system making digital privacy and cybersecurity more accessible.",

    image: "/images/projects/nyxenos.png",

    technologies: [
      "Linux",
      "Python",
      "Shell Scripting",
      "AppArmor",
      "SQLite",
      "SQLCipher",
      "Figma",
    ],

    featured: true,

    projectType: "Undergraduate Thesis — Ongoing",
    role: "UI/UX Designer & Thesis Researcher",
    year: "2026 – Present",

    overview:
      "NyxenOS is a lightweight, privacy-oriented Linux-based operating system being developed to address the increasing cybersecurity challenges encountered by young adults in Luzon. The project focuses on integrating security-oriented features and user-centered protective mechanisms into an accessible computing environment. It aims to educate users, encourage secure operating system practices, and reduce vulnerability to phishing attacks without requiring extensive technical knowledge. Through a simplified security interface and automated protective mechanisms, NyxenOS seeks to make privacy-conscious computing more approachable for college students and young professionals. The project is currently under development as an undergraduate thesis.",

    features: [
      "Lightweight Linux-based operating system environment.",
      "Centralized and user-friendly security dashboard.",
      "Planned firewall management and network protection.",
      "Planned application security through AppArmor.",
      "Planned Secure DNS and DNS-over-HTTPS configuration.",
      "Planned VPN integration and MAC address randomization.",
      "Phishing detection and cybersecurity awareness mechanisms.",
      "Security notifications and threat history.",
      "Secure computing recommendations and educational resources.",
    ],

    contributions: [
      "Designed user interface concepts and prototypes for the operating system's security dashboard.",
      "Focused on making cybersecurity features accessible to users with limited technical knowledge.",
      "Contributed to thesis research, academic writing, and project documentation.",
      "Supported the identification of user needs and security-related requirements.",
      "Collaborated with the thesis team to align interface design with research objectives.",
    ],

    challenges: [],

    screenshots: [],

    // Confidential thesis repository.
    github: "",

    // Ongoing development.
    demo: "",
  },

  /* ========================================
     VIVIDÉ
  ======================================== */

  {
    id: "vivide",
    title: "Vividé",
    category: "Community & Lifestyle Platform",
    filterCategory: "Web Development",

    description:
      "An inclusive community celebrating creativity, individuality, and sustainable self-expression through fashion and beauty.",

    image: "/images/projects/vivide.png",

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],

    featured: true,

    projectType: "48-Hour Hackathon Project",
    role: "UI/UX Designer & Frontend Developer",
    year: "2026",

    overview:
      "Vividé is a community-driven web platform that provides an inclusive and encouraging space for users to share makeup looks, fashion styles, cosplay ideas, and creative tutorials. The platform celebrates individuality while promoting mindful consumption and sustainable fashion through upcycling and thrift-inspired content. Its concept is represented by a mask, symbolizing the different personas people adopt through personal style. Rather than viewing the mask as a means of concealment, Vividé reframes it as a tool for exploration, encouraging users to discover and express their authentic identities. Developed during a 48-hour hackathon, the project combines creativity, community engagement, and sustainability into a meaningful digital experience.",

    features: [
      "Community-driven fashion, beauty, and cosplay content.",
      "Creative tutorials and personal style sharing.",
      "Discovery of makeup looks and fashion inspiration.",
      "Positive and inclusive community interactions.",
      "Sustainable fashion and upcycling content.",
      "Thrift-inspired styling and mindful consumption.",
      "A visual identity centered on authentic self-expression.",
    ],

    contributions: [
      "Contributed to the platform's visual identity and user interface design.",
      "Translated design concepts into functional frontend interfaces.",
      "Collaborated with the development team to create a cohesive and engaging user experience.",
      "Supported frontend development within the 48-hour hackathon timeframe.",
    ],

    challenges: [],

    screenshots: [],

    // Repository link pending.
    github: "",

    demo: "https://software-testing-finals-xvio-lilac.vercel.app/",
  },

  /* ========================================
     SEQILY
  ======================================== */

  {
    id: "seqily",
    title: "Seqily",
    category: "Web Application",
    filterCategory: "Web Development",

    description:
      "A community-driven comic catalog for discovering, reviewing, and organizing stories worth reading.",

    image: "/images/projects/seqily.png",

    technologies: [
      "Next.js",
      "React",
    ],

    featured: true,

    projectType: "Academic Project",
    role: "UI/UX Designer & Frontend Developer",

    overview:
      "Seqily is a web-based platform designed to help readers discover, evaluate, and organize manga, manhwa, manhua, and webcomics through community-driven ratings and reviews. Rather than hosting comic content directly, Seqily functions as a centralized discovery and catalog platform where users can explore titles, access detailed comic information, and share their reading experiences. Users can submit ratings and reviews, save their favorite series, and organize personal reading lists. The platform aims to make comic discovery more convenient while encouraging readers to engage with a community that shares their interests.",

    features: [
      "Centralized manga, manhwa, manhua, and webcomic catalog.",
      "Comic browsing and search functionality.",
      "Detailed comic information pages.",
      "Community-driven ratings and reviews.",
      "Personal favorites and saved titles.",
      "Custom reading lists and collection management.",
      "User authentication and personalized experiences.",
      "Administrative interfaces for platform management.",
    ],

    contributions: [
      "Contributed to the platform's UI/UX design and visual consistency.",
      "Developed the administrative pages of the web application.",
      "Designed interfaces supporting administrative workflows.",
      "Focused on usability within the administrative interface.",
      "Collaborated with the development team to maintain a consistent user experience across the platform.",
    ],

    challenges: [],

    screenshots: [],

    // Repository link pending.
    github: "",

    demo: "https://seqily.vercel.app/",
  },

  /* ========================================
     GLOWLAB
  ======================================== */

  {
    id: "glowlab",
    title: "Glowlab",
    category: "E-Commerce & POS System",
    filterCategory: "Web Development",

    description:
      "A skincare e-commerce platform integrating online shopping, inventory management, and point-of-sale operations.",

    image: "/images/projects/glowlab.png",

    technologies: [
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],

    featured: true,

    role: "Database Developer",

    overview:
      "Glowlab is an integrated e-commerce and point-of-sale system designed to provide customers with a convenient and accessible platform for purchasing skincare products while supporting efficient retail store management. The system combines an online storefront with a backend POS system that allows administrators and staff to manage product listings, monitor inventory, process customer orders, and track sales transactions. Through automated inventory updates and role-based access, Glowlab aims to reduce manual work, minimize operational errors, improve transaction efficiency, and enhance the overall shopping experience for customers.",

    features: [
      "Online skincare product catalog.",
      "Shopping cart and customer order management.",
      "Integrated point-of-sale system.",
      "Real-time inventory and sales tracking.",
      "Product listing and stock management.",
      "Sales transaction monitoring.",
      "Role-based access for administrators, staff, and customers.",
      "Automated processes to reduce manual errors.",
    ],

    contributions: [
      "Worked as one of two database developers responsible for the project's MySQL database.",
      "Contributed to SQL development supporting the e-commerce and point-of-sale functionalities.",
      "Collaborated on database-related tasks required by the application.",
      "Supported the development team in integrating database functionalities with the system.",
    ],

    challenges: [],

    screenshots: [],

    // Repository link pending.
    github: "",

    // Not currently deployed.
    demo: "",
  },

  /* ========================================
     ANITRACK
  ======================================== */

  {
    id: "anitrack",
    title: "AniTrack",
    category: "Software Testing & QA",
    filterCategory: "QA & DevOps",

    description:
      "An anime discovery and tracking platform evaluated through comprehensive software testing and quality assurance.",

    image: "/images/projects/anitrack.png",

    technologies: [
      "Next.js",
      "React",
      "Prisma",
      "Selenium IDE",
      "Manual Testing",
      "Black-Box Testing",
    ],

    featured: false,

    projectType: "Academic Software Testing Project",
    role: "Software QA Tester",
    year: "2026",

    overview:
      "AniTrack is an anime discovery and tracking web application inspired by the social cataloging experience of Letterboxd. The platform allows anime enthusiasts to discover titles, record their viewing experiences, submit ratings and reviews, and organize personalized anime lists. As part of a Fundamentals of Software Testing academic project, AniTrack underwent functional, usability, exploratory, regression, and non-functional testing to evaluate its reliability, usability, and overall software quality. The team executed 53 functional test cases, with 46 passing and seven failing, resulting in an overall functional success rate of 86.79%. The testing process identified opportunities to improve input validation, navigation, review management, and application performance.",

    features: [
      "Anime catalog with browsing and search functionality.",
      "Anime ratings and community reviews.",
      "Personal anime diary and viewing history.",
      "Custom anime lists and collection management.",
      "User authentication and profile management.",
      "Personalized account settings.",
      "Manual black-box functional testing across seven application modules.",
      "Automated regression testing using Selenium IDE.",
      "Defect tracking and quantitative quality analysis.",
      "Visual quality assurance dashboard and testing reports.",
    ],

    contributions: [
      "Participated in the collaborative software testing and quality assurance process.",
      "Contributed to the evaluation of application functionalities against expected requirements.",
      "Supported defect identification and documentation.",
      "Collaborated with the testing team to assess application reliability and usability.",
      "Contributed to the project's overall software quality assessment.",
    ],

    challenges: [
      "The team identified navigation inconsistencies affecting anime catalog discovery and recommended clearer navigation behavior.",
      "Usability and exploratory testing revealed missing account recovery and review management functionalities.",
      "Regression testing identified duplicate diary entries and list names, highlighting the need for stronger input validation.",
      "Non-functional testing revealed occasional page-loading delays and opportunities for performance optimization.",
    ],

    screenshots: [],

    // Confidential repository.
    github: "",

    // Deployed website link pending.
    demo: "",
  },

  /* ========================================
     CRITIC'S FRAME
  ======================================== */

  {
    id: "critics-frame",
    title: "Critic’s Frame",
    category: "Software Quality Engineering",
    filterCategory: "QA & DevOps",

    description:
      "A movie review platform showcasing automated testing, continuous delivery, and modern software quality engineering practices.",

    image: "/images/projects/critics-frame.png",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Prisma ORM",
      "PostgreSQL",
      "TMDB API",
      "Vitest",
      "Testing Library",
      "SonarQube",
      "ESLint",
      "Git",
      "GitHub",
      "Jenkins",
      "Docker",
    ],

    featured: false,

    projectType: "Academic Software Quality Engineering Project",
    role: "DevOps & CI/CD Pipeline Developer",
    year: "2026",

    overview:
      "Critic’s Frame is a movie retrospective and review web application designed for film enthusiasts and critics to discover movies, explore community reviews, and evaluate films through user-generated ratings. Beyond its core application functionalities, the project demonstrates the practical implementation of software quality engineering and DevOps principles throughout the software development lifecycle. The team implemented a structured Git branching strategy, automated testing, code coverage analysis, SonarQube quality gates, versioned build artifacts, and containerized continuous delivery using Jenkins and Docker. The final automated testing results recorded 395 passing tests across 13 test files, achieving a 100% test pass rate and more than 80% coverage across statements, branches, functions, and lines. The project also demonstrated pipeline failure detection, recovery, and dependency security auditing.",

    features: [
      "Movie discovery and browsing through the TMDB API.",
      "Movie ratings and community review functionality.",
      "Structured Git feature, development, and main branching strategy.",
      "Automated continuous integration pipeline using Jenkins.",
      "Branch-specific pipeline execution.",
      "Automated testing using Vitest and Testing Library.",
      "Code coverage reporting and static code analysis.",
      "SonarQube quality gate integration.",
      "Versioned build artifact generation and archiving.",
      "Containerized continuous delivery using Docker.",
      "Deployment workflow supporting DEV, TEST, ACC, and PROD environments.",
      "Pipeline failure detection and recovery demonstration.",
      "Dependency vulnerability auditing.",
    ],

    contributions: [
      "Configured the Docker-based development and CI/CD infrastructure.",
      "Set up Jenkins for automated continuous integration workflows.",
      "Integrated SonarQube for static code analysis and quality gate evaluation.",
      "Worked on automated build, testing, and deployment pipeline configuration.",
      "Supported Git branching workflows and integration between development and main branches.",
      "Participated in pipeline troubleshooting and failure recovery demonstrations.",
    ],

    challenges: [
      "Configured branch-specific CI pipeline stages to support feature development, integration, and production-ready builds.",
      "Integrated automated testing and SonarQube quality gates into the Jenkins pipeline to detect quality issues before deployment.",
      "Worked on a versioned artifact workflow to support consistent builds and continuous delivery.",
      "Demonstrated pipeline failure detection and recovery through a dedicated failure demonstration branch.",
    ],

    screenshots: [],

    github: "https://github.com/allizacaberte/sqe-final-project",

    // Local Docker deployment only.
    demo: "",
  },
];

/* ========================================
   FEATURED PROJECTS
======================================== */

export const featuredProjects = projects.filter(
  (project) => project.featured
);

/* ========================================
   FIND PROJECT BY ID
======================================== */

export function getProjectById(id: string) {
  return projects.find(
    (project) => project.id === id
  );
}
