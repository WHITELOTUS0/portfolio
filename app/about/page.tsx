import { Metadata } from 'next';
import { AboutContent } from './AboutContent';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Glorry Sibomana - AI Engineer specializing in multilingual AI and responsible machine learning. Experience spans large language models, vision-language systems, and AI for social impact.',
};

export default function AboutPage() {
  return <AboutContent />;
}
