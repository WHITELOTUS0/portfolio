'use client';

import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export function CTA() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/personal-images/IFS_5920-3.jpg"
          alt=""
          fill
          className="object-cover opacity-[0.07]"
        />
      </div>

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet/10 via-background to-cyan/10" />

      {/* Animated orbs */}
      <div className="gradient-orb w-96 h-96 bg-violet/20 -top-48 left-1/4" />
      <div className="gradient-orb w-80 h-80 bg-cyan/20 -bottom-40 right-1/4" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet/20 to-cyan/20 mb-4">
            <Mail className="w-8 h-8 text-primary" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Let&apos;s Build Something{' '}
            <span className="text-gradient">Amazing</span> Together
          </h2>

          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Whether you&apos;re looking to collaborate on AI research, need help with
            a project, or just want to chat about the future of technology in
            Africa, I&apos;d love to hear from you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button href="/contact" size="lg">
              Get In Touch
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              href="mailto:glorrys@andrew.cmu.edu"
              variant="secondary"
              size="lg"
              external
            >
              <Mail className="w-5 h-5" />
              glorrys@andrew.cmu.edu
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
