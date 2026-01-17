'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { urlFor } from '@/sanity/lib/client';
import { Post } from '@/lib/types/blog';

interface BlogCardProps {
  post: Post;
  delay?: number;
  featured?: boolean;
}

export function BlogCard({ post, delay = 0, featured = false }: BlogCardProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        'group relative rounded-2xl bg-surface border border-dark-border overflow-hidden',
        'hover:border-primary/50 transition-all duration-300',
        featured && 'md:col-span-2 md:grid md:grid-cols-2'
      )}
    >
      {/* Image */}
      {post.mainImage && (
        <div className={cn('relative overflow-hidden', featured ? 'h-full min-h-[200px]' : 'h-48')}>
          <Image
            src={urlFor(post.mainImage).width(800).height(400).url()}
            alt={post.mainImage.alt || post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {/* Categories */}
        {post.categories && post.categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {post.categories.map((category) => (
              <span
                key={category._id}
                className="px-2 py-1 text-xs font-mono text-primary bg-primary/10 rounded"
              >
                {category.title}
              </span>
            ))}
          </div>
        )}

        <Link href={`/blog/${post.slug.current}`}>
          <h3 className="text-xl font-heading font-semibold text-foreground group-hover:text-primary transition-colors mb-3">
            {post.title}
          </h3>
        </Link>

        {post.excerpt && (
          <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
            {post.excerpt}
          </p>
        )}

        {/* Meta */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-text-secondary text-sm">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formattedDate}
            </span>
            {post.readingTime && (
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {post.readingTime} min read
              </span>
            )}
          </div>

          <Link
            href={`/blog/${post.slug.current}`}
            className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-background transition-colors"
            aria-label="Read more"
          >
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
