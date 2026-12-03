import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface CafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export default function CafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: CafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F5EFE3] via-[#FFF8EC] to-[#E9DFCE] text-[#123B75] p-6 text-center ${className}`}
      >
        <Coffee className="w-8 h-8 text-[#795548] mb-2 stroke-[1.5]" aria-hidden="true" />
        <span className="font-display text-sm font-medium text-[#09274F] max-w-[16rem] line-clamp-2">
          {alt}
        </span>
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
