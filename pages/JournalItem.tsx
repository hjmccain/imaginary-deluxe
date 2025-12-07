import React, { useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getJournalItems } from "../lib/contentLoader";

const JournalItem: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const items = useMemo(() => getJournalItems(), []);

  // Guard against undefined id
  if (!id) {
    return null;
  }

  const currentIndex = items.findIndex((item) => item.id === id);
  const item = items[currentIndex];

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <p className="text-zinc-500 mb-4">Item not found.</p>
        <Link to="/journal" className="text-black underline">
          Back to Journal
        </Link>
      </div>
    );
  }

  const prevItem = currentIndex > 0 ? items[currentIndex - 1] : null;
  const nextItem =
    currentIndex < items.length - 1 ? items[currentIndex + 1] : null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Nav Controls */}
      <div className="flex justify-between items-center mb-12 text-sm font-medium">
        <Link
          to="/journal"
          className="text-zinc-400 hover:text-black transition-colors">
          &larr; Journal
        </Link>
        <div className="flex space-x-6">
          <button
            onClick={() => prevItem && navigate(`/journal/${prevItem.id}`)}
            disabled={!prevItem}
            className={`transition-colors ${
              prevItem
                ? "hover:text-black cursor-pointer"
                : "text-zinc-300 cursor-not-allowed"
            }`}>
            Previous
          </button>
          <span className="text-zinc-200">|</span>
          <button
            onClick={() => nextItem && navigate(`/journal/${nextItem.id}`)}
            disabled={!nextItem}
            className={`transition-colors ${
              nextItem
                ? "hover:text-black cursor-pointer"
                : "text-zinc-300 cursor-not-allowed"
            }`}>
            Next
          </button>
        </div>
      </div>

      <article className="animate-in fade-in duration-500">
        <header className="mb-8">
          <div className="text-xs font-mono text-zinc-400 mb-2 uppercase tracking-widest">
            {item.date instanceof Date
              ? item.date.toLocaleDateString()
              : item.date}{" "}
            • {item.type}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900">
            {item.title}
          </h1>
        </header>

        {item.image && (
          <div className="aspect-video w-full bg-zinc-100 mb-10 overflow-hidden">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="prose prose-zinc prose-lg mx-auto">
          {/* Simple markdown rendering (replace with proper MD renderer in prod) */}
          <div className="whitespace-pre-line text-zinc-600 leading-relaxed">
            {item.content}
          </div>
        </div>

        {/* Images array display - single column */}
        {item.images && item.images.length > 0 && (
          <div className="flex flex-col gap-6 mt-10">
            {item.images.map((imageArray, idx) => {
              const imgSrc = imageArray[0];
              const caption = imageArray[1];
              return (
                <div key={idx} className="flex flex-col">
                  <img
                    src={imgSrc}
                    alt={caption || `Image ${idx + 1}`}
                    className="w-full h-auto object-cover"
                  />
                  {caption && (
                    <p className="text-sm text-zinc-600 mt-3 font-canela-light-italic">
                      {caption}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </article>
    </div>
  );
};

export default JournalItem;
