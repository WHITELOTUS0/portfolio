'use client';

import { motion } from 'framer-motion';
import {
  Award,
  GraduationCap,
  MapPin,
  Download,
  ExternalLink,
  Rocket,
  Building2,
  Cpu,
} from 'lucide-react';
import Image from 'next/image';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { Timeline } from '@/components/ui/Timeline';
import { Counter } from '@/components/ui/Counter';
import { Button } from '@/components/ui/Button';

const experiences = [
  {
    title: 'AI Engineer',
    organization: 'Crane AI Labs',
    location: 'Kampala, Uganda (Remote)',
    period: 'Jan 2025 – Present',
    description: [
      'Leading development of multilingual AI systems focused on African low-resource languages',
      'Fine-tuning Google DeepMind Gemma models for Luganda, Kinyarwanda, and Swahili',
      'Building instruction-tuning datasets and evaluation pipelines',
      'Project recognized by Google DeepMind Gemmaverse',
    ],
    type: 'work' as const,
  },
  {
    title: 'AI Research Associate',
    organization: 'Cohere',
    location: 'Remote',
    period: 'Sept 2024 – Present',
    description: [
      'Designing pipelines for vision-language model training and evaluation',
      'Built Afri-Aya, a multilingual VLM dataset covering 14 African languages (Gold Prize - Cohere Expedition Aya)',
      'Developed automated workflows to scrape, caption, and validate culturally relevant image data',
      'Created Streamlit-based annotation platform for human validation across multiple regions',
    ],
    type: 'work' as const,
  },
  {
    title: 'AI Engineer',
    organization: 'Conexus AI',
    location: 'San Francisco, USA (Remote)',
    period: 'Jun 2024 – Jan 2025',
    description: [
      'Developed secure LLM architectures for high-compliance U.S. government and defense applications',
      'Implemented RAG systems to reduce hallucinations in sensitive document workflows',
      'Designed structured data mapping frameworks to enforce logical consistency',
      'Built internal evaluation tools to measure accuracy and safety of model responses',
    ],
    type: 'work' as const,
  },
  {
    title: 'LLM Engineer',
    organization: 'Unify',
    location: 'London, UK (Remote)',
    period: 'Mar 2024 – Oct 2024',
    description: [
      'Built "LLM Wars," a real-time platform enabling blind comparison of outputs from multiple LLMs',
      'Integrated APIs from several providers into a unified interface for model evaluation',
      'Optimized response latency and comparison workflows to improve user testing efficiency',
      'Contributed to documentation and tooling used by developer community',
    ],
    type: 'work' as const,
  },
  {
    title: 'Generative AI Engineer',
    organization: 'Backdrop Labs',
    location: 'Los Angeles, USA (Remote)',
    period: 'May 2023 – May 2024',
    description: [
      'Built AI-powered automation tools for customer support and operations',
      'Developed autonomous AI agent for community moderation and query resolution',
      'Integrated Google Gemini models to process text, voice, and image inputs in unified workflow',
      'Built NLP tools including advertising copy generator and automated crypto-support assistant',
    ],
    type: 'work' as const,
  },
  {
    title: 'Software Engineer',
    organization: 'Centenary Group',
    location: 'Kampala, Uganda',
    period: 'Jun 2023 – May 2025',
    description: [
      'Developed and maintained secure digital banking applications',
      'Built and optimized front-end features to reduce latency and improve transaction reliability',
      'Integrated user-facing components with backend services for high-volume financial systems',
      'Conducted unit testing and debugging to ensure stability and compliance with banking standards',
    ],
    type: 'work' as const,
  },
];

const education = [
  {
    title: 'Master of Science in Artificial Intelligence',
    organization: 'Carnegie Mellon University, Africa',
    location: 'Kigali, Rwanda',
    period: 'Jan 2025 – Present',
    description: [
      'Focus on Machine Learning, NLP, and Computer Vision',
      'Research in multilingual AI systems for African languages',
      'CMU Africa campus - world-class AI education in Africa',
    ],
    type: 'education' as const,
  },
  {
    title: 'Bachelor of Science in Software Engineering',
    organization: 'Makerere University',
    location: 'Kampala, Uganda',
    period: 'Jan 2021 – Jun 2024',
    description: [
      'Focus on AI/ML and Software Systems',
      'Best Innovation Project Award for MindBridge',
      'Active member of AI research groups',
    ],
    type: 'education' as const,
  },
];

const skills = {
  'AI & ML': [
    'Large Language Models',
    'RAG Pipelines',
    'Vision-Language Models',
    'Fine-tuning',
    'Prompt Engineering',
    'Evaluation Pipelines',
  ],
  'Languages': ['Python', 'TypeScript', 'Dart', 'Java', 'SQL'],
  'Web Frameworks': [
    'Next.js',
    'React',
    'Django',
    'FastAPI',
    'Express',
    'NestJS',
  ],
  'Mobile Development': [
    'Flutter',
    'React Native',
    'iOS',
    'Android',
    'Firebase',
    'App Store Publishing',
  ],
  'AI Frameworks': [
    'LangChain',
    'LangGraph',
    'LlamaIndex',
    'OpenAI API',
    'Anthropic API',
  ],
  'Cloud & DevOps': ['AWS', 'GCP', 'Azure', 'Docker', 'Terraform', 'CI/CD'],
  'Databases & Data': [
    'PostgreSQL',
    'Pinecone',
    'Weaviate',
    'ChromaDB',
    'Redis',
  ],
};

