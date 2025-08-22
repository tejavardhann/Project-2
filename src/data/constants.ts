import { Skill, Project, Experience, Achievement, ChatMessage } from '../types';

export const SKILLS: Skill[] = [
  { name: 'Python', percentage: 80 },
  { name: 'Bash/Shell', percentage: 75 },
  { name: 'AWS', percentage: 85 },
  { name: 'Kubernetes', percentage: 78 },
  { name: 'Terraform', percentage: 82 },
  { name: 'Azure', percentage: 70 },
  { name: 'SQL', percentage: 70 },
  { name: 'Web Development', percentage: 72 },
];

export const TECH_BADGES = [
  'AWS', 'Azure', 'Terraform', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'Datadog', 'ELK'
];

export const ACHIEVEMENTS: Achievement[] = [
  { metric: '45%', description: 'deployment time reduction', icon: 'Rocket' },
  { metric: '40%', description: 'MTTR improvement', icon: 'Clock' },
  { metric: '25%', description: 'cloud cost savings', icon: 'DollarSign' },
  { metric: '15+', description: 'projects standardized', icon: 'CheckCircle' },
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'Rackspace Technology',
    position: 'DevOps Engineer',
    location: 'Remote, USA',
    duration: 'Jul 2024 – Present',
    responsibilities: [
      'Architected and deployed cloud-native applications on AWS and Azure',
      'Implemented Infrastructure as Code using Terraform and CloudFormation',
      'Built CI/CD pipelines with Jenkins and GitHub Actions',
      'Managed Kubernetes clusters on EKS and AKS',
      'Set up monitoring and observability with Datadog and ELK stack'
    ],
    technologies: ['AWS', 'Azure', 'Terraform', 'Kubernetes', 'Jenkins', 'Datadog']
  },
  {
    company: 'Accenture',
    position: 'Cloud & DevOps Engineer',
    location: 'India',
    duration: 'Jun 2020 – Dec 2022',
    responsibilities: [
      'Automated deployment processes reducing deployment time by 45%',
      'Implemented monitoring solutions improving MTTR by 40%',
      'Optimized cloud infrastructure reducing costs by 25%',
      'Standardized 15+ projects using Terraform and Ansible',
      'Led security compliance initiatives achieving 99% compliance'
    ],
    technologies: ['AWS', 'Terraform', 'Ansible', 'Docker', 'GitLab CI', 'ELK']
  }
];

export const PROJECTS: Project[] = [
  {
    title: 'CI/CD Automation & Kubernetes Platform',
    description: 'Unified pipelines with Docker+Terraform to EKS/AKS; observability + DevSecOps; 99% compliance.',
    technologies: ['Kubernetes', 'Docker', 'Terraform', 'Jenkins', 'AWS EKS', 'Azure AKS'],
  },
  {
    title: 'Serverless Web App',
    description: 'AWS Lambda, API Gateway, DynamoDB, S3; low-latency CRUD; optimized UX.',
    technologies: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'S3', 'CloudFormation'],
  },
  {
    title: 'Data Analytics Platform',
    description: 'Spark + Elasticsearch on AWS; Terraform infra; Grafana dashboards; 40% processing time reduction.',
    technologies: ['Apache Spark', 'Elasticsearch', 'AWS', 'Terraform', 'Grafana'],
  },
  {
    title: 'Ride-Booking Database (MySQL)',
    description: 'Normalized schema + ERD; indexes; analytics queries.',
    technologies: ['MySQL', 'Database Design', 'SQL', 'Analytics'],
    githubUrl: 'https://github.com/tejavardhann/DBMS-'
  },
  {
    title: 'End-to-End Azure Data Engineering',
    description: 'ADF ingest, Databricks transform, Power BI visualization.',
    technologies: ['Azure Data Factory', 'Databricks', 'Power BI', 'Azure'],
    githubUrl: 'https://github.com/tejavardhann/End-to-End-Azure-Data-Engineering'
  },
  {
    title: 'Self Portfolio',
    description: 'Next.js + Tailwind + Framer Motion; Vercel deploy.',
    technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    githubUrl: 'https://github.com/tejavardhann/tejavardhan-portfolio'
  }
];

export const CHAT_QA: ChatMessage[] = [
  {
    question: 'Where did you study?',
    answer: 'M.S. in Computer Science at the University of Memphis.'
  },
  {
    question: "What's your experience?",
    answer: '3+ years in DevOps at Rackspace Technology and Accenture.'
  },
  {
    question: 'What skills do you have?',
    answer: 'AWS, Azure, Kubernetes, Terraform, Jenkins, GitHub Actions, Datadog, ELK, and more.'
  },
  {
    question: 'How can I contact you?',
    answer: 'Email: reddytejavardhan@gmail.com, Phone: +1 (901) 645-2738.'
  }
];

export const PERSONAL_INFO = {
  name: 'Tejavardhan Reddy Chilkur',
  title: 'DevOps Engineer',
  phone: '+1 (901) 645-2738',
  email: 'reddytejavardhan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tejareddyyy/',
  github: 'https://github.com/tejavardhann',
  resume: '/Tejavardhan_Reddy_Chilkur_Resume.pdf',
  location: 'USA',
  bio: 'DevOps Engineer with 3+ years improving uptime, reliability, and delivery velocity across AWS/Azure. Passionate about scalable infra, secure-by-default pipelines, and measurable impact.'
};