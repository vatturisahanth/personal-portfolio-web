export interface Education {
  degree: string;
  institution: string;
  cgpa: string;
  duration: string;
  location: string;
  details: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
  icon: string;
}

export interface Internship {
  title: string;
  duration: string;
  link?: string;
  highlights: string[];
  skillsGained: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  features: string[];
  role: string;
  link?: string;
  type: string; // e.g. "AI & Optimization", "Web Apps", "Utilities"
}

export interface Certification {
  name: string;
  type: "internship" | "participation";
  issuer?: string;
  link?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: "Coding" | "Leadership" | "College";
  iconName: string;
}
