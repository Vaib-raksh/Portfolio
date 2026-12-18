export type ProjectCategory = 'Generative AI' | 'Computer Vision' | 'Data Science'

export type Project = {
  slug: string
  title: string
  category: ProjectCategory
  summary: string
  problem: string
  built: string
  features: string[]
  stack: string[]
  status: string
  liveDemo?: string
  github?: string
  imageTodo: string
  accent: 'gold' | 'violet' | 'teal'
}

export const footerConfig = {
  signatureText: 'VAIBHAVI HIREMATH',
  locationLabel: 'INDIA | IST (GMT +5:30)',
  locationCity: 'Bengaluru, India',
  statusText: 'Available for freelance and collaboration',
  instagramUrl: '',
  navigation: [
    { href: '/', label: 'HOME', moon: 'Titan' },
    { href: '/about', label: 'ABOUT', moon: 'Rhea' },
    { href: '/journey', label: 'JOURNEY', moon: 'Enceladus' },
    { href: '/projects', label: 'PROJECTS', moon: 'Dione' },
    { href: '/stack', label: 'STACK', moon: 'Iapetus' },
    { href: '/services', label: 'SERVICES', moon: 'Mimas' },
    { href: '/contact', label: 'CONTACT', moon: 'Phoebe' },
  ],
} as const

