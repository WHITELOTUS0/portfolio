'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { Button } from '@/components/ui/Button';

const projects = [
  {
    title: 'MindBridge',
    description:
      'Full-stack multimodal mental health platform combining mobile, web, chatbot, and VR therapy. Selected as Best Innovation Project at Makerere University.',
    tags: ['React Native', 'Next.js', 'Unity', 'AI Chatbot', 'VR'],
    image: '/projects/mindbridge.png',
    href: '/projects/mindbridge',
    featured: true,
  },
  {
    title: 'Afri-Aya Vision-Language Dataset',
    description:
      'Large-scale dataset representing African cultural contexts across 14 languages. Built automated data collection and captioning pipelines.',
    tags: ['Python', 'VLM', 'Data Engineering', 'Multimodal'],
    image: '/projects/afri-aya.jpeg',
    href: '/projects/afri-aya',
  },
  {
    title: 'Synthetic Pneumonia Research',
    description:
      'Research on GAN and diffusion models for medical image augmentation. Achieved 87.02% test accuracy with FID 2.54.',
    tags: ['PyTorch', 'GANs', 'Diffusion', 'Medical AI'],
    image: '/projects/pneumonia.png',
    href: '/projects/synthetic-pneumonia',
  },
  {
    title: 'LLM Wars',
    description:
      'Benchmarking platform for real-time comparison of responses from multiple AI models with analytics for performance insights.',
    tags: ['Next.js', 'LLM APIs', 'Analytics', 'Full-Stack'],
    image: '/projects/llm-wars.jpeg',
    href: '/projects/llm-wars',
  },
];

export function FeaturedProjects() {
  return (
    <section className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-4">PORTFOLIO</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            A selection of projects showcasing my work in AI, machine learning,
            and full-stack development.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              tags={project.tags}
              image={project.image}
              href={project.href}
              delay={index * 0.1}
              featured={project.featured}
            />
          ))}
        </div>

        <AnimatedSection delay={0.3} className="text-center mt-12">
          <Button href="/projects" variant="outline">
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
}
