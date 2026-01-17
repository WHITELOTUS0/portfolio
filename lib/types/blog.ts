import { PortableTextBlock } from '@portabletext/types';

export interface Author {
  name: string;
  image?: {
    asset: {
      _ref: string;
    };
  };
  bio?: string;
}

export interface Category {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  description?: string;
}

export interface Post {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  excerpt?: string;
  publishedAt: string;
  readingTime?: number;
  mainImage?: {
    asset: {
      _ref: string;
    };
    alt?: string;
  };
  body?: PortableTextBlock[];
  categories?: Category[];
  author?: Author;
  relatedPosts?: Post[];
}
