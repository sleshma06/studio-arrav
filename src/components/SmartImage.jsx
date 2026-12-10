import { useState } from "react";

// Image with a graceful fallback. If the file is missing or fails to load,
// we show a quiet stone-coloured block with the alt text instead of a
// broken-image icon. Remove this once all your images are in /public.
export default function SmartImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-stone p-6 text-center ${className}`}
      >
        <span className="meta text-charcoal/60">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
