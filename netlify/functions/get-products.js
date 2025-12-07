import { readdir, readFile } from 'fs/promises';
import { join } from 'path';

export async function handler(event, context) {
  try {
    // Path to products directory
    const productsDir = join(process.cwd(), 'content', 'shop');

    // Read all files in the products directory
    const files = await readdir(productsDir);
    const productFiles = files.filter(file => file.startsWith('prod_') && file.endsWith('.json'));

    // Load all products
    const products = await Promise.all(
      productFiles.map(async (file) => {
        const filePath = join(productsDir, file);
        const content = await readFile(filePath, 'utf-8');
        return JSON.parse(content);
      })
    );

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=300, s-maxage=600',
      },
      body: JSON.stringify(products),
    };
  } catch (error) {
    console.error('Error loading products:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to fetch products', message: error.message }),
    };
  }
}
