export interface SkillItem {
  name: string;
  level?: string;
  note?: string;
  practicalApplication?: string;
}

export interface SkillCategory {
  title: string;
  category: string;
  description: string;
  items: SkillItem[];
}

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: string;
  badge: string;
  description: string;
  problemSolved: string;
  whatIBuilt: string;
  keyContribution: string;
  verifiedResults: string;
  architecture: string[];
  metrics: string[];
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  videoPreviewPath: string;
  diagramSteps: string[];
  status: 'Completed' | 'In Progress' | 'Active Exploration';
  highlights: string[];
}

export interface CourseworkCategory {
  category: string;
  description: string;
  courses: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'MANOJ P.S.',
    wordmark: 'MANOJ P.S.',
    role: 'AI & Data Science Undergraduate | Aspiring AI Engineer & Data Scientist',
    academicDegree: 'B.Tech — Artificial Intelligence & Data Science',
    institution: 'NIAT, Sanjay Ghodawat University, Kolhapur',
    currentAcademicStatus: 'Entering 4th Semester (Jan 2027)',
    expectedGraduation: '2029',
    timeline: '2025 – 2029',
    bioHeadline: 'Undergraduate student in Artificial Intelligence & Data Science at NIAT, Sanjay Ghodawat University, Kolhapur, with hands-on focus in Machine Learning, Data Science, and Data Engineering.',
    bioSubtitle:
      'Building intelligent applications, automated ETL pipelines, and data-driven systems using Python and modern engineering practices.',
    description:
      'AI & Data Science undergraduate at NIAT, Sanjay Ghodawat University, Kolhapur. Focused on machine learning systems, data engineering pipelines, and building reliable full-stack applications.',
    email: 'manojmanoj60281@gmail.com',
    github: 'https://github.com/Manoj-git17',
    linkedin: 'https://linkedin.com/in/manoj-aids',
    location: 'Chitradurga, Karnataka · Studying in Kolhapur',
    availabilityLocations: 'Remote · Bengaluru · Pune · Hyderabad',
    targetRole: 'AI/ML, Data Science & Software Engineering Intern',
    interestedRoles: 'AI/ML Intern | Data Science Intern | Data Engineering Intern | Software Engineering Intern',
    workPreferences: 'Remote · Bengaluru · Pune · Hyderabad',
    internshipAvailability: 'Open to AI/ML, Data Science & Software Engineering internships from Jan 2027 for up to 6 months — remote, or on-site in Bengaluru, Pune, or Hyderabad.',
    isOpenToWork: true,
    codingProfiles: {
      leetcode: '',
      hackerrank: '',
    },
  },

  // 7 Clean Recruiter-Targeted Skill Categories
  skillCategories: [
    {
      title: 'Programming Languages',
      category: 'Programming Languages',
      description: 'Core languages for algorithms, data structures, and production applications.',
      items: [
        { name: 'Python' },
        { name: 'C++' },
        { name: 'SQL' },
        { name: 'JavaScript' },
        { name: 'TypeScript' },
      ],
    },
    {
      title: 'AI & Machine Learning',
      category: 'AI & Machine Learning',
      description: 'Applied machine learning models, cross-validation, and LLM prompt engineering.',
      items: [
        { name: 'Machine Learning' },
        { name: 'Scikit-Learn' },
        { name: 'Feature Engineering' },
        { name: 'Model Evaluation' },
        { name: 'Gemini API' },
      ],
    },
    {
      title: 'Data Science & Analytics',
      category: 'Data Science & Analytics',
      description: 'Statistical distribution analysis, data transformation, and visualization.',
      items: [
        { name: 'Exploratory Data Analysis' },
        { name: 'Pandas' },
        { name: 'NumPy' },
        { name: 'Data Cleaning' },
        { name: 'Statistical Analysis' },
      ],
    },
    {
      title: 'Data Engineering',
      category: 'Data Engineering',
      description: 'Data ingestion, schema modeling, transformation, and automated warehousing.',
      items: [
        { name: 'ETL Pipelines' },
        { name: 'Star Schema Modeling' },
        { name: 'Data Ingestion' },
        { name: 'Data Warehousing Concepts' },
      ],
    },
    {
      title: 'Backend Development',
      category: 'Backend Development',
      description: 'RESTful API design, asynchronous services, and server architecture.',
      items: [
        { name: 'FastAPI' },
        { name: 'Node.js' },
        { name: 'Express' },
        { name: 'REST APIs' },
      ],
    },
    {
      title: 'Databases',
      category: 'Databases',
      description: 'Relational data modeling, schema normalization, and ORM abstractions.',
      items: [
        { name: 'PostgreSQL' },
        { name: 'SQLite' },
        { name: 'SQLAlchemy' },
      ],
    },
    {
      title: 'Developer Tools',
      category: 'Developer Tools',
      description: 'Version control, developer environments, and deployment workflows.',
      items: [
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'VS Code' },
        { name: 'Linux CLI' },
      ],
    },
  ] as SkillCategory[],

  // Deployed Public Projects
  projects: [
    {
      id: 'datapulse',
      title: 'DataPulse — AI-Powered Business Analytics Platform',
      shortTitle: 'DataPulse',
      tagline: 'Full-stack analytics platform that automates sales ETL processing, warehouses data in a star schema, and delivers interactive analytics with an AI query assistant.',
      category: 'Data Engineering & AI',
      badge: 'FULL-STACK // DATA & AI',
      description:
        'Full-stack analytics platform that automates sales ETL processing, warehouses data in a star schema, and delivers interactive analytics with an AI query assistant.',
      problemSolved:
        'Replaces fragmented spreadsheets and manual calculations with an automated ETL pipeline, structured warehouse, and real-time analytical dashboards.',
      whatIBuilt:
        'Engineered an end-to-end data analytics system with automated Python ingestion, a 3NF star-schema PostgreSQL warehouse using SQLAlchemy, asynchronous FastAPI endpoints, and an interactive React 19 dashboard.',
      keyContribution:
        'Engineered an automated data cleaning and quarantine pipeline for invalid records, designed fact/dimension star schema tables, and built REST API query endpoints.',
      verifiedResults:
        '38/38 automated Pytests passed covering ETL transformations, database schema integrity, and API endpoint contracts.',
      architecture: [
        'Automated Python/Pandas ETL pipeline with quarantine logic for corrupted records',
        'Relational star-schema data warehouse modeled with SQLAlchemy and PostgreSQL',
        'Asynchronous FastAPI REST API service delivering structured KPI query responses',
        'Interactive React 19 client with analytical charts and AI query assistance',
      ],
      diagramSteps: ['Raw Sales CSV', 'FastAPI / Pandas ETL', 'Star Schema Warehouse', 'React 19 Dashboard'],
      metrics: ['38/38 Pytests Passed', 'Star Schema Warehouse', 'FastAPI Concurrency'],
      technologies: ['Python', 'FastAPI', 'React 19', 'PostgreSQL', 'SQLAlchemy', 'Pandas', 'TypeScript', 'Tailwind CSS'],
      githubUrl: 'https://github.com/Manoj-git17/DataPulse',
      liveDemoUrl: 'https://data-pulse-phi-six.vercel.app',
      videoPreviewPath: '/videos/datapulse-demo.mp4',
      status: 'Completed',
      highlights: [
        'Automated ETL with systematic quarantining of corrupted rows',
        'Star-schema warehouse optimizing analytical aggregation',
        'Interactive analytics dashboard with natural language query support',
      ],
    },
    {
      id: 'taskflow',
      title: 'TaskFlow — AI-Powered Task Management',
      shortTitle: 'TaskFlow',
      tagline: 'AI-driven task management application using Google Gemini to break down complex goals into actionable daily schedules with productivity tracking.',
      category: 'Applied AI & SaaS',
      badge: 'AI SAAS // GEMINI',
      description:
        'AI-driven task management application using Google Gemini to break down complex goals into actionable daily schedules with productivity tracking.',
      problemSolved:
        'Reduces manual scheduling overhead by converting broad goals into structured daily tasks with automated priority decomposition.',
      whatIBuilt:
        'Built a full-stack SaaS task application with a React.js client, an Express.js backend, SQLite database persistence, and Google Gemini 1.5 prompt automation.',
      keyContribution:
        'Constructed structured prompt workflows for deterministic task breakdown, implemented JWT authentication for user sessions, and built RESTful CRUD endpoints.',
      verifiedResults:
        'Deployed live on Render cloud platform with persistent SQLite database state and authenticated user workflows.',
      architecture: [
        'Modular React.js & Vite client with responsive task boards and JWT state storage',
        'Node.js & Express.js REST API with authenticated endpoints and input validation',
        'Google Gemini prompt pipeline for goal decomposition and priority matrices',
        'Relational SQLite database storing tasks, completion timestamps, and user profiles',
      ],
      diagramSteps: ['React Client', 'Express & JWT Auth', 'Google Gemini Engine', 'SQLite Store'],
      metrics: ['Deployed on Render', 'JWT Auth Sessions', 'Gemini Goal Decomposition'],
      technologies: ['React.js', 'Vite', 'Node.js', 'Express.js', 'SQLite', 'Google Gemini API', 'JWT'],
      githubUrl: 'https://github.com/Manoj-git17/ai-task-manager',
      liveDemoUrl: 'https://ai-task-manager-frontend-x3og.onrender.com',
      videoPreviewPath: '/projects/taskflow.png',
      status: 'Completed',
      highlights: [
        'Gemini-powered daily schedule generation and task prioritization',
        'Decomposes multi-hour goals into manageable sub-tasks',
        'Secure token authentication with persistent SQLite storage',
      ],
    },
  ] as Project[],

  achievements: [
    {
      title: '38/38 Automated Pytest Suite Passing',
      category: 'TEST AUTOMATION',
      metric: '38/38 PASSED',
      description:
        'Automated test suite verifying ETL validation, relational star schema queries, and FastAPI REST endpoints on the DataPulse repository.',
      date: '2026',
    },
    {
      title: 'Public Deployments on Render & Vercel',
      category: 'CLOUD DEPLOYMENT',
      metric: 'DEPLOYED LIVE',
      description:
        'Built full-stack applications with persistent database schemas and CORS configuration, deployed publicly on Vercel and Render.',
      date: '2026',
    },
  ],

  education: {
    degree: 'B.Tech — Artificial Intelligence & Data Science',
    institution: 'NIAT, Sanjay Ghodawat University, Kolhapur',
    status: 'Entering 4th Semester (Jan 2027)',
    currentStatus: 'Entering 4th Semester (Jan 2027)',
    expectedGraduation: '2029',
    timeline: '2025 – 2029',
    keyFocus: 'Data Structures, Algorithms, Mathematics, Database Systems, Machine Learning Foundations',
    overview:
      'Pursuing a rigorous undergraduate engineering curriculum combining computer science foundations, discrete mathematics, statistical modeling, and modern computational data architectures.',
    coursework: [
      {
        category: 'Foundational Computing',
        description: 'Core principles of software systems, low-level execution, and efficient algorithmic logic.',
        courses: ['Data Structures & Algorithms', 'Object-Oriented Programming in C++', 'Computer Architecture', 'Operating System Concepts'],
      },
      {
        category: 'Mathematics & Analytics',
        description: 'Mathematical intuition required for machine learning and probabilistic reasoning.',
        courses: ['Linear Algebra & Matrices', 'Calculus & Optimization', 'Probability & Statistics', 'Discrete Mathematics'],
      },
      {
        category: 'Data & Intelligence',
        description: 'Database design, computational pipelines, and modern intelligent model architectures.',
        courses: ['Database Management Systems', 'Foundations of Machine Learning', 'Data Analysis & Exploration', 'Algorithm Design'],
      },
    ] as CourseworkCategory[],
    approach: [
      'Focusing on mathematical rigor alongside practical programming implementation.',
      'Maintaining reproducible Git version control for all lab work and projects.',
      'Active peer collaboration and open-source exploratory development.',
    ],
  },
};

export const TOTAL_PROJECTS_COUNT = PORTFOLIO_DATA.projects.length;
export const FLAGSHIP_PROJECTS_COUNT = PORTFOLIO_DATA.projects.length;