const ventures = [
  {
    name: 'Piaxis Tech LTD',
    role: 'Co-founder',
    location: 'Kampala, Uganda',
    description:
      'Fintech company building the Piaxis app - a comprehensive financial platform featuring peer-to-peer payments, online and in-store shopping, escrows, business CRMs, SACCOs management, and more. Launching soon.',
    icon: Building2,
    status: 'Launching Soon',
  },
  {
    name: 'AI Studio Rwanda',
    role: 'CEO & Founder',
    location: 'Kigali, Rwanda',
    description:
      'AI research and development company focused on edge AI, AI for low-resource settings, and agentic AI systems. Building practical AI solutions tailored for African markets and infrastructure.',
    icon: Cpu,
    status: 'Active',
  },
];

const achievements = [
  {
    title: 'Gold Prize - Cohere Expedition Aya',
    description:
      'Won the Gold Prize at Cohere Expedition Aya for contributions to multilingual AI research.',
  },
  {
    title: 'Google DeepMind Gemmaverse Recognition',
    description:
      'Project recognized by Google DeepMind for advancing multilingual AI capabilities in African languages.',
  },
  {
    title: 'Best Innovation Project - Makerere University',
    description:
      'MindBridge selected as the best innovation project, receiving external grants and funding.',
  },
  {
    title: 'Open Source Contributor',
    description:
      'Active contributor to open-source AI projects focused on African language technologies.',
  },
  {
    title: 'Community Mentor',
    description:
      'Mentor to junior developers through community AI workshops in East Africa.',
  },
];

export function AboutContent() {
  return (
    <div className="pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid noise-overlay" />
        <div className="gradient-orb w-96 h-96 bg-violet/20 -top-48 -right-48" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <p className="text-primary font-mono text-sm">ABOUT ME</p>
              <h1 className="text-4xl sm:text-5xl font-heading font-bold text-foreground">
                AI Engineer &{' '}
                <span className="text-gradient">Tech Entrepreneur</span>
              </h1>
              <div className="space-y-4 text-text-secondary">
                <p>
                  I&apos;m Glorry Sibomana, an AI Engineer and Tech Entrepreneur currently
                  pursuing my Master&apos;s in Artificial Intelligence at Carnegie Mellon
                  University, Africa. My work spans AI systems, fintech platforms, and
                  building companies that solve real problems in Africa.
                </p>
                <p>
                  I&apos;m the Co-founder of <strong className="text-foreground">Piaxis Tech LTD</strong> in Uganda,
                  a fintech company building the Piaxis app launching soon with peer-to-peer payments,
                  online and in-store shopping, escrows, business CRMs, SACCOs management, and more.
                  I&apos;m also the CEO and Founder of <strong className="text-foreground">AI Studio Rwanda</strong>,
                  focused on edge AI, AI for low-resource settings, and agentic AI systems.
                </p>
                <p>
                  I build end-to-end solutions from AI backends with LLMs and RAG pipelines,
                  to web applications with Next.js and Django, to mobile apps with Flutter
                  and React Native. Recognized by Google DeepMind and Cohere for contributions
                  to multilingual AI research. Gold Prize winner at Cohere Expedition Aya.
                </p>
              </div>

              <div className="flex items-center gap-4 text-text-secondary text-sm">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-primary" />
                  Kigali, Rwanda
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-primary" />
                  CMU Africa
                </span>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button href="/contact">Get In Touch</Button>
                <Button variant="outline" href="/resume.pdf" external>
                  <Download className="w-4 h-4" />
                  Download CV
                </Button>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative w-72 h-72 sm:w-80 sm:h-80">
                <div className="absolute inset-0 bg-gradient-to-br from-violet/30 to-cyan/30 rounded-3xl blur-2xl" />
                <div className="relative w-full h-full rounded-3xl bg-surface border border-dark-border overflow-hidden">
                  <Image
                    src="/personal-images/IFS_5920-2.JPG"
                    alt="Glorry Sibomana"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Counter value={3} suffix="+" label="Years Experience" />
            <Counter value={10} suffix="+" label="AI Projects" />
            <Counter value={14} label="Languages Supported" />
            <Counter value={5} suffix="+" label="Research Papers" />
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-4">CAREER</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">
              Work Experience
            </h2>
          </AnimatedSection>

          <Timeline items={experiences} />
        </div>
      </section>

      {/* Education */}
      <section className="py-20 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-4">EDUCATION</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">
              Academic Background
            </h2>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto">
            <Timeline items={education} />
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-4">EXPERTISE</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">
              Technical Skills
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-surface border border-dark-border"
              >
                <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm font-mono text-primary bg-primary/10 rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Entrepreneurship */}
      <section className="py-20 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-4">VENTURES</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">
              Entrepreneurship
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto mt-4">
              Building companies that solve real problems in Africa through technology and AI.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {ventures.map((venture, index) => (
              <motion.div
                key={venture.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-background border border-dark-border hover:border-primary/50 transition-colors group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet/20 to-cyan/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <venture.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="px-3 py-1 text-xs font-mono rounded-full bg-primary/10 text-primary">
                    {venture.status}
                  </span>
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-1">
                  {venture.name}
                </h3>
                <p className="text-primary font-medium text-sm mb-2">{venture.role}</p>
                <p className="text-text-secondary text-xs flex items-center gap-1 mb-4">
                  <MapPin className="w-3 h-3" />
                  {venture.location}
                </p>
                <p className="text-text-secondary text-sm">
                  {venture.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-4">RECOGNITION</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">
              Awards & Achievements
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-background border border-dark-border hover:border-amber/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber/20 to-amber/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6 text-amber" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {achievement.title}
                </h3>
                <p className="text-text-secondary text-sm">
                  {achievement.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
