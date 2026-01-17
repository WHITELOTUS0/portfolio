'use client';

import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TimelineItem {
  title: string;
  organization: string;
  location?: string;
  period: string;
  description: string[];
  type: 'work' | 'education';
}

interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet via-cyan to-amber -translate-x-1/2" />

      <div className="space-y-12">
        {items.map((item, index) => (
          <motion.div
            key={`${item.organization}-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={cn(
              'relative grid md:grid-cols-2 gap-4 md:gap-8',
              index % 2 === 0 ? 'md:text-right' : ''
            )}
          >
            {/* Timeline dot */}
            <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-violet to-cyan border-4 border-background -translate-x-1/2 z-10" />

            {/* Content */}
            <div
              className={cn(
                'pl-12 md:pl-0',
                index % 2 === 0 ? 'md:pr-8' : 'md:col-start-2 md:pl-8'
              )}
            >
              <div
                className={cn(
                  'p-6 rounded-2xl bg-surface border border-dark-border hover:border-primary/30 transition-colors',
                  index % 2 === 0 ? 'md:ml-auto' : ''
                )}
              >
                <div
                  className={cn(
                    'flex items-center gap-2 text-primary mb-2',
                    index % 2 === 0 ? 'md:justify-end' : ''
                  )}
                >
                  <Building2 className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.organization}</span>
                </div>

                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {item.title}
                </h3>

                <div
                  className={cn(
                    'flex flex-wrap items-center gap-4 text-text-secondary text-sm mb-4',
                    index % 2 === 0 ? 'md:justify-end' : ''
                  )}
                >
                  <span className="flex items-center gap-1 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.period}
                  </span>
                  {item.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                  )}
                </div>

                <ul
                  className={cn(
                    'space-y-2',
                    index % 2 === 0 ? 'md:text-left' : ''
                  )}
                >
                  {item.description.map((desc, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-text-secondary text-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      {desc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
