'use client';

import { motion } from 'framer-motion';
import { Building2, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExperienceCardProps {
  company: string;
  role: string;
  period: string;
  description: string[];
  delay?: number;
}

export function ExperienceCard({
  company,
  role,
  period,
  description,
  delay = 0,
}: ExperienceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        'relative p-6 rounded-2xl bg-surface border border-dark-border',
        'hover:border-primary/30 transition-all duration-300'
      )}
    >
      {/* Timeline dot */}
      <div className="absolute -left-[41px] top-8 w-4 h-4 rounded-full bg-gradient-to-br from-violet to-cyan border-4 border-background" />

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground">
            {role}
          </h3>
          <div className="flex items-center gap-2 text-primary mt-1">
            <Building2 className="w-4 h-4" />
            <span className="text-sm font-medium">{company}</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-text-secondary text-sm">
          <Calendar className="w-4 h-4" />
          <span className="font-mono">{period}</span>
        </div>
      </div>

      <ul className="space-y-2">
        {description.map((item, index) => (
          <li key={index} className="flex items-start gap-2 text-text-secondary text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
