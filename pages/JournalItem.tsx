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

  // Function to capitalize text based on rules
  const processTextContent = (text: string, mediaType: string): string => {
    if (mediaType !== "text") {
      return text;
    }

    // Split text into sentences (by period, exclamation, question mark followed by space or end)
    const sentenceRegex = /([^.!?]*[.!?]+)\s*/g;
    const sentences: string[] = [];
    let match;
    let lastIndex = 0;

    while ((match = sentenceRegex.exec(text)) !== null) {
      sentences.push(match[0]);
      lastIndex = match.index + match[0].length;
    }

    // Add any remaining text after the last sentence
    if (lastIndex < text.length) {
      sentences.push(text.substring(lastIndex));
    }

    if (sentences.length === 0) {
      // No sentences found, just capitalize first 8 words
      return capitalizeFirstNWords(text, 8);
    }

    // Get first sentence
    const firstSentence = sentences[0].trim();

    // Count words in first sentence
    const firstSentenceWords = firstSentence
      .split(/\s+/)
      .filter((word) => word.length > 0);
    const firstSentenceWordCount = firstSentenceWords.length;

    // Check if first sentence is between 5-12 words
    if (firstSentenceWordCount >= 5 && firstSentenceWordCount <= 12) {
      // Capitalize entire first sentence
      const capitalizedFirstSentence = firstSentence.toUpperCase();
      const restOfText = sentences.slice(1).join("");
      return (
        capitalizedFirstSentence + (restOfText ? " " + restOfText : restOfText)
      );
    } else {
      // Capitalize first 8 words of entire text
      return capitalizeFirstNWords(text, 8);
    }
  };

  // Helper function to capitalize first N words
  const capitalizeFirstNWords = (text: string, n: number): string => {
    const words = text.split(/(\s+)/);
    let wordCount = 0;
    let result = "";

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      // Check if it's a word (not just whitespace)
      if (word.trim().length > 0) {
        wordCount++;
        if (wordCount <= n) {
          result += word.toUpperCase();
        } else {
          result += word;
        }
      } else {
        result += word; // Preserve whitespace
      }
    }

    return result;
  };

  const processedContent = useMemo(() => {
    return processTextContent(item.content, item.mediaType);
  }, [item.content, item.mediaType]);

  // Render for text mediaType - two column layout
  if (item.mediaType === "text") {
    return (
      <div className="min-h-screen font-canela-light">
        {/* Nav Controls */}
        <div className="flex justify-between items-center px-4 sm:px-6 lg:px-8 py-8 text-sm font-medium font-canela-light-italic">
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

        <article className="flex flex-col lg:flex-row animate-in fade-in duration-500">
          {/* Left Column - Image */}
          <div className="lg:w-1/2 lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden">
            {item.image && (
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Right Column - Text Content */}
          <div className="lg:w-1/2 px-4 sm:px-6 lg:px-12 py-8 lg:py-12">
            <header className="mb-8">
              <div className="text-xs font-mono text-zinc-400 mb-4 uppercase tracking-widest">
                {item.date instanceof Date
                  ? item.date.toLocaleDateString()
                  : item.date}
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 mb-8">
                {item.title}
              </h1>
            </header>

            <div className="prose prose-lg text-black">
              <div className="whitespace-pre-line text-zinc-600 leading-relaxed">
                {processedContent}
              </div>
            </div>

            {/* Images array display - single column */}
            {item.images && item.images.length > 0 && (
              <div className="flex flex-col gap-6 mt-8">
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
          </div>
        </article>
      </div>
    );
  }

  // Render for other mediaTypes - center aligned layout
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-canela-light">
      {/* Nav Controls */}
      <div className="flex justify-between items-center mb-12 text-sm font-medium font-canela-light-italic">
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
        <header className="mb-8 text-center">
          <div className="text-xs font-mono text-zinc-400 mb-2 uppercase tracking-widest">
            {item.date instanceof Date
              ? item.date.toLocaleDateString()
              : item.date}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900">
            {item.title}
          </h1>
        </header>

        {/* Center aligned images */}
        {item.image && (
          <div className="mb-8 flex justify-center">
            <img
              src={item.image}
              alt={item.title}
              className="max-w-full h-auto object-cover"
            />
          </div>
        )}

        {/* Images array display - center aligned */}
        {item.images && item.images.length > 0 && (
          <div className="flex flex-col gap-6 items-center">
            {item.images.map((imageArray, idx) => {
              const imgSrc = imageArray[0];
              const caption = imageArray[1];
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center max-w-full">
                  <img
                    src={imgSrc}
                    alt={caption || `Image ${idx + 1}`}
                    className="max-w-full h-auto object-cover"
                  />
                  {caption && (
                    <p className="text-sm text-zinc-600 mt-3 font-canela-light-italic text-center">
                      {caption}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {item.content && (
          <div className="prose prose-lg mx-auto mb-8 text-black mt-8">
            <div className="whitespace-pre-line text-zinc-600 leading-relaxed">
              {item.content}
            </div>
          </div>
        )}
      </article>
    </div>
  );
};

export default JournalItem;
