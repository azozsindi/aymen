import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'مجوهرات أيمن رزق',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#121216] text-[#A6A095] p-8 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-4 text-[#C8A86B]/70"
        >
          <path
            d="M18 3L31 18L18 33L5 18L18 3Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M18 9L25 18L18 27L11 18L18 9Z"
            stroke="currentColor"
            strokeWidth="0.75"
          />
        </svg>
        <span className="font-display text-lg text-[#F4F1EA]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
