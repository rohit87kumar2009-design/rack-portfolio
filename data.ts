export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  status: 'in-progress' | 'complete';
  category: 'AI' | 'Cybersecurity' | 'Tools' | 'Web';
}

export const PROJECTS: Project[] = [
  {
    id: 'darmasetu-ai',
    title: 'Darmasetu AI',
    description:
      'An experimental AI assistant concept exploring conversational agents with a personality layer. Currently in early design and prototyping.',
    tech: ['Python', 'AI'],
    status: 'in-progress',
    category: 'AI',
  },
  {
    id: 'phishing-awareness',
    title: 'Instagram Phishing Awareness Demo',
    description:
      'An educational demo that shows how phishing pages trick users, and how to spot the warning signs. Built to teach friends how to stay safe online — used only for learning, never for real attacks.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    status: 'complete',
    category: 'Cybersecurity',
  },
  {
    id: 'ai-chatbot-concept',
    title: 'AI Chatbot Concept',
    description:
      'A futuristic chat interface concept with typing indicators and message history — the same design that powers the assistant on this site.',
    tech: ['React', 'JavaScript'],
    status: 'complete',
    category: 'AI',
  },
  {
    id: 'weather-dashboard',
    title: 'Weather Dashboard',
    description:
      'A clean dashboard that shows current conditions and forecasts with animated weather visuals.',
    tech: ['React', 'CSS'],
    status: 'complete',
    category: 'Web',
  },
  {
    id: 'python-toolkit',
    title: 'Python Utility Toolkit',
    description:
      'A collection of small command-line tools for everyday tasks: file renaming, text processing, and quick automations.',
    tech: ['Python'],
    status: 'complete',
    category: 'Tools',
  },
  {
    id: 'rack-portfolio',
    title: 'RACK Portfolio',
    description:
      'This website itself — a cyberpunk-styled portfolio with a terminal, an assistant, and a lot of neon.',
    tech: ['React', 'Vite', 'CSS', 'TypeScript'],
    status: 'complete',
    category: 'Web',
  },
];

export interface Skill {
  name: string;
  level: number; // 0-100
  color: string;
  note: string;
}

export const SKILLS: Skill[] = [
  { name: 'HTML', level: 80, color: '#ff6b3d', note: 'Semantic, accessible markup' },
  { name: 'CSS', level: 75, color: '#00d4ff', note: 'Animations, glassmorphism, responsive layouts' },
  { name: 'JavaScript', level: 65, color: '#f5d90a', note: 'DOM, async, fetch, small tools' },
  { name: 'Python', level: 60, color: '#39ff8e', note: 'Automation scripts and utilities' },
  { name: 'C++', level: 45, color: '#b537f2', note: 'Learning fundamentals and memory concepts' },
  { name: 'Java', level: 40, color: '#ff9e64', note: 'School coursework and OOP practice' },
  { name: 'React', level: 55, color: '#61dafb', note: 'Components, hooks, this very site' },
];

export const SOCIALS = {
  discord: 'https://discord.gg/dr2SZ8Y22',
  youtube: 'https://www.youtube.com/channel/UC8pDbHBxQTz95vtED3VBhxw',
  instagram: 'https://www.instagram.com/hitro.fx_23?knvt=bWQwaHBndjhiYmY=',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'assistant', label: 'AI Chat' },
  { id: 'contact', label: 'Contact' },
] as const;
