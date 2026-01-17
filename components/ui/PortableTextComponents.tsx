'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PortableTextComponents } from '@portabletext/react';
import { urlFor } from '@/sanity/lib/client';

export const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) {
        return null;
      }
      return (
        <figure className="my-8">
          <div className="relative aspect-video rounded-xl overflow-hidden">
            <Image
              src={urlFor(value).width(1200).height(675).url()}
              alt={value.alt || 'Blog image'}
              fill
              className="object-cover"
            />
          </div>
          {value.caption && (
            <figcaption className="text-center text-text-secondary text-sm mt-3">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    code: ({ value }) => {
      return (
        <div className="my-6 rounded-xl overflow-hidden bg-surface border border-dark-border">
          {value.filename && (
            <div className="px-4 py-2 bg-background text-text-secondary text-sm font-mono border-b border-dark-border">
              {value.filename}
            </div>
          )}
          <pre className="p-4 overflow-x-auto bg-background">
            <code className="text-sm font-mono text-foreground">
              {value.code}
            </code>
          </pre>
        </div>
      );
    },
    codeBlock: ({ value }) => {
      return (
        <div className="my-6 rounded-xl overflow-hidden bg-surface border border-dark-border">
          {value.filename && (
            <div className="px-4 py-2 bg-background text-text-secondary text-sm font-mono border-b border-dark-border">
              {value.filename}
            </div>
          )}
          <pre className="p-4 overflow-x-auto bg-background">
            <code className="text-sm font-mono text-foreground">
              {value.code}
            </code>
          </pre>
        </div>
      );
    },
  },
  block: {
    h2: ({ children }) => (
      <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mt-12 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl sm:text-2xl font-heading font-semibold text-foreground mt-8 mb-3">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-lg font-heading font-semibold text-foreground mt-6 mb-2">
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p className="text-text-secondary leading-relaxed mb-4">{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 pl-4 border-l-4 border-primary italic text-text-secondary">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const rel = !value.href.startsWith('/') ? 'noopener noreferrer' : undefined;
      const target = !value.href.startsWith('/') ? '_blank' : undefined;
      return (
        <Link
          href={value.href}
          rel={rel}
          target={target}
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          {children}
        </Link>
      );
    },
    code: ({ children }) => (
      <code className="px-1.5 py-0.5 rounded bg-surface text-primary font-mono text-sm">
        {children}
      </code>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-4 ml-4 space-y-2 list-disc list-outside text-text-secondary">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-4 ml-4 space-y-2 list-decimal list-outside text-text-secondary">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-2">{children}</li>,
    number: ({ children }) => <li className="pl-2">{children}</li>,
  },
};
