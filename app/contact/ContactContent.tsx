'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Github,
  Linkedin,
  Twitter,
} from 'lucide-react';
import Image from 'next/image';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { Button } from '@/components/ui/Button';

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/WHITELOTUS0',
    icon: Github,
    username: '@WHITELOTUS0',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/glorry-sibomana/',
    icon: Linkedin,
    username: '/in/glorry-sibomana',
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/glorry_in_code',
    icon: Twitter,
    username: '@glorry_in_code',
  },
];

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export function ContactContent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate form submission - replace with actual API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid noise-overlay" />
        <div className="gradient-orb w-96 h-96 bg-violet/20 -top-48 -left-48" />
        <div className="gradient-orb w-80 h-80 bg-cyan/15 top-20 -right-40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <p className="text-primary font-mono text-sm mb-4">CONTACT</p>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-foreground mb-6">
              Let&apos;s <span className="text-gradient">Connect</span>
            </h1>
            <p className="text-lg text-text-secondary">
              Have a project in mind, want to collaborate on AI research, or just
              want to chat? I&apos;d love to hear from you.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 className="text-2xl font-heading font-bold text-foreground mb-6">
                  Contact Information
                </h2>
                <div className="space-y-6">
                  <a
                    href="mailto:glorrys@andrew.cmu.edu"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-text-secondary text-sm">Email</p>
                      <p className="text-foreground font-medium group-hover:text-primary transition-colors">
                        glorrys@andrew.cmu.edu
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:glorrysibomana758@gmail.com"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-text-secondary text-sm">Personal Email</p>
                      <p className="text-foreground font-medium group-hover:text-primary transition-colors">
                        glorrysibomana758@gmail.com
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-text-secondary text-sm">Location</p>
                      <p className="text-foreground font-medium">
                        Kigali, Rwanda
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                  Connect on Social
                </h3>
                <div className="space-y-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-3 rounded-xl bg-surface border border-dark-border hover:border-primary/30 transition-colors group"
                    >
                      <social.icon className="w-5 h-5 text-text-secondary group-hover:text-primary transition-colors" />
                      <div>
                        <p className="text-foreground font-medium text-sm">
                          {social.name}
                        </p>
                        <p className="text-text-secondary text-xs">
                          {social.username}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-dark-border">
                <h2 className="text-2xl font-heading font-bold text-foreground mb-6">
                  Send a Message
                </h2>

                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 mx-auto rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-text-secondary mb-6">
                      Thank you for reaching out. I&apos;ll get back to you as soon
                      as possible.
                    </p>
                    <Button onClick={() => setStatus('idle')} variant="outline">
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-foreground mb-2"
                        >
                          Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg bg-background border border-dark-border text-foreground placeholder:text-text-secondary focus:outline-none focus:border-primary transition-colors"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-foreground mb-2"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg bg-background border border-dark-border text-foreground placeholder:text-text-secondary focus:outline-none focus:border-primary transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-background border border-dark-border text-foreground focus:outline-none focus:border-primary transition-colors appearance-none"
                      >
                        <option value="">Select a subject</option>
                        <option value="collaboration">
                          Project Collaboration
                        </option>
                        <option value="research">Research Opportunity</option>
                        <option value="consulting">AI Consulting</option>
                        <option value="speaking">Speaking Engagement</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 rounded-lg bg-background border border-dark-border text-foreground placeholder:text-text-secondary focus:outline-none focus:border-primary transition-colors resize-none"
                        placeholder="Tell me about your project or idea..."
                      />
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-500 text-sm">
                        <AlertCircle className="w-4 h-4" />
                        <span>
                          Something went wrong. Please try again or email me
                          directly.
                        </span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full sm:w-auto"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map / Location Banner */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-80 rounded-2xl overflow-hidden bg-surface border border-dark-border">
            <Image
              src="/personal-images/IFS_5903-2.JPG"
              alt="Glorry Sibomana"
              fill
              className="object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-violet/20 to-cyan/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 backdrop-blur-sm flex items-center justify-center mb-4">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <p className="text-xl font-heading font-semibold text-foreground">
                  Based in Kigali, Rwanda
                </p>
                <p className="text-text-secondary mt-2">
                  CMU Africa | Available for remote work worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