export const site = {
  name: 'Vaibhavi J Hiremath',
  imageAlt: 'Vaibhavi smiling in a leafy park',
  role: 'AI/ML engineer in the making',
  hero: {
    headline: ['BUILDING AI', 'THAT HELPS'],
    positioning: 'AI/ML engineer in the making: computer vision, generative AI and data science.',
    blurb: ' builds AI systems across computer vision, RAG and data science, focused on solving practical problems.',
    supportLine: { before: 'Focused on', accent: 'practical', after: 'problems, one experiment at a time.' },
    chips: [
      'Python',
      'RAG',
      'OpenCV',
      'LLMs',
      'Pandas',
      'Scikit-learn',
      'Hugging Face',
      'Gemini API',
      'Prompt Engineering',
      'Computer Vision',
      'Random Forest',
      'Embeddings',
    ],
    ghostWords: ['MACHINE LEARNING', 'COMPUTER VISION', 'GENERATIVE AI'],
  },
  express: {
    intro: [
      'I’m Vaibhavi, an AI/ML student in Bengaluru.',
      'I build practical projects across vision, RAG and data.',
    ],
    highlights: [
      'ML Intern at FlyRank.ai',
      'Winner of the “Unmake” hackathon',
      "Chancellor's Award · 2024",
    ],
  },
  tourStops: [
    { href: '/about', title: 'About', teaser: 'Meet the student behind the experiments.\nBased in Bengaluru, learning by building.' },
    { href: '/journey', title: 'Journey', teaser: 'Follow the milestones that shaped my path.\nEducation, experience and recognition.' },
    { href: '/projects', title: 'Projects', teaser: 'Explore thoughtful AI and vision prototypes.\nEach case study shares the work honestly.' },
    { href: '/stack', title: 'Stack', teaser: 'See the tools and methods in my orbit.\nGrouped by the work they help me do.' },
    { href: '/contact', title: 'Contact', teaser: 'Have a practical problem to explore?\nI’d be glad to hear about it.' },
  ],
  config: {
    whatsappUrlEnv: 'NEXT_PUBLIC_WHATSAPP_URL',
    buildTimeEnv: 'NEXT_PUBLIC_BUILD_TIME',
  },
  location: 'Bengaluru, Karnataka',
  summary:
    'Computer Science and Engineering student specializing in AI and Machine Learning, with project experience in Python, computer vision and generative AI. Worked on SEO data analysis, CTR model evaluation, RAG and LLM-based JSON schema generation.',
  email: 'vaib.raksh@gmail.com',
  links: {
    linkedin: 'https://linkedin.com/in/vaibhavi-jagadeesh-hiremath',
    github: 'https://github.com/Vaib-raksh',
  },
  education: {
    university: 'CMR University, Bengaluru',
    degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
    years: '2023–2027',
    graduation: 'Expected 2027',
    cgpa: '9.29/10',
  },
  milestones: [
    { date: '2021–2023', title: 'Pre-University', detail: 'New Horizon Pre-University College, Bengaluru · 89.5%' },
    { date: '2023', title: 'Started B.Tech', detail: 'Computer Science and Engineering (AI & ML), CMR University, Bengaluru' },
    { date: '2024', title: "Chancellor's Award", detail: 'Received the Chancellor’s Award and Chancellor’s List recognition.' },
    { date: '2025–2026', title: 'Learning programs', detail: 'Completed certifications and programs across deep learning, computer vision, and generative AI.' },
    { date: '2026', title: 'Photography Club President', detail: 'Elected President of the Photography Club at CMR University.' },
    { date: '2026 · confirm year', title: 'Prajnotsava', detail: 'Social Media Head for the CMR University tech event. TODO: confirm the exact year.' },
    { date: '2026 · confirm project', title: '“Unmake” hackathon', detail: 'Winner, hackathon organised by CMR University. TODO: confirm which project won.' },
    { date: '2026', title: 'Merit Scholarship', detail: 'Received the Merit Scholarship.' },
    { date: 'Jul–Sep 2026', title: 'Machine Learning Intern', detail: 'FlyRank.ai · SEO data analysis and CTR model evaluation.' },
    { date: 'Ongoing', title: 'Learning and teaching', detail: 'Generative AI program at NeoSkillz; also does tuition teaching.' },
    { date: '2027 · expected', title: 'Graduation', detail: 'Expected completion of B.Tech at CMR University.' },
  ],
  experience: {
    title: 'Machine Learning Intern · FlyRank.ai',
    dates: 'July–September 2026',
    details: [
      'Analyzed SEO and search-performance datasets with Python, Pandas and EDA to investigate relationships among impressions, search position, content attributes and click-through rate (CTR).',
      'Developed and evaluated a CTR regression pipeline with a baseline model and Random Forest, comparing results using MAE, RMSE and R2.',
      'Interpreted model and aggregate results to identify search-position patterns and inform data-driven content optimisation recommendations.',
    ],
    note: 'Internship case study. No proprietary data, numbers, or repository are included.',
  },
  awards: [
    { title: "Chancellor's Award", year: '2024', detail: 'Chancellor’s List recognition' },
    { title: 'Merit Scholarship', year: '2026' },
    { title: 'Winner, “Unmake” hackathon', year: '2026', detail: 'CMR University · TODO: confirm the winning project' },
  ],
  certifications: [
    { title: 'Deep Learning', issuer: 'IIT Ropar via NPTEL SWAYAM', detail: 'Elite' },
    { title: 'Introduction to Image Generation', issuer: 'Google Cloud', year: '2026' },
    { title: 'Building Computer Vision Applications with Python', issuer: 'LinkedIn Learning' },
    { title: 'An Introduction to Generative AI', issuer: 'Infosys Springboard' },
    { title: 'Python Mega Course', issuer: 'Udemy', year: '2026' },
    { title: 'SAWIT.AI Learnathon', issuer: 'GUVI', year: '2025' },
    { title: 'Google for Startups program', issuer: 'Scaler', year: '2025' },
    { title: 'Generative AI program', issuer: 'NeoSkillz', detail: 'Ongoing' },
  ],
  projects: [
    {
      slug: 'ritam',
      title: 'Ritam: Hackathon-Winning AI Medication Companion',
      category: 'Generative AI',
      summary: 'An AI medication-education assistant using official medication PDFs to answer questions with traceable sources.',
      problem: 'Medication information can be difficult to navigate. Answers need to stay grounded in the supplied official documents rather than guessing.',
      built: 'A retrieval-augmented generation (RAG) assistant that responds in patient- and caregiver-friendly language and cites its sources.',
      features: ['Source and page citations for traceability', 'Evidence-grounded refusal when documents cannot answer a question', 'Patient- and caregiver-friendly explanations'],
      stack: ['Retrieval-augmented generation (RAG)', 'Large language models (LLMs)', 'PDF knowledge sources'],
      status: 'Live demo available',
      liveDemo: 'https://ritam-nine.vercel.app/',
      imageTodo: 'TODO: add a Ritam cover image or product screenshot.',
      accent: 'gold',
    },
    {
      slug: 'aaharwise',
      title: 'AaharWise: AI-Powered Wellness Assistant',
      category: 'Data Science',
      summary: 'A wellness assistant that analyzes daily food logs to present projected metabolic trends and wellness insights.',
      problem: 'Daily food logs can be hard to interpret as patterns over time.',
      built: 'An assistant with a UI for visualizing statistical and biological timeline trends; deployed on Hugging Face Spaces.',
      features: ['Daily food-log analysis', 'Projected metabolic trends and wellness insights', 'Statistical and biological timeline visualizations'],
      stack: ['AI', 'Data analysis', 'Hugging Face Spaces'],
      status: 'Code available · TODO: add the Hugging Face Space URL.',
      github: 'https://github.com/Vaib-raksh/Trail-and-Error',
      imageTodo: 'TODO: add an AaharWise cover image or product screenshot.',
      accent: 'violet',
    },
    {
      slug: 'designsure',
      title: 'DesignSure: Computer Vision for Design Quality Assurance',
      category: 'Computer Vision',
      summary: 'An OpenCV-based pipeline that reviews design assets for alignment, spacing, color, and contrast issues.',
      problem: 'Visual quality checks can miss misalignment, irregular spacing, and color or contrast issues.',
      built: 'An image-processing pipeline using edge detection and contour analysis to review design assets.',
      features: ['Misalignment and irregular-spacing checks', 'Color and contrast issue review', 'Ongoing work on detection coverage and issue-severity ranking'],
      stack: ['OpenCV', 'Image processing', 'Edge detection', 'Contour analysis'],
      status: 'In development',
      github: 'https://github.com/Vaib-raksh/Designsure',
      imageTodo: 'TODO: add a DesignSure cover image or product screenshot.',
      accent: 'teal',
    },
  ] satisfies Project[],
  stack: [
    { category: 'Programming Languages', skills: ['Python', 'SQL', 'Java (basics)'] },
    { category: 'Data Analysis', skills: ['Pandas', 'NumPy', 'exploratory data analysis (EDA)', 'data cleaning', 'data preprocessing', 'data visualization'] },
    { category: 'Machine Learning', skills: ['Scikit-learn', 'regression', 'classification', 'Random Forest', 'model evaluation'] },
    { category: 'Computer Vision', skills: ['OpenCV', 'image processing', 'edge detection', 'contour analysis'] },
    { category: 'Generative AI and NLP', skills: ['Large language models (LLMs)', 'generative AI', 'prompt engineering', 'retrieval-augmented generation (RAG)', 'embeddings', 'semantic search'] },
    { category: 'AI Platforms and APIs', skills: ['Google Gemini API', 'Ollama', 'Hugging Face'] },
    { category: 'Developer Tools', skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Google Colab', 'Google AI Studio', 'Figma'] },
  ],
  services: [
    { title: 'ML & data science', detail: 'Explore datasets with Python, Pandas and EDA, then develop and evaluate regression or classification approaches using clear model comparisons.' },
    { title: 'LLM and Gen AI apps', detail: 'Build grounded AI application prototypes, including RAG workflows and LLM-based JSON schema generation.' },
    { title: 'Computer vision', detail: 'Prototype image-processing workflows with OpenCV, including edge detection, contour analysis, and design-quality checks.' },
    { title: 'Tutoring & teaching', detail: 'Offer tuition teaching and clear, supportive explanations for learners working through technical concepts.' },
  ],
  process: ['Share the question and context', 'Agree on a focused scope and deliverable', 'Build, review, and refine together'],
}

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Generative AI',
  'Computer Vision',
  'Data Science',
]
