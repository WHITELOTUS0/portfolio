# **Glorry Sibomana – Personal Website

Claude Code Implementation Guide (SRS)**

## 1. Project Overview

Build a modern, high-performance personal portfolio website for **Glorry Sibomana – AI & Software Engineer**, based on the resume content provided.

The website must be:

* Professional but creative
* Visually unique (NOT a generic AI portfolio clone)
* Highly performant
* Mobile-first
* SEO optimized
* Accessible
* Elegant in both dark and light modes
* Integrated with a Sanity-powered blog

Base technology stack:

* Next.js (App Router)
* pnpm
* TypeScript
* TailwindCSS
* Framer Motion
* Sanity CMS
* Vercel-ready deployment

---

# 2. Core Design Philosophy

### Tone & Feel

The website should communicate:

* Technical excellence
* African innovation
* AI / research aesthetic
* Calm, confident professionalism
* Human-centered AI

Avoid:

* Overused “tech bro blue gradients everywhere”
* Generic template hero sections
* Too many animations
* Heavy dashboards or admin-style layouts

---

# 3. Color System

Use a distinctive palette inspired by:

* Deep night skies
* African textile accents
* Research / AI themes

### Primary Palette

**Dark Mode (default):**

* Background: `#0B0F17` (rich dark navy)
* Surface: `#101827`
* Primary Accent: `#7C3AED` (vibrant violet)
* Secondary Accent: `#06B6D4` (cyan)
* Soft Highlight: `#F59E0B` (warm amber)
* Text Primary: `#E5E7EB`
* Text Secondary: `#9CA3AF`

**Light Mode:**

* Background: `#F8FAFC`
* Surface: `#FFFFFF`
* Primary: `#6D28D9`
* Secondary: `#0891B2`
* Text: `#0F172A`

### Gradient System

Define reusable gradients:

```css
--gradient-primary: linear-gradient(135deg, #7C3AED, #06B6D4);
--gradient-subtle: linear-gradient(135deg, #111827, #1F2937);
--gradient-light: linear-gradient(135deg, #EEF2FF, #E0F2FE);
```

Use gradients sparingly:

* Hero sections
* Call-to-action buttons
* Section dividers

---

# 4. Typography

Use a mix of fonts to create identity:

### Primary Fonts

* **Headings:** `Sora` or `Clash Display`
* **Body:** `Inter`
* **Accents / Code:** `JetBrains Mono`

Rules:

* Big bold modern headings
* Clean readable body text
* Occasional mono font for technical flavor

Example hierarchy:

* H1: Sora – Bold
* H2/H3: Sora – Semibold
* Body: Inter
* Tags/Skills: JetBrains Mono

---

# 5. Required Pages

### MUST HAVE:

1. Home
2. About
3. Projects
4. Blog (Sanity)
5. Contact

---

# 6. Global Functional Requirements

## 6.1 Responsiveness

* Mobile-first design
* Breakpoints:

```ts
sm: 640px  
md: 768px  
lg: 1024px  
xl: 1280px  
```

* Navigation collapses into animated hamburger menu
* Images scale properly
* Typography resizes fluidly

---

## 6.2 Dark / Light Mode

* System preference detection
* Toggle in navbar
* Smooth animated transition
* Persist preference in localStorage

---

## 6.3 Performance

* 90+ Lighthouse score
* Image optimization via next/image
* Font optimization
* Lazy loading
* Minimal bundle size

---

## 6.4 SEO

* Dynamic metadata per page
* OpenGraph tags
* JSON-LD schema
* Sitemap
* Robots.txt
* Blog posts SEO optimized

---

# 7. Visual Effects Requirements

### Background Effects

Use selectively:

* Subtle paper-grid background on:

  * Home hero
  * About page

Example:

* Very faint grid pattern
* Noise texture overlays
* Animated gradient orbs

DO NOT:

* Use same background on every page
* Make effects distracting

---

### 3D-Style Profile Image

Requirement:

* Profile image must NOT look like a normal rectangle

Implement:

* Soft radial mask
* Gradient feathering
* Floating effect
* Subtle parallax

Techniques:

* CSS mask-image
* Framer Motion hover
* Blob-style container

Until real image is provided:

* Use tasteful stock portrait as placeholder

---

# 8. Page-by-Page Specification

---

## 8.1 HOME PAGE

### Sections:

1. Hero
2. Featured Skills
3. Selected Experience
4. Featured Projects
5. Call to Action

---

### HERO SECTION

Content pulled from resume:

* Name
* Title
* Short bio

Design:

* Large heading:

**“AI Engineer building multilingual, ethical AI systems”**

* Animated gradient underline

* Two CTA buttons:

* “View Projects”

* “Read Blog”

Include:

* 3D-style portrait on the right
* Animated background grid

---

### Featured Skills Section

Display as animated cards:

* LLMs
* RAG
* Vision-Language Models
* Cloud & MLOps

Use icons + micro-interactions

---

### Experience Snapshot

Pull top items:

* Cohere
* Crane AI Labs
* Unify

---

## 8.2 ABOUT PAGE

Use the edited resume content:

Sections:

* Professional summary
* Experience timeline
* Education
* Awards & achievements
* Technical skills

Design:

* Vertical timeline component
* Subtle grid background
* Animated counters for:

  * Years experience
  * Projects
  * Languages

---

## 8.3 PROJECTS PAGE

Cards for:

* MindBridge
* Synthetic Pneumonia Research
* Afri-Aya
* LLM Wars

Each project page should have:

* Description
* Tech stack
* Outcomes
* Images

---

## 8.4 BLOG (Sanity Integration)

### Requirements

* Sanity Studio setup
* Post schema:

```ts
title
slug
date
author
content (portable text)
tags
coverImage
```

Features:

* Syntax highlighting
* Code blocks
* Share buttons
* Reading time
* Related posts

---

## 8.5 CONTACT PAGE

Minimal clean form:

Fields:

* Name
* Email
* Message

Integrate with:

* Email service (Resend or Formspree)

Also show:

* Social links
* Location

---

# 9. Component Architecture

Create reusable components:

```
/components
  Navbar
  Footer
  Hero
  ProjectCard
  BlogCard
  ThemeToggle
  AnimatedSection
  SkillBadge
  Timeline
  ContactForm
```

---

# 10. Animation Rules

Use Framer Motion:

* Page transitions
* Scroll reveals
* Hover micro-interactions

Keep:

* Fast
* Subtle
* Professional

No gimmicky animations.

---

# 11. Accessibility

* ARIA labels
* Keyboard navigation
* Color contrast compliance
* Reduced motion support

---

# 12. File Structure

```
app/
  page.tsx
  about/
  projects/
  blog/
  contact/
components/
lib/
styles/
sanity/
```

---

# 13. Deployment

* Target: Vercel
* Environment variables for Sanity
* Analytics: Google Analytics / Plausible

---

# 14. Uniqueness Requirements

To avoid “generic AI site syndrome”:

* Use African-inspired accent colors
* Custom animations
* Story-driven copy
* Non-standard layouts
* Mixed typography
* Creative project visuals

---

# 15. Content Source

All text for:

* About
* Projects
* Experience

Must be based on the resume information already edited.

