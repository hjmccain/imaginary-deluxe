export interface Product {
  id: string; // Stripe Product ID (e.g., prod_xxx)
  name: string;
  price: number; // Price in cents (e.g., 5000 = $50.00) - fetched from Stripe default price
  currency: string; // Currency code (e.g., "USD") - fetched from Stripe
  description?: string;
  imageUrl?: string; // Deprecated: use imageUrls instead
  imageUrls?: string[]; // Array of image URLs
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
