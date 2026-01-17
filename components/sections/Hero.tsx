'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid noise-overlay" />

      {/* Gradient orbs */}
      <div className="gradient-orb w-96 h-96 bg-violet/30 -top-48 -left-48" />
      <div className="gradient-orb w-80 h-80 bg-cyan/20 top-1/2 -right-40" />
      <div className="gradient-orb w-64 h-64 bg-amber/10 bottom-20 left-1/4" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-dark-border text-sm">
                <Sparkles className="w-4 h-4 text-amber" />
                <span className="text-text-secondary">
                  MS AI @ CMU Africa
                </span>
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-dark-border text-sm">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-text-secondary">
                  Gold Prize - Cohere Expedition Aya
                </span>
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight">
                AI Engineer building{' '}
                <span className="text-gradient">multilingual, ethical AI</span>{' '}
                systems
              </h1>
              <p className="text-lg sm:text-xl text-text-secondary max-w-xl">
                Specializing in large language models, vision-language systems, and
                RAG pipelines. Creating practical AI solutions for Africa and
                emerging markets.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button href="/projects" size="lg">
                View Projects
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="/blog" variant="secondary" size="lg">
                Read Blog
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-8 pt-4"
            >
              {[
                { value: '3+', label: 'Years Experience' },
                { value: '10+', label: 'AI Projects' },
                { value: '14', label: 'Languages Supported' },
              ].map((stat, index) => (
                <div key={index} className="space-y-1">
                  <p className="text-3xl font-heading font-bold text-gradient">
                    {stat.value}
                  </p>
                  <p className="text-sm text-text-secondary">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet/40 to-cyan/40 rounded-full blur-3xl opacity-50" />

              {/* Image container with blob shape */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                {/* Animated border */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-violet via-cyan to-amber"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  style={{ padding: '3px' }}
                >
                  <div className="w-full h-full rounded-full bg-background" />
                </motion.div>

                {/* Profile image placeholder */}
                <div className="absolute inset-3 rounded-full overflow-hidden bg-gradient-to-br from-violet/20 to-cyan/20 flex items-center justify-center">
                  {/* Placeholder - will be replaced with actual image */}
                  <div className="text-6xl font-heading font-bold text-gradient">
                    GS
                  </div>
                </div>

                {/* Floating elements */}
                <motion.div
                  className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-surface border border-dark-border flex items-center justify-center shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="text-2xl">🤖</span>
                </motion.div>

                <motion.div
                  className="absolute -bottom-2 -left-6 w-14 h-14 rounded-2xl bg-surface border border-dark-border flex items-center justify-center shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                >
                  <span className="text-xl">🌍</span>
                </motion.div>

                <motion.div
                  className="absolute top-1/2 -right-8 w-12 h-12 rounded-xl bg-surface border border-dark-border flex items-center justify-center shadow-lg"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
                >
                  <span className="text-lg">💡</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-text-secondary/30 flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-1.5 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
