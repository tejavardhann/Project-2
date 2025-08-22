export interface Skill {
  name: string;
  percentage: number;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Experience {
  company: string;
  position: string;
  location: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Achievement {
  metric: string;
  description: string;
  icon: string;
}

export interface ChatMessage {
  question: string;
  answer: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}