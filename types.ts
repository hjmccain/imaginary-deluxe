export interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  description?: string;
  imageUrl?: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface GridItem {
  id: string;
  title: string;
  type: 'markdown' | 'json';
  size: 'small' | 'medium' | 'large'; // Controls grid span
  content: string; // Markdown body or JSON description
  image?: string;
  date?: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string; // ISO date string YYYY-MM-DD
  description: string;
  location: string;
  imageUrl?: string;
}

export interface AboutContent {
  title: string;
  intro: string;
  paragraphs: string[];
  links: { label: string; url: string }[];
}
