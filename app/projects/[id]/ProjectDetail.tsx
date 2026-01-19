'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Calendar,
  CheckCircle2,
  Layers,
  Smartphone,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { Project } from '@/lib/data/projects';

interface ProjectDetailProps {
  project: Project;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <div className="pt-24 pb-20">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-text-secondary hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid noise-overlay" />
        <div className="gradient-orb w-96 h-96 bg-violet/20 -top-48 -right-48" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-mono text-primary bg-primary/10 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="text-4xl sm:text-5xl font-heading font-bold text-foreground">
                {project.title}
              </h1>

              <div className="flex items-center gap-2 text-text-secondary">
                <Calendar className="w-4 h-4" />
                <span className="font-mono text-sm">{project.period}</span>
              </div>

              <p className="text-lg text-text-secondary leading-relaxed">
                {project.fullDescription}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 pt-4">
                {project.demo && (
                  <Button href={project.demo} external>
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </Button>
                )}
                {project.github && (
                  <Button href={project.github} variant="outline" external>
                    <Github className="w-4 h-4" />
                    View Code
                  </Button>
                )}
                {project.playStore && (
                  <Button href={project.playStore} variant="outline" external>
                    <Smartphone className="w-4 h-4" />
                    Play Store
                  </Button>
                )}
                {project.appStore && (
                  <Button href={project.appStore} variant="outline" external>
                    <Smartphone className="w-4 h-4" />
                    App Store
                  </Button>
                )}
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet/20 to-cyan/20 rounded-2xl blur-xl" />
              <div className="relative aspect-video rounded-2xl bg-surface border border-dark-border overflow-hidden">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Layers className="w-16 h-16 text-text-secondary/30" />
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
              Key Highlights
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-4">
            {project.highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-background border border-dark-border"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-text-secondary">{highlight}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
              Tech Stack
            </h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {project.techStack.map((category, index) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-surface border border-dark-border"
              >
                <h3 className="text-sm font-mono text-primary mb-4">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 text-sm bg-background text-text-secondary rounded-lg"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-surface/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
              Interested in this project?
            </h2>
            <p className="text-text-secondary">
              Let&apos;s discuss how we can collaborate or learn more about the
              implementation details.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/contact">Get In Touch</Button>
              <Button href="/projects" variant="outline">
                View More Projects
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
