import matter from "gray-matter";
import { JournalItem, EventItem, Product } from "../types";

// Feature flag: set to true to use serverless functions, false for client-side imports
const USE_SERVERLESS = import.meta.env.VITE_USE_SERVERLESS === "true";

// Dynamically import all product JSON files (client-side only)
const productModules = !USE_SERVERLESS
  ? import.meta.glob("../content/shop/prod_*.json", { eager: true })
  : {};
// Dynamically import all event JSON files (client-side only)
const eventModules = !USE_SERVERLESS
  ? import.meta.glob("../content/events/evt_*.json", { eager: true })
  : {};
// Dynamically import all journal files (markdown and JSON)
const journalModules = import.meta.glob("../content/journal/*.{md,json}", {
  eager: true,
  query: "?raw",
  import: "default",
});

// --- Journal Loader ---
export const getJournalItems = (): JournalItem[] => {
  const items: JournalItem[] = [];

  for (const path in journalModules) {
    const content = journalModules[path] as string;
    // Extract filename from path (e.g., "../content/journal/23-10-01.md" -> "23-10-01")
    const filename = path.split("/").pop() || "";
    const id = filename.replace(/\.(md|json)$/, "");

    if (filename.endsWith(".md")) {
      const parsed = matter(content);

      items.push({
        id,
        title: parsed.data.title || "Untitled",
        type: "markdown",
        size: parsed.data.size || "small",
        image: parsed.data.image,
        date: parsed.data.date,
        content: parsed.content, // The markdown body
        mediaType: "text",
      });
    } else if (filename.endsWith(".json")) {
      // JSON file
      const parsed = JSON.parse(content);
      items.push({
        id,
        title: parsed.title,
        type: "json",
        size: parsed.size || "small",
        image: parsed.image,
        date: parsed.date,
        content: parsed.content, // The text description
        mediaType: parsed.mediaType || "image",
        images: parsed.images,
      });
    }
  }

  // Sort by date (newest first)
  return items.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });
};

export const getJournalItemById = (id: string): JournalItem | undefined => {
  const items = getJournalItems();
  return items.find((item) => item.id === id);
};

// --- Shop Loader ---
export const getProducts = async (): Promise<Product[]> => {
  console.log("running");

  // Always fetch from serverless function to get Stripe pricing
  // This ensures prices are always up-to-date with Stripe
  const response = await fetch("/.netlify/functions/get-products-with-prices");
  console.log({ response });

  if (!response.ok) {
    // Fallback to local products if Stripe fetch fails
    console.warn(
      "Failed to fetch products with Stripe prices, using local data"
    );
    if (!USE_SERVERLESS) {
      const products: Product[] = [];
      for (const path in productModules) {
        const module = productModules[path] as any;
        products.push(module.default || module);
      }
      return products;
    }
    throw new Error("Failed to fetch products");
  }

  return await response.json();
};

// --- Events Loader ---
export const getEvents = async (): Promise<{
  upcoming: EventItem[];
  past: EventItem[];
}> => {
  if (USE_SERVERLESS) {
    // Fetch from serverless function
    const response = await fetch("/.netlify/functions/get-events");
    if (!response.ok) throw new Error("Failed to fetch events");
    return await response.json();
  } else {
    // Client-side import
    const allEvents: EventItem[] = [];

    for (const path in eventModules) {
      const module = eventModules[path] as any;
      allEvents.push(module.default || module);
    }

    const now = new Date();

    const upcoming = allEvents
      .filter((e) => new Date(e.date) >= now)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const past = allEvents
      .filter((e) => new Date(e.date) < now)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return { upcoming, past };
  }
};
