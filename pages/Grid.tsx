import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { getGridItems } from "../lib/contentLoader";

const Grid: React.FC = () => {
  const items = useMemo(() => getGridItems(), []);

  console.log(items);

  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="sr-only">The Grid</h2>
      {/* Masonry-style grid with CSS columns */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {items.map((item) => (
          <Link
            to={`/grid/${item.id}`}
            key={item.id}
            className="break-inside-avoid block mb-6 group max-w-[400px] mx-auto">
            <div className="bg-zinc-50 border border-zinc-100 transition-all duration-300 hover:shadow-lg overflow-hidden">
              {item.image ? (
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="w-full aspect-[4/3] flex flex-col p-6 justify-between hover:bg-zinc-100 transition-colors">
                  <div className="text-xs font-mono text-zinc-400">
                    {item.date instanceof Date
                      ? item.date.toLocaleDateString()
                      : item.date}
                  </div>
                  <div className="w-8 h-px bg-zinc-300 group-hover:w-full transition-all duration-300" />
                </div>
              )}
              <div className="p-4 bg-white">
                <div className="text-xs font-mono text-zinc-400 mb-1">
                  {item.date instanceof Date
                    ? item.date.toLocaleDateString()
                    : item.date}
                </div>
                <h3 className="text-sm font-medium text-zinc-900 leading-snug">
                  {item.title}
                </h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Grid;
