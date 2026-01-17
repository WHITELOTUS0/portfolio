import { Metadata } from 'next';
import { ProjectsContent } from './ProjectsContent';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore AI and machine learning projects by Glorry Sibomana, including multilingual AI systems, medical imaging research, and full-stack applications.',
};

export default function ProjectsPage() {
  return <ProjectsContent />;
}
