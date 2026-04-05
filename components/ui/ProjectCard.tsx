'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  href: string;
  github?: string;
  delay?: number;
  featured?: boolean;
}

export function ProjectCard({
  title,
  description,
  tags,
  image,
  href,
  github,
  delay = 0,
  featured = false,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        'group relative rounded-2xl bg-surface border border-dark-border overflow-hidden',
        'hover:border-primary/50 transition-all duration-300',
        featured && 'md:col-span-2'
      )}
    >
      {/* Image */}
      <div className="relative h-48 md:h-56 overflow-hidden bg-background">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-heading font-bold text-5xl text-primary/20 select-none tracking-tight">
              {title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-xl font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-2">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-background transition-colors"
                aria-label="View on GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            )}
            <Link
              href={href}
              className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-background transition-colors"
              aria-label="View project"
            >
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <p className="text-text-secondary text-sm leading-relaxed mb-4">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-mono text-primary bg-primary/10 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
