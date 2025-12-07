import React, { useEffect, useState } from "react";
import { getEvents } from "../lib/contentLoader";
import { EventItem } from "../types";

const Events: React.FC = () => {
  const [upcoming, setUpcoming] = useState<EventItem[]>([]);
  const [past, setPast] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const data = await getEvents();
        setUpcoming(data.upcoming);
        setPast(data.past);
      } catch (error) {
        console.error("Failed to load events:", error);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date
      .toLocaleDateString("en-US", { month: "short", day: "numeric" })
      .toUpperCase();
  };

  const EventCard = ({ event }: { event: any }) => (
    <div className="group flex flex-col md:flex-row border-b border-zinc-100 py-8 last:border-0 hover:bg-zinc-50/50 transition-colors">
      <div className="md:w-32 flex-shrink-0 mb-4 md:mb-0">
        <span className="font-mono text-sm text-zinc-500 block">
          {formatDate(event.date)}
        </span>
      </div>

      <div className="flex-grow md:pr-8">
        <h3 className="text-xl font-medium text-zinc-900 group-hover:text-zinc-600 transition-colors">
          {event.title}
        </h3>
        <p className="text-zinc-500 mt-2 text-sm leading-relaxed max-w-lg">
          {event.description}
        </p>
        <p className="text-zinc-400 text-xs mt-3 uppercase tracking-wider">
          {event.location}
        </p>
      </div>

      <div className="mt-6 md:mt-0 flex-shrink-0 w-full md:w-48">
        {event.imageUrl && (
          <div className="aspect-[4/3] bg-zinc-100 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
            <img
              src={event.imageUrl}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="animate-pulse">
          <div className="h-8 bg-zinc-100 w-48 mb-12"></div>
          <div className="space-y-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-zinc-100"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-3xl font-bold mb-12 text-zinc-900 tracking-tight">
        Upcoming
      </h2>

      <div className="mb-20">
        {upcoming.length > 0 ? (
          upcoming.map((event) => <EventCard key={event.id} event={event} />)
        ) : (
          <p className="text-zinc-400 text-sm italic">
            No upcoming events scheduled.
          </p>
        )}
      </div>

      {past.length > 0 && (
        <details className="group">
          <summary className="flex items-center cursor-pointer list-none">
            <h2 className="text-xl font-bold text-zinc-400 group-open:text-zinc-900 transition-colors">
              Past Events
            </h2>
            <span className="ml-4 text-zinc-300 text-sm group-open:rotate-180 transition-transform duration-300">
              ▼
            </span>
          </summary>
          <div className="mt-8 pt-8 border-t border-zinc-100 animate-in slide-in-from-top-4 duration-300 opacity-70">
            {past.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </details>
      )}
    </div>
  );
};

export default Events;
