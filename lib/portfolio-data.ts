export type LinkItem = { label: string; href: string }

export type Project = {
  id: string
  name: string
  tagline: string
  summary: string
  details: string[]
  role?: string
  stack: string[]
  codeUrl?: string
}

export type ExperienceItem = {
  id: string
  date: string
  dateTime: string
  role: string
  company: string
  summary: string
  certificateUrl: string
}

export type Certificate = {
  id: string
  issuer: string
  title: string
  /** External verification link, opened in a new tab. */
  url?: string
  /** Optional attached file (image or PDF in /public), shown in a popup instead of the link. */
  file?: { src: string; type: 'image' | 'pdf' }
}

export const site = {
  name: 'P. Balaji',
  role: 'AI/ML Developer',
  tagline: 'I build AI that answers, explains and helps people get things done.',
  backdropWord: 'DEVELOPER',
  description:
    'P. Balaji is an AI/ML Developer and final-year B.Tech student in Artificial Intelligence and Data Science, building Python AI applications with LLMs, RAG and prompt engineering.',
  url: 'https://balaji-portfolio.vercel.app',
  photo: {
    src: '/images/balaji-portrait.jpg',
    width: 840,
    height: 1000,
    alt: 'Portrait of P. Balaji wearing glasses, a navy blazer and a white shirt',
  },
}

export const nav: LinkItem[] = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export const heroActions: LinkItem[] = [
  { label: 'View projects', href: '#projects' },
  { label: 'Show certificates', href: '#certificates' },
  { label: 'View resume', href: '#resume' },
]

export const about = {
  heading: 'About',
  intro:
    'Final-year B.Tech student in Artificial Intelligence and Data Science, building practical Python AI applications with large language models, retrieval-augmented generation and prompt engineering.',
  education: {
    institution: 'Anand Institute of Higher Technology',
    degree: 'B.Tech, Artificial Intelligence and Data Science',
    status: 'Final year',
    cgpa: '7.34',
  },
  skillGroups: [
    { name: 'Languages', skills: ['Python', 'SQL'] },
    {
      name: 'AI & Generative AI',
      skills: ['Machine Learning', 'NLP', 'Generative AI', 'LLMs', 'RAG', 'Prompt Engineering'],
    },
    {
      name: 'Frameworks & Libraries',
      skills: ['LangChain', 'Flask', 'FastAPI', 'scikit-learn', 'TensorFlow', 'Pandas', 'NumPy'],
    },
    {
      name: 'Data & Tools',
      skills: ['MongoDB', 'Pinecone', 'OpenRouter API', 'Git', 'GitHub', 'Power BI'],
    },
  ],
}

export const projects: Project[] = [
  {
    id: 'nexus-ai',
    name: 'Nexus AI',
    tagline: 'AI technology assistant',
    summary: 'An AI technology assistant for programming help, multilingual chat and clear explanations.',
    details: [
      'Built an AI assistant using Python, large language models and the OpenRouter API.',
      'Implemented programming assistance, multilingual interactions and AI-generated explanations through prompt engineering.',
    ],
    stack: ['Python', 'LLMs', 'OpenRouter API', 'Prompt Engineering'],
    codeUrl: 'https://github.com/BerlinImmanuelSanthosh/Nexus',
  },
  {
    id: 'syndicate',
    name: 'Syndicate',
    tagline: 'Multi-agent career assistant',
    summary:
      'A multi-agent career assistant with Student, Teacher, Interview Coach and Assessment modules.',
    details: [
      'Designed a multi-agent platform with dedicated Student, Teacher, Interview Coach and Assessment modules.',
      'Developed an agentic Python backend integrating LLMs, web search, prompt engineering and tool-based reasoning for resume enhancement, interview coaching and automated assessment.',
    ],
    stack: ['Python', 'LLMs', 'Web Search', 'Tool-based Reasoning'],
    codeUrl: 'https://github.com/BerlinImmanuelSanthosh/Syndicate',
  },
  {
    id: 'tutorgenie',
    name: 'TutorGenie',
    tagline: 'AI education platform',
    summary: 'An AI-powered smart education platform. I built backend features and LLM integration as an intern.',
    role: 'AI/LLM Developer Intern at Iconic Hub',
    details: [
      'Developed backend features for TutorGenie, an AI-powered smart education platform.',
      'Integrated LLM-powered capabilities with backend APIs and application workflows to support AI-driven educational features.',
    ],
    stack: ['Python', 'LLMs', 'Backend APIs'],
  },
]

export const experience: ExperienceItem[] = [
  {
    id: 'iconic-hub',
    date: 'Apr 2026',
    dateTime: '2026-04',
    role: 'AI/LLM Developer Intern',
    company: 'Iconic Hub',
    summary:
      'Developed backend features for TutorGenie and integrated LLM-powered capabilities with backend APIs and application workflows.',
    certificateUrl: 'https://bit.ly/3YeHGKe',
  },
  {
    id: 'codealpha',
    date: 'Feb 2026',
    dateTime: '2026-02',
    role: 'AI Intern',
    company: 'CodeAlpha',
    summary: 'Built Python AI applications and chatbots that interpret user queries and deliver relevant responses.',
    certificateUrl: 'https://bit.ly/4oDlumi',
  },
  {
    id: 'tcs',
    date: 'Dec 2025',
    dateTime: '2025-12',
    role: 'Virtual Intern',
    company: 'Tata Consultancy Services',
    summary: 'Data analysis, predictive modelling and business reports that turned findings into clear insights.',
    certificateUrl: 'https://bit.ly/4APskKF',
  },
]

export const certificates: Certificate[] = [
  { id: 'aws', issuer: 'AWS', title: 'Foundations of Prompt Engineering', url: 'https://bit.ly/3Q6yyUA' },
  { id: 'mongodb', issuer: 'MongoDB', title: 'Database Management System', url: 'https://bit.ly/4eiYnKc' },
  { id: 'saiket', issuer: 'SaiKet Systems', title: 'Machine Learning Internship', url: 'https://bit.ly/4aWzYb7' },
  {
    id: 'digitalytic',
    issuer: 'Digitalytic Technologies',
    title: 'Real-Time ML & AI Internship',
    url: 'https://bit.ly/4vdkho8',
  },
]

export const resume = {
  src: '/resume/Balaji_Resume_AIML.pdf',
  fileName: 'Balaji_Resume_AIML.pdf',
}

export const contact = {
  heading: "Let's build something useful.",
  email: 'balaji06072006@gmail.com',
  linkedin: 'https://www.linkedin.com/in/balaji-p-6155b734a',
  github: 'https://github.com/balaji676-glitch',
}
