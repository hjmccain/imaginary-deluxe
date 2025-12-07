import matter from "gray-matter";
import { GridItem, EventItem, Product, AboutContent } from "../types";
import aboutData from "../content/about.json";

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
// Dynamically import all grid files (markdown and JSON)
const gridModules = import.meta.glob("../content/grid/*.{md,json}", {
  eager: true,
  query: "?raw",
  import: "default",
});

// --- Grid Loader ---
export const getGridItems = (): GridItem[] => {
  const items: GridItem[] = [];

  for (const path in gridModules) {
    const content = gridModules[path] as string;
    // Extract filename from path (e.g., "../content/grid/23-10-01.md" -> "23-10-01")
    const filename = path.split("/").pop() || "";
    const id = filename.replace(/\.(md|json)$/, "");

    if (filename.endsWith(".md")) {
      const parsed = matter(content);
      console.log(parsed);

      items.push({
        id,
        title: parsed.data.title || "Untitled",
        type: "markdown",
        size: parsed.data.size || "small",
        image: parsed.data.image,
        date: parsed.data.date,
        content: parsed.content, // The markdown body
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

export const getGridItemById = (id: string): GridItem | undefined => {
  const items = getGridItems();
  return items.find((item) => item.id === id);
};

// --- Shop Loader ---
export const getProducts = async (): Promise<Product[]> => {
  if (USE_SERVERLESS) {
    // Fetch from serverless function
    const response = await fetch("/.netlify/functions/get-products");
    if (!response.ok) throw new Error("Failed to fetch products");
    return await response.json();
  } else {
    // Client-side import
    const products: Product[] = [];
    for (const path in productModules) {
      const module = productModules[path] as any;
      products.push(module.default || module);
    }
    return products;
  }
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

// --- About Loader ---
export const getAboutContent = (): AboutContent => {
  return aboutData;
};
