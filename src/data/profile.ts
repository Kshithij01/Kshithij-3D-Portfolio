// ─────────────────────────────────────────────────────────────
// All personal content lives here so the site is easy to update
// without touching component code. Nothing here is fabricated —
// edit freely as your details change.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Kshithij Rai K',
  initials: 'KR',
  location: 'Puttur, Karnataka, India',
  email: 'kshithijraik@gmail.com',
  phone: '8867265752',
  github: 'https://github.com/Kshithij01',
  linkedin: 'https://www.linkedin.com/in/kshithij-rai-k-3186a3260',
  siteUrl: 'https://kshithij01.github.io/Personal-Website/',
  resumePath: './resume/Kshithij_Rai_K_Resume.pdf', // see /public/resume/README.md
  title: 'AI Automation & Analytics Engineer',
  tagline: 'Generative AI · Agentic AI · Cloud · Software Engineering',
  blurb:
    'Building intelligent software systems with Generative AI, Agentic AI, automation, cloud technologies, and modern software engineering.',
  education: {
    degree: 'B.E. Computer Science and Engineering',
    university: 'Visvesvaraya Technological University',
    college: 'Canara Engineering College',
    cgpa: '9.12',
    years: '2022 – 2026',
    location: 'Mangalore, Karnataka'
  }
}

export const stats = [
  { value: 9.12, suffix: '', label: 'CGPA', decimals: 2 },
  { value: 2, suffix: '', label: 'AI & Software Internships / Trainings', decimals: 0 },
  { value: 3, suffix: '', label: 'Shipped AI Projects', decimals: 0 },
  { value: 160, suffix: '+', label: 'Days of Problem Solving', decimals: 0 }
]

export const whatIDo = [
  {
    index: '01',
    title: 'Generative AI',
    description: 'LLMs, RAG, embeddings, semantic search, vector databases, prompt engineering.'
  },
  {
    index: '02',
    title: 'Agentic AI',
    description: 'AI agents, reasoning workflows, MCP, tool calling, LangChain.'
  },
  {
    index: '03',
    title: 'AI Automation',
    description: 'Enterprise automation, AI assistants, workflow automation, AIOps.'
  },
  {
    index: '04',
    title: 'Cloud & DevOps',
    description: 'AWS, Azure, GCP, Docker, Terraform, CI/CD.'
  },
  {
    index: '05',
    title: 'Software Engineering',
    description: 'Python, Golang, Flask, REST APIs, microservices and data-driven applications.'
  }
]

export type TechCategory = 'Languages' | 'Generative & Agentic AI' | 'Cloud & DevOps' | 'Data & APIs'

export const techStack: { name: string; category: TechCategory }[] = [
  { name: 'Python', category: 'Languages' },
  { name: 'Golang', category: 'Languages' },
  { name: 'Java', category: 'Languages' },
  { name: 'C', category: 'Languages' },
  { name: 'SQL', category: 'Languages' },
  { name: 'Generative AI', category: 'Generative & Agentic AI' },
  { name: 'LLMs', category: 'Generative & Agentic AI' },
  { name: 'RAG', category: 'Generative & Agentic AI' },
  { name: 'LangChain', category: 'Generative & Agentic AI' },
  { name: 'MCP', category: 'Generative & Agentic AI' },
  { name: 'Azure AI Foundry', category: 'Generative & Agentic AI' },
  { name: 'Azure OpenAI', category: 'Generative & Agentic AI' },
  { name: 'AWS', category: 'Cloud & DevOps' },
  { name: 'GCP', category: 'Cloud & DevOps' },
  { name: 'Docker', category: 'Cloud & DevOps' },
  { name: 'Terraform', category: 'Cloud & DevOps' },
  { name: 'Jenkins', category: 'Cloud & DevOps' },
  { name: 'GitHub', category: 'Cloud & DevOps' },
  { name: 'Flask', category: 'Data & APIs' },
  { name: 'REST APIs', category: 'Data & APIs' },
  { name: 'FAISS', category: 'Data & APIs' },
  { name: 'Vector Databases', category: 'Data & APIs' }
]

