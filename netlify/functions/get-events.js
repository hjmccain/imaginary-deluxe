import { readdir, readFile } from 'fs/promises';
import { join } from 'path';

export async function handler(event, context) {
  try {
    // Path to events directory
    const eventsDir = join(process.cwd(), 'content', 'events');

    // Read all files in the events directory
    const files = await readdir(eventsDir);
    const eventFiles = files.filter(file => file.startsWith('evt_') && file.endsWith('.json'));

    // Load all events
    const allEvents = await Promise.all(
      eventFiles.map(async (file) => {
        const filePath = join(eventsDir, file);
        const content = await readFile(filePath, 'utf-8');
        return JSON.parse(content);
      })
    );

    // Sort events into upcoming and past
    const now = new Date();
    const upcoming = allEvents
      .filter(e => new Date(e.date) >= now)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const past = allEvents
      .filter(e => new Date(e.date) < now)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=300, s-maxage=600',
      },
      body: JSON.stringify({ upcoming, past }),
    };
  } catch (error) {
    console.error('Error loading events:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to fetch events', message: error.message }),
    };
  }
}
