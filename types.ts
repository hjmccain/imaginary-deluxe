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

export interface JournalItem {
  id: string;
  title: string;
  type: "markdown" | "json";
  size: "small" | "medium" | "large"; // Controls journal span
  content: string; // Markdown body or JSON description
  mediaType: "text" | "image" | "event";
  image?: string;
  date?: string;
  images?: Array<Array<string>>;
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
