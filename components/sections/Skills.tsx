'use client';

import { Brain, Database, Cloud, Eye, Languages, Cpu } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SkillCard } from '@/components/ui/SkillCard';

const skills = [
  {
    title: 'Large Language Models',
    description:
      'Fine-tuning and deploying LLMs including Gemma, Llama, and custom models for multilingual applications.',
    icon: Brain,
  },
  {
    title: 'RAG Pipelines',
    description:
      'Building retrieval-augmented generation systems that reduce hallucinations and ground AI in factual data.',
    icon: Database,
  },
  {
    title: 'Vision-Language Models',
    description:
      'Developing multimodal AI systems that understand both images and text for rich contextual understanding.',
    icon: Eye,
  },
  {
    title: 'Cloud & MLOps',
    description:
      'Deploying scalable ML infrastructure on AWS, GCP, and Azure with proper CI/CD and monitoring.',
    icon: Cloud,
  },
  {
    title: 'Multilingual AI',
    description:
      'Creating AI solutions for low-resource African languages including Luganda, Kinyarwanda, and Swahili.',
    icon: Languages,
  },
  {
    title: 'AI Safety & Evaluation',
    description:
      'Designing evaluation frameworks and safety mechanisms for responsible AI deployment.',
    icon: Cpu,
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
            Specializing in cutting-edge AI technologies with a focus on practical,
            ethical implementations for real-world impact.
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
