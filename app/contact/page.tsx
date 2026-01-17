import { Metadata } from 'next';
import { ContactContent } from './ContactContent';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Glorry Sibomana. Let\'s discuss AI projects, collaborations, or opportunities.',
};

export default function ContactPage() {
  return <ContactContent />;
}
