'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Tag, FileText } from 'lucide-react';
import Image from 'next/image';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { BlogCard } from '@/components/ui/BlogCard';
import { Post, Category } from '@/lib/types/blog';

interface BlogContentProps {
  posts: Post[];
  categories: Category[];
}

export function BlogContent({ posts, categories }: BlogContentProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      searchQuery === '' ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === null ||
      post.categories?.some((cat) => cat.slug.current === selectedCategory);

    return matchesSearch && matchesCategory;
  });

  const hasPosts = posts.length > 0;

  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/personal-images/IFS_5945-3.jpg"
            alt=""
            fill
            className="object-cover opacity-[0.05]"
          />
        </div>
        <div className="absolute inset-0 bg-grid noise-overlay" />
        <div className="gradient-orb w-96 h-96 bg-violet/20 -top-48 -left-48" />
        <div className="gradient-orb w-80 h-80 bg-cyan/15 top-20 -right-40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <p className="text-primary font-mono text-sm mb-4">BLOG</p>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-foreground mb-6">
              Thoughts & <span className="text-gradient">Insights</span>
            </h1>
            <p className="text-lg text-text-secondary">
              Writing about AI, machine learning, multilingual systems, and
              building technology for social impact.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {hasPosts ? (
        <>
          {/* Filters */}
          <section className="py-8 sticky top-16 md:top-20 bg-background/80 backdrop-blur-lg z-30 border-b border-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                {/* Search */}
                <div className="relative flex-1 w-full sm:max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
                  <input
                    type="text"
                    placeholder="Search posts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface border border-dark-border text-foreground placeholder:text-text-secondary focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                {/* Categories */}
                {categories.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                        selectedCategory === null
                          ? 'bg-primary text-white'
                          : 'bg-surface text-text-secondary hover:text-foreground'
                      }`}
                    >
                      All
                    </button>
                    {categories.map((category) => (
                      <button
                        key={category._id}
                        onClick={() => setSelectedCategory(category.slug.current)}
                        className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                          selectedCategory === category.slug.current
                            ? 'bg-primary text-white'
                            : 'bg-surface text-text-secondary hover:text-foreground'
                        }`}
                      >
                        {category.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Posts Grid */}
          <section className="py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {filteredPosts.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredPosts.map((post, index) => (
                    <BlogCard
                      key={post._id}
                      post={post}
                      delay={index * 0.1}
                      featured={index === 0}
                    />
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <p className="text-text-secondary text-lg mb-4">
                    No posts found matching your criteria.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory(null);
                    }}
                    className="text-primary hover:text-primary/80 font-medium"
                  >
                    Clear filters
                  </button>
                </motion.div>
              )}
            </div>
          </section>
        </>
      ) : (
        /* Empty State */
        <section className="py-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="w-20 h-20 mx-auto rounded-2xl bg-surface border border-dark-border flex items-center justify-center">
                <FileText className="w-10 h-10 text-text-secondary" />
              </div>
              <h2 className="text-2xl font-heading font-semibold text-foreground">
                Coming Soon
              </h2>
              <p className="text-text-secondary">
                Blog posts are being prepared. Check back soon for thoughts on
                AI, machine learning, and building technology for social impact.
              </p>
              <p className="text-text-secondary text-sm">
                In the meantime, feel free to{' '}
                <a href="/contact" className="text-primary hover:underline">
                  get in touch
                </a>{' '}
                or explore my{' '}
                <a href="/projects" className="text-primary hover:underline">
                  projects
                </a>
                .
              </p>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
