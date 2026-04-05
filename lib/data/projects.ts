export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  image: string;
  github?: string;
  demo?: string;
  playStore?: string;
  appStore?: string;
  featured: boolean;
  period: string;
  highlights: string[];
  techStack: {
    category: string;
    items: string[];
  }[];
}

export const projects: Project[] = [
  {
    id: 'tripesa-agent',
    title: 'Tripesa Agent App',
    shortDescription:
      'Cross-platform mobile app for travel agents to manage bookings, payments, and customer interactions.',
    fullDescription:
      'Tripesa Agent App is a comprehensive cross-platform mobile application built with Flutter for travel agents operating within the Tripesa ecosystem. The app enables agents to manage tour packages, handle bookings, process payments, and communicate with customers. Features offline-first architecture, real-time notifications, and seamless integration with the web-based tour operator marketplace.',
    tags: ['Flutter', 'Dart', 'Mobile', 'Firebase', 'REST API', 'Cross-Platform'],
    image: '/projects/tripesa.jpg',
    playStore: 'https://play.google.com/store/apps/details?id=com.tripesa.agent.app',
    appStore: 'https://apps.apple.com/ug/app/tripesa-agent-app/id6752782104',
    featured: true,
    period: 'October 2024 – Present',
    highlights: [
      'Built cross-platform mobile app using Flutter for iOS and Android',
      'Published on both Google Play Store and Apple App Store',
      'Implemented offline-first architecture for unreliable network conditions',
      'Integrated real-time push notifications for booking updates',
      'Built secure payment processing and transaction management',
      'Developed companion web marketplace for tour operators',
    ],
    techStack: [
      { category: 'Mobile', items: ['Flutter', 'Dart', 'Provider', 'GetX'] },
      { category: 'Backend', items: ['Python Django', 'REST API', 'PostgreSQL'] },
      { category: 'Infrastructure', items: ['Firebase', 'AWS', 'Push Notifications'] },
      { category: 'Web Platform', items: ['Next.js', 'TypeScript', 'TailwindCSS'] },
    ],
  },
  {
    id: 'mindbridge',
    title: 'MindBridge',
    shortDescription:
      'Full-stack multimodal mental health platform combining mobile, web, chatbot, and VR therapy.',
    fullDescription:
      'MindBridge is a comprehensive mental health platform that leverages multiple modalities to provide accessible mental health support. The system combines a mobile application, web platform, AI-powered chatbot, and VR therapy sessions to create a holistic approach to mental wellness. Selected as the Best Innovation Project at Makerere University and received external grants and funding.',
    tags: ['React Native', 'Next.js', 'Unity', 'AI Chatbot', 'VR', 'Node.js'],
    image: '/projects/mindbridge.png',
    github: 'https://github.com/glorry/mindbridge',
    featured: true,
    period: 'August 2023 – June 2024',
    highlights: [
      'Built patient-therapist matching and scheduling workflows',
      'Developed AI chatbot for 24/7 mental health support',
      'Created Unity-based VR therapy experiences for Meta headsets',
      'Implemented secure video consultation system',
      'Selected as Best Innovation Project at Makerere University',
      'Received external grants and funding for continued development',
    ],
    techStack: [
      { category: 'Frontend', items: ['React Native', 'Next.js', 'TypeScript'] },
      { category: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL'] },
      { category: 'AI/ML', items: ['OpenAI API', 'LangChain', 'Python'] },
      { category: 'VR', items: ['Unity', 'Meta SDK', 'C#'] },
    ],
  },
  {
    id: 'synthetic-pneumonia',
    title: 'Synthetic Pneumonia Image Generation Research',
    shortDescription:
      'Research on GAN and diffusion models for medical image augmentation achieving 87.02% test accuracy.',
    fullDescription:
      'A comprehensive research project exploring the use of generative models for medical image augmentation. The research compared GANs and diffusion models for generating synthetic chest X-rays to augment limited medical datasets. The diffusion model achieved FID 2.54 compared to GAN\'s 11.26, demonstrating superior image quality.',
    tags: ['PyTorch', 'GANs', 'Diffusion Models', 'Medical AI', 'Computer Vision'],
    image: '/projects/pneumonia.png',
    github: 'https://github.com/glorry/synthetic-pneumonia',
    featured: true,
    period: 'September 2024 – December 2024',
    highlights: [
      'Built pipelines for synthetic chest X-ray generation',
      'Achieved 87.02% test accuracy using GAN augmentation',
      'Diffusion models achieved FID 2.54 vs GAN 11.26',
      'Performed Grad-CAM explainability analysis',
      'Authored peer-reviewed research paper',
    ],
    techStack: [
      { category: 'ML Framework', items: ['PyTorch', 'torchvision', 'NumPy'] },
      { category: 'Models', items: ['StyleGAN2', 'DDPM', 'ResNet'] },
      { category: 'Analysis', items: ['Grad-CAM', 'FID Score', 'scikit-learn'] },
      { category: 'Infrastructure', items: ['CUDA', 'Weights & Biases', 'Jupyter'] },
    ],
  },
  {
    id: 'afri-aya',
    title: 'Afri-Aya Vision-Language Dataset',
    shortDescription:
      'Large-scale dataset representing African cultural contexts across 14 languages for VLM development.',
    fullDescription:
      'Led the creation of a large-scale vision-language dataset representing African cultural contexts across 14 languages. The project involved building automated data collection and captioning pipelines using modern multimodal models, designing annotation tools, and coordinating human review to ensure data quality.',
    tags: ['Python', 'VLM', 'Data Engineering', 'Multimodal AI', 'African Languages'],
    image: '/projects/afri-aya.jpeg',
    github: 'https://github.com/cohere-ai/afri-aya',
    featured: true,
    period: 'June 2024 – August 2024',
    highlights: [
      'Created dataset covering 14 African languages',
      'Built automated data collection and captioning pipelines',
      'Designed annotation tools for human validation',
      'Coordinated review process ensuring data quality',
      'Released dataset for public research use',
    ],
    techStack: [
      { category: 'Data Collection', items: ['Python', 'Scrapy', 'BeautifulSoup'] },
      { category: 'ML/AI', items: ['CLIP', 'BLIP-2', 'GPT-4V'] },
      { category: 'Infrastructure', items: ['AWS S3', 'PostgreSQL', 'FastAPI'] },
      { category: 'Tools', items: ['Label Studio', 'DVC', 'Pandas'] },
    ],
  },
  {
    id: 'sidemon',
    title: 'sidemon',
    shortDescription:
      'Minimal drop-in monitoring for side projects — uptime, errors, and traffic in a single binary. No dashboards, no infrastructure.',
    fullDescription:
      'sidemon is an open-source CLI monitoring tool built for developers who want to know if their side project is down without setting up Prometheus, Grafana, or paying for SaaS monitoring. A single static Go binary that tracks HTTP uptime, tails log files for errors, and counts traffic — all stored in a local SQLite database. Run sidemon start in the background, check sidemon status any time. Ships with webhook and email alerting, a live terminal dashboard, and cross-platform binaries via GitHub Releases and Homebrew.',
    tags: ['Go', 'CLI', 'SQLite', 'Open Source', 'DevTools', 'Monitoring'],
    image: '/projects/sidemon.png',
    github: 'https://github.com/WHITELOTUS0/sidemon',
    featured: true,
    period: 'April 2026',
    highlights: [
      'Single static binary — no runtime, no Docker, no external services required',
      'Live terminal dashboard built with Bubbletea TUI framework',
      'HTTP uptime monitoring with configurable intervals and expected status codes',
      'Log file tailing with plain-text and JSON structured log support',
      'Traffic monitoring via nginx/apache log parsing or built-in reverse proxy',
      'Webhook (Slack/Discord) and SMTP email alerting with cooldown tracking',
      'Cross-platform releases for macOS, Linux, and Windows via GoReleaser',
      'Distributed via GitHub Releases, Homebrew tap, and go install',
    ],
    techStack: [
      { category: 'Language', items: ['Go'] },
      { category: 'Storage', items: ['SQLite (modernc — pure Go, no CGO)'] },
      { category: 'CLI / TUI', items: ['Cobra', 'Bubbletea', 'Lipgloss'] },
      { category: 'Distribution', items: ['GoReleaser', 'GitHub Actions', 'Homebrew'] },
    ],
  },
  {
    id: 'llm-wars',
    title: 'LLM Wars Benchmarking Platform',
    shortDescription:
      'Platform for real-time comparison of responses from multiple AI models with analytics insights.',
    fullDescription:
      'A full-stack benchmarking platform that enables real-time comparison of responses from multiple large language models. Users can compare model outputs side-by-side, vote on responses, and access analytics features to identify the best-performing models for specific tasks.',
    tags: ['Next.js', 'LLM APIs', 'Analytics', 'Full-Stack', 'TypeScript'],
    image: '/projects/llm-wars.jpeg',
    demo: 'https://llmwars.io',
    github: 'https://github.com/unify-ai/llm-wars',
    featured: false,
    period: 'March 2024 – July 2024',
    highlights: [
      'Implemented real-time comparison of responses from multiple AI models',
      'Built analytics features for model performance insights',
      'Optimized API integrations for reliability and low-latency',
      'Developed voting and rating system for response quality',
      'Created leaderboards and performance dashboards',
    ],
    techStack: [
      { category: 'Frontend', items: ['Next.js', 'TypeScript', 'TailwindCSS'] },
      { category: 'Backend', items: ['Node.js', 'tRPC', 'Prisma'] },
      { category: 'LLM APIs', items: ['OpenAI', 'Anthropic', 'Cohere', 'Google'] },
      { category: 'Infrastructure', items: ['Vercel', 'PostgreSQL', 'Redis'] },
    ],
  },
  {
    id: 'aisms',
    title: 'AISMS – AI Stock Management Agent',
    shortDescription:
      'AI agent for automated inventory tracking and decision support using RAG pipelines.',
    fullDescription:
      'An intelligent AI agent designed to automate inventory tracking and provide decision support for businesses. The system uses retrieval-augmented generation (RAG) to retrieve business knowledge and generate actionable recommendations for stock management.',
    tags: ['Python', 'RAG', 'LangChain', 'FastAPI', 'AI Agents'],
    image: '/projects/aisms.jpg',
    github: 'https://github.com/WHITELOTUS0/aisms',
    featured: false,
    period: 'January 2024 – April 2024',
    highlights: [
      'Designed AI agent to automate inventory tracking and decision support',
      'Built RAG pipeline to retrieve business knowledge and generate recommendations',
      'Developed web interface for interaction and reporting',
      'Integrated system with existing inventory databases',
    ],
    techStack: [
      { category: 'AI/ML', items: ['LangChain', 'OpenAI', 'RAG'] },
      { category: 'Backend', items: ['FastAPI', 'Python', 'PostgreSQL'] },
      { category: 'Frontend', items: ['React', 'TypeScript', 'TailwindCSS'] },
      { category: 'Infrastructure', items: ['Docker', 'AWS', 'Redis'] },
    ],
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