export const experience = [
  {
    company: 'Cognizant',
    role: 'AI Automation & Analytics — Enterprise Technology Training',
    period: undefined,
    focus: [
      'Generative AI', 'Agentic AI', 'Cloud Computing', 'AI Automation', 'Analytics',
      'IT Service Management', 'Python', 'Linux', 'AWS', 'Azure', 'Docker', 'Terraform',
      'Infrastructure as Code', 'Azure AI Foundry', 'Azure OpenAI', 'GCP Vertex AI',
      'RAG', 'MCP', 'LangChain'
    ],
    highlight:
      'Developed an Enterprise AI Assistant using retrieval/reasoning agents, RAG, MCP, semantic search and external tools for enterprise knowledge queries.'
  },
  {
    company: 'iTelematics Software Pvt. Ltd.',
    role: 'AI & Software Intern — EV Battery Safety Systems',
    period: 'Mar 2025 – Present',
    focus: [
      'AI-powered EV battery safety', 'SOC', 'SOH', 'Voltage', 'Temperature',
      'Battery risk monitoring', 'Flask REST APIs', 'MQTT', 'BMS', 'CAN Bus', 'PyBaMM',
      'Python', 'AWS', 'GCP'
    ],
    highlight: undefined
  }
]

export const projects = [
  {
    title: 'Enterprise AI Assistant',
    tags: ['Generative AI', 'Agentic AI', 'RAG', 'MCP'],
    description:
      'Built an enterprise AI assistant using Python, Streamlit, Azure AI Foundry, Azure OpenAI, GPT-5.1 and LangChain. Implemented RAG using text-embedding-3-small, FAISS, embeddings, semantic search, contextual retrieval, and retrieval/reasoning agents with external tools.',
    visual: 'neural' as const,
    github: undefined,
    demo: undefined
  },
  {
    title: 'AI-Powered EV Battery Safety System',
    tags: ['AI', 'IoT', 'Cloud'],
    description:
      'Real-time battery monitoring and safety analysis using Flask, MQTT, PyBaMM, Python, AWS and GCP. Monitors SOC, SOH, temperature, voltage and battery safety indicators.',
    visual: 'battery' as const,
    github: undefined,
    demo: undefined
  },
  {
    title: 'Secure E-Voting System',
    tags: ['Web', 'Cybersecurity'],
    description:
      'Multi-factor authentication, OTP verification, encryption, secure vote storage and data integrity for a trustworthy digital voting flow.',
    visual: 'voting' as const,
    github: undefined,
    demo: undefined
  }
]

export const journey = [
  { year: '2022', label: 'B.E. Computer Science begins' },
  { year: '2025', label: 'iTelematics AI & Software Internship' },
  { year: '2025', label: 'Enterprise AI / Cloud / Automation training' },
  { year: '2026', label: 'Enterprise AI Assistant project' },
  { year: '2026', label: 'B.E. Computer Science completion' }
]

export const certifications = [
  {
    org: 'Salesforce Trailhead',
    title: 'Agentic AI / Agentforce / Service Agents',
    credential: 'Explorer Badge',
    year: '2025'
  },
  {
    org: 'IBM',
    title: 'Data Analytics — Business Intelligence and Cloud Data Fundamentals',
    credential: undefined,
    year: '2025'
  },
  {
    org: 'NPTEL',
    title: 'Introduction to EVs — BMS, Batteries, Powertrains, Charging Systems',
    credential: undefined,
    year: '2025'
  }
]

export const achievements = [
  'GeeksforGeeks 160 Days of Problem Solving — Top 10 Institutional Rank',
  '5th place — State-level Chess Competition',
  'Runner-up — State-level Speech Competition'
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' }
]
