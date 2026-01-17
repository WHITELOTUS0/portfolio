'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { ExperienceCard } from '@/components/ui/ExperienceCard';
import { Button } from '@/components/ui/Button';

const experiences = [
  {
    company: 'Crane AI Labs',
    role: 'AI Engineer',
    period: 'Jan 2025 – Present',
    description: [
      'Leading development of multilingual AI systems focused on African low-resource languages',
      'Fine-tuning Google DeepMind Gemma models for Luganda, Kinyarwanda, and Swahili',
      'Building instruction-tuning datasets and evaluation pipelines',
    ],
  },
  {
    company: 'Cohere',
    role: 'AI Research Associate',
    period: 'Sept 2024 – Present',
    description: [
      'Designing pipelines for vision-language model training',
      'Built Afri-Aya dataset covering 14 African languages',
      'Created annotation platform for human validation',
    ],
  },
  {
    company: 'Unify',
    role: 'LLM Engineer',
    period: 'Mar 2024 – Oct 2024',
    description: [
      'Built "LLM Wars" benchmarking platform for comparative LLM evaluation',
      'Integrated multiple LLM APIs with optimized latency',
      'Developed analytics features for model performance insights',
    ],
  },
];

export function Experience() {
  return (
    <section className="py-20 md:py-32 relative bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-4">CAREER</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            Experience
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Building AI systems at the intersection of research and production,
            with a focus on multilingual and ethical AI.
          </p>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-violet via-cyan to-amber ml-[7px]" />

          <div className="space-y-8 pl-10">
            {experiences.map((exp, index) => (
              <ExperienceCard
                key={exp.company}
                company={exp.company}
                role={exp.role}
                period={exp.period}
                description={exp.description}
                delay={index * 0.15}
              />
            ))}
          </div>
        </div>

        <AnimatedSection delay={0.3} className="text-center mt-12">
          <Button href="/about" variant="outline">
            View Full Experience
            <ArrowRight className="w-4 h-4" />
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
}
