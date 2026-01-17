import { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { postsQuery, categoriesQuery } from '@/sanity/lib/queries';
import { BlogContent } from './BlogContent';
import { Post, Category } from '@/lib/types/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Thoughts on AI, machine learning, multilingual systems, and building technology for social impact. Written by Glorry Sibomana.',
};

export const revalidate = 60;

async function getPosts(): Promise<Post[]> {
  try {
    return await client.fetch(postsQuery);
  } catch {
    return [];
  }
}

async function getCategories(): Promise<Category[]> {
  try {
    return await client.fetch(categoriesQuery);
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);

  return <BlogContent posts={posts} categories={categories} />;
}
