import React, { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  priority?: boolean;
}

/**
 * Optimized image component with lazy loading and blur placeholder
 * Uses Netlify Image CDN for automatic optimization when deployed
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  aspectRatio = '1/1',
  priority = false,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Convert Netlify Image CDN URL for optimized delivery
  const getOptimizedUrl = (url: string, width: number = 800) => {
    // If deployed on Netlify, use their image CDN
    // Format: /.netlify/images?url={url}&w={width}&fm=webp
    if (process.env.NODE_ENV === 'production' && !url.startsWith('data:')) {
      return `/.netlify/images?url=${encodeURIComponent(url)}&w=${width}&fm=webp&q=80`;
    }
    return url;
  };

  return (
    <div
      className={`relative overflow-hidden bg-zinc-100 ${className}`}
      style={{ aspectRatio }}
    >
      {/* Blur placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 animate-pulse bg-zinc-200" />
      )}

      {/* Actual image */}
      <img
        src={getOptimizedUrl(src)}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={() => setIsLoaded(true)}
        // Responsive images with srcset
        srcSet={`
          ${getOptimizedUrl(src, 400)} 400w,
          ${getOptimizedUrl(src, 800)} 800w,
          ${getOptimizedUrl(src, 1200)} 1200w
        `}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
    </div>
  );
};
