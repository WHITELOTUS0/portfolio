'use client';

import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const socialLinks = [
  { href: 'https://github.com/WHITELOTUS0', icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/glorry-sibomana/', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://twitter.com/glorry_in_code', icon: Twitter, label: 'Twitter' },
  { href: 'mailto:glorrys@andrew.cmu.edu', icon: Mail, label: 'Email' },
];

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-surface border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-foreground">
              <Image
                src="/logo.svg"
                alt="GS Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="font-heading font-bold text-xl">Glorry Sibomana</span>
            </Link>
            <p className="text-text-secondary text-sm max-w-xs">
              AI Engineer building multilingual, ethical AI systems for Africa and beyond.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">Connect</h3>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-background hover:bg-primary/10 text-text-secondary hover:text-primary transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-secondary text-sm">
            &copy; {currentYear} Glorry Sibomana. All rights reserved.
          </p>
          <p className="text-text-secondary text-xs font-mono">
            Built with Next.js & Sanity
          </p>
        </div>
      </div>
    </footer>
  );
}
