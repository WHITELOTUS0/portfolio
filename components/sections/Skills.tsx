'use client';

import { Brain, Globe, Smartphone, Cloud, Languages, Blocks } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SkillCard } from '@/components/ui/SkillCard';

const skills = [
  {
    title: 'AI & Machine Learning',
    description:
      'Building LLM applications, RAG pipelines, and vision-language models. Fine-tuning Gemma, Llama, and deploying production AI systems.',
    icon: Brain,
  },
  {
    title: 'Full-Stack Web Development',
    description:
      'End-to-end web applications with Next.js, React, Django, and FastAPI. From responsive frontends to scalable backend APIs.',
    icon: Globe,
  },
  {
    title: 'Cross-Platform Mobile',
    description:
      'Native-quality mobile apps for iOS and Android using Flutter and React Native. Published apps on Play Store and App Store.',
    icon: Smartphone,
  },
  {
    title: 'Multilingual AI Systems',
    description:
      'AI solutions for low-resource African languages including Luganda, Kinyarwanda, and Swahili. Gold Prize at Cohere Expedition Aya.',
    icon: Languages,
  },
  {
    title: 'Cloud & DevOps',
    description:
      'Deploying scalable infrastructure on AWS, GCP, and Azure with Docker, Terraform, and CI/CD pipelines.',
    icon: Cloud,
  },
  {
    title: 'AI Agents & Automation',
    description:
      'Building autonomous AI agents with LangChain, LangGraph, and LlamaIndex for complex workflows and decision support.',
    icon: Blocks,
  },
];

export function Skills() {
  return (
    <section className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-4">EXPERTISE</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            What I Do
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Building end-to-end solutions from AI systems and web platforms to mobile apps.
            Focused on practical, scalable technology for real-world impact.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.title}
              title={skill.title}
              description={skill.description}
              icon={skill.icon}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
