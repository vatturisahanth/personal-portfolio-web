import { Education, SkillCategory, Internship, Project, Certification, Achievement } from "./types";

export const PERSONAL_INFO = {
  name: "Vatturi Sahanth",
  title: "Artificial Intelligence Student",
  subTitle: "B.Tech CSE (Artificial Intelligence) Candidate",
  email: "24a31a43d1@pragati.ac.in",
  altEmail: "24a31a43d1@gmail.com",
  phone: "+91 8522869455",
  location: "Kajuluru, Kakinada District, Andhra Pradesh, PIN - 533468",
  dob: "09 December 2006",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  leetcode: "https://leetcode.com/",
  codechef: "https://www.codechef.com/",
  hackerrank: "https://www.hackerrank.com/",
  summary: 
    "Motivated AI student at Pragati Engineering College with a strong interest in Artificial Intelligence, Machine Learning, Generative AI, and Data Science. Seeking opportunities to enhance technical skills, gain real-world experience, and contribute to innovative projects, while building a successful career as an AI professional."
};

export const EDUCATION_DATA: Education[] = [
  {
    degree: "B.Tech CSE (Artificial Intelligence)",
    institution: "Pragati Engineering College",
    cgpa: "8.7 CGPA (2nd Year)",
    duration: "07/2024 – 05/2028",
    location: "Surampalem, Kakinada district",
    details: [
      "Rigorous coursework in Data Structures, Algorithms, Python Programming, Database Management Systems, and Artificial Intelligence.",
      "Maintaining an active leadership role as a Class Leader, coordinating academic initiatives and workshops.",
      "Consistently in the top tier of students with an 8.7 CGPA average in the first two years."
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: ["C", "Python", "SQL", "Java", "Data Structures & Algorithms (DSA)"],
    icon: "Code2"
  },
  {
    category: "Core Technical Skills",
    skills: ["Machine Learning", "Artificial Intelligence", "Natural Language Processing (NLP)", "Prompt Engineering"],
    icon: "Brain"
  },
  {
    category: "Tools & Technologies",
    skills: ["Git & GitHub", "Claude", "Gemini", "SQLite / MySQL"],
    icon: "Wrench"
  },
  {
    category: "Web Development",
    skills: ["HTML5", "CSS3 / Tailwind CSS", "JavaScript (ES6+)", "React.js", "Node.js"],
    icon: "Globe"
  }
];

export const INTERNSHIP_DATA: Internship[] = [
  {
    title: "Machine Learning & Data Science Virtual Internship",
    duration: "04/2026 – 06/2026",
    highlights: [
      "Built exploratory data analysis notebooks and predictive model pipelines using Python, NumPy, Pandas, and Scikit-Learn.",
      "Implemented standard ML algorithms including Linear Regression, Decision Trees, and K-Means Clustering on real-world datasets.",
      "Evaluated model performances with hyperparameter tuning to improve predictive accuracy."
    ],
    skillsGained: ["Machine Learning", "Data Science", "Python", "Pandas", "Scikit-Learn"]
  },
  {
    title: "Gen AI Virtual Internship",
    duration: "01/2026 – 03/2026",
    highlights: [
      "Explored prompt engineering best practices and integration of Large Language Models (LLMs) like Gemini and Claude into application workflows.",
      "Created context-aware chat interfaces and structured data extractors leveraging model features.",
      "Used AI safety guardrails and token optimization workflows to build robust applications."
    ],
    skillsGained: ["Generative AI", "Prompt Engineering", "Gemini API", "Claude", "LLM Integration"]
  },
  {
    title: "Ethical Hacking Virtual Internship",
    duration: "10/2025 – 12/2025",
    highlights: [
      "Analyzed core vulnerability scanning methodologies, port assessments, and web application security testing models.",
      "Studied theoretical principles of network penetration testing, credential safety, and database security safeguards.",
      "Hands-on practice in capturing packet flows and identifying OWASP Top 10 vulnerabilities in sandbox environments."
    ],
    skillsGained: ["Ethical Hacking", "Network Security", "Vulnerability Assessment", "OWASP Top 10"]
  },
  {
    title: "Android Developer Virtual Internship",
    duration: "07/2025 – 09/2025",
    highlights: [
      "Designed clean material interfaces and responsive page navigation architectures for standard Android apps.",
      "Implemented state preservation, local storage caching, and asynchronous background tasks.",
      "Tested applications in multiple virtual layouts to maintain UI integrity across diverse device densities."
    ],
    skillsGained: ["Android Development", "UI/UX Layouts", "Local Persistence", "Mobile Workflows"]
  }
];

export const PROJECT_DATA: Project[] = [
  {
    id: "smart-route",
    title: "Smart Route Optimizer",
    description: "An intelligent graph-based pathfinder that optimizes multiple-destination distribution routes based on distance, traffic metrics, and prioritized stops.",
    longDescription: "The Smart Route Optimizer resolves heavy delivery vehicle routing problems. It computes prime paths across multiple nodes with weighted vertices representing real-time traffic levels, prioritizing high-importance delivery nodes to ensure on-time delivery metrics. It utilizes Dijkstra's and A* travel algorithms combined with an interactive graph renderer.",
    tech: ["Python", "Algorithms", "NetworkX", "Matplotlib / React"],
    features: ["Dynamic priority node targeting", "Real-time traffic weighting multipliers", "Interactive graph configuration canvas"],
    role: "Lead Algorithm Developer",
    type: "AI & Optimization"
  },
  {
    id: "ai-budget",
    title: "AI Budget Assistant",
    description: "A financial personal advisor utilizing Gemini LLMs to parse statements, categorize expenses, and map out strategic financial budget targets.",
    longDescription: "This conversational finance manager ingests raw daily transaction records, classifies them into food, utilities, leisure, and savings streams, and produces highly customized budget recommendations. Utilizing prompt engineering, it suggests targeted, personalized strategies for monthly savings goals based on the user's spending habits.",
    tech: ["React", "Node.js", "Gemini API", "Tailwind CSS"],
    features: ["Automated expense classification modeling", "Interactive chat interface for budget queries", "Visually rich dashboard metrics and savings projection graphs"],
    role: "Full Stack Engineer & Prompt Designer",
    type: "AI & Optimization"
  },
  {
    id: "personal-portfolio",
    title: "Personal Portfolio Website",
    description: "An immersive, beautifully optimized interactive digital resume engineered with React, Framer Motion, and Tailwind CSS to display engineering projects.",
    longDescription: "The focal point of my professional outline. Engineered with a responsive mobile-first aesthetic, fluid spring transition physics, filterable skill hubs, dynamic timeline cards, and a contact node. This portfolio showcases all certified works, college rankings, and academic history.",
    tech: ["React.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    features: ["Fully responsive fluid desktop/mobile design", "Staggered scroll animations and route/component transitions", "Dynamic resume filter system for fast content parsing"],
    role: "Frontend Designer & Creator",
    type: "Web Apps"
  },
  {
    id: "task-mgmt",
    title: "Task Management Application",
    description: "A kanban-style collaboration app focusing on item dependencies, due-date analytics, and user task priority matrices.",
    longDescription: "A powerful workflow productivity organizer. Developed to allow users to build customizable boards, map task dependencies to prevent bottlenecking, assign progress statuses, and review analytical breakdowns of upcoming due files and workload balance metrics.",
    tech: ["HTML/CSS/JS", "React", "Local Storage", "Lucide Icons"],
    features: ["Custom priority sorting workflows", "Detailed analytics gauges for active tasks", "Persistent client-side model caching for zero-connection support"],
    role: "Core Developer",
    type: "Web Apps"
  },
  {
    id: "e-commerce",
    title: "E-Commerce Web Application",
    description: "A full-featured virtual store dashboard featuring instant state cart modifications, and robust filter widgets.",
    longDescription: "A highly interactive e-commerce application equipped with instant cart reactivity, product sorting layers, review systems, and beautiful product display models. Crafted to simulate professional store pipelines with quick search functions.",
    tech: ["React", "CSS Modules", "Context API", "Node.js"],
    features: ["Instant local cart state management", "Filtered queries based on size, cost, and stars", "Fully configured mock checkout gateway"],
    role: "Frontend Developer",
    type: "Web Apps"
  },
  {
    id: "blog-comments",
    title: "Blog Platform with Comments",
    description: "A clean markdown-supported publishing feed equipped with nested comments, like metrics, and reading time calculators.",
    longDescription: "A content-driven platform enabling developers to write blog posts in rich Markdown format. Includes nested comment nodes allowing users to engage, upvote counters, and automated reading-duration estimations.",
    tech: ["HTML/CSS/JS", "React", "Node.js", "Markdown-Parser"],
    features: ["Nested commentary layout system", "Automated rich-text parsing from raw text inputs", "Like and engagement counter analytics"],
    role: "Full Stack Developer",
    type: "Web Apps"
  }
];

export const CERTIFICATIONS: Certification[] = [
  // Internship Certifications
  { name: "Machine Learning & Data Science", type: "internship" },
  { name: "Gen Ai", type: "internship" },
  { name: "Android Developer", type: "internship" },
  { name: "Ethical Hacking", type: "internship" },
  
  // Participate Certifications
  { name: "Hackathon Viksit Bharat 2047", type: "participation" },
  { name: "Wadhwani Foundation Entrepreneurship Program", type: "participation" },
  { name: "MyBharat Youth Leadership Initiative", type: "participation" },
  { name: "Aicte & Futureskills Prime Certifications", type: "participation" },
  { name: "Generative Art & Animation Showcase", type: "participation" },
  { name: "IBM SkillBuild Technical Courses", type: "participation" },
  { name: "Coursera Specialized Learning Paths", type: "participation" },
  { name: "Microsoft Technical Training Certifications", type: "participation" }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "streak",
    title: "Active Coding Streaks & Badges",
    description: "Maintained active coding streaks and earned badges/stars on platforms like HackerRank, CodeChef, and LeetCode, tackling complex algorithm problems weekly.",
    category: "Coding",
    iconName: "Flame"
  },
  {
    id: "leadership",
    title: "Class Leader & Mentor",
    description: "Selected as Class Leader, taking responsibility for coordinating peer study circles, managing academic updates, and act as a bridge with faculty advisors.",
    category: "Leadership",
    iconName: "ShieldAlert" // We'll map this to a nice shield/users icon in visual UI
  },
  {
    id: "activities",
    title: "Academic & Tech Events",
    description: "Actively participated in college events, technical workshops, collaborative academic assemblies, demonstrating notable teamwork and leadership skills.",
    category: "College",
    iconName: "Award"
  }
];
