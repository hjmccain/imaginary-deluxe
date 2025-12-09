import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getJournalItems } from "../lib/contentLoader";

export const truncate = (str, maxLength) => {
  if (str.length <= maxLength) return str;

  // Initial slice
  let end = maxLength;

  // Move forward until we hit a space or the end
  while (end < str.length && str[end] !== " ") {
    end++;
  }

  return str.slice(0, end) + "…";
};

const getColor = () => {
  const colors = {
    chartreause: "#E0FF4F",
    brown: "#8B6220",
    red: "#FF1B1C",
  };

  const values = Object.values(colors);
  const randomValue = values[Math.floor(Math.random() * values.length)];
  return randomValue;
};

const Journal: React.FC = () => {
  const allItems = useMemo(() => getJournalItems(), []);
  const [filter, setFilter] = useState<"TEXT" | "IMAGE" | "EVENT" | "NOTHING">(
    "NOTHING"
  );

  console.log({ filter });

  // Filter items based on selected filter
  const items = useMemo(() => {
    if (filter === "NOTHING") {
      return allItems;
    }
    return allItems.filter((item) => {
      if (filter === "TEXT") {
        return item.mediaType === "text";
      }
      if (filter === "IMAGE") {
        return item.mediaType === "image";
      }
      if (filter === "EVENT") {
        return item.mediaType === "event";
      }
      return true;
    });
  }, [allItems, filter]);

  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-12 font-canela-light-italic">
      <h2 className="sr-only">The Journal</h2>

      {/* Filter Buttons */}
      <div className="flex gap-4 mb-8 justify-center sm:justify-start">
        <p className="text-sm font-canela-light-italic">View...</p>
        <button
          onClick={() => setFilter("TEXT")}
          className={`text-sm font-canela-light-italic transition-colors ${
            filter === "TEXT"
              ? "text-black border-b-2 border-black"
              : "text-zinc-500 hover:text-zinc-700 border-b-2 border-transparent"
          }`}>
          WRITING
        </button>
        <button
          onClick={() => setFilter("IMAGE")}
          className={`text-sm font-canela-light-italic transition-colors ${
            filter === "IMAGE"
              ? "text-black border-b-2 border-black"
              : "text-zinc-500 hover:text-zinc-700 border-b-2 border-transparent"
          }`}>
          OTHER
        </button>
        <button
          onClick={() => setFilter("EVENT")}
          className={`text-sm font-canela-light-italic transition-colors ${
            filter === "EVENT"
              ? "text-black border-b-2 border-black"
              : "text-zinc-500 hover:text-zinc-700 border-b-2 border-transparent"
          }`}>
          EVENTS
        </button>
        <button
          onClick={() => setFilter("NOTHING")}
          className={`text-sm font-canela-light-italic transition-colors ${
            filter === "NOTHING"
              ? "text-black border-b-2 border-black"
              : "text-zinc-500 hover:text-zinc-700 border-b-2 border-transparent"
          }`}>
          ALL
        </button>
      </div>

      {/* Masonry-style journal with CSS columns */}
      <div className="columns-1 sm:columns-2 lg:columns-3 2xl:columns-4 gap-2">
        {items.map((item) => {
          return (
            <Link
              to={`/journal/${item.id}`}
              key={item.id}
              className="break-inside-avoid block group mx-auto mb-2">
              <div className="overflow-hidden">
                {item.image ? (
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                ) : (
                  <div
                    style={{ backgroundColor: getColor() }}
                    className={`w-full aspect-4/3 flex flex-col p-6 justify-between`}>
                    <div className="text-xs font-mono text-gray-900">
                      {item.content ? truncate(item.content, 80) : "..."}
                    </div>
                  </div>
                )}
                <div className="bg-white">
                  <h3 className="text-md text-zinc-900 leading-snug">
                    {item.title && item.title.toUpperCase()}
                  </h3>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Journal;
