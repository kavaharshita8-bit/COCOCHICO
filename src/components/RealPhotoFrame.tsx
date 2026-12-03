import { useEffect, useRef, useState } from 'react';
import { Camera, Upload } from 'lucide-react';
import { RealPhotoKey, REAL_PHOTO_SLOTS } from '../data/realMedia';

interface RealPhotoFrameProps {
  photoKey: RealPhotoKey;
  overrideSrc?: string;
  onUploadOverride?: (key: RealPhotoKey, objectUrl: string) => void;
  alt?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  showUploadControl?: boolean;
  darkSurface?: boolean;
}

export default function RealPhotoFrame({
  photoKey,
  overrideSrc,
  onUploadOverride,
  alt,
  className = '',
  loading = 'lazy',
  showUploadControl = true,
  darkSurface = false,
}: RealPhotoFrameProps) {
  const slot = REAL_PHOTO_SLOTS[photoKey];
  const activeSrc = overrideSrc ?? slot.src;
  const [imageError, setImageError] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setImageError(false);
  }, [activeSrc]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onUploadOverride) return;
    const url = URL.createObjectURL(file);
    onUploadOverride(photoKey, url);
  };

  if (!imageError) {
    return (
      <img
        src={activeSrc}
        alt={alt ?? `${slot.title} — ${slot.caption}`}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className={className}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt ?? slot.title}
      className={`relative flex flex-col items-center justify-center p-6 text-center overflow-hidden ${
        darkSurface
          ? 'bg-gradient-to-br from-[#09274F] via-[#123B75] to-[#1D1510] text-[#FFF8EC]'
          : 'bg-gradient-to-br from-[#F5EFE3] via-[#FFF8EC] to-[#E6D9C3] text-[#09274F]'
      } ${className}`}
    >
      {/* Warm architectural light glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(212,175,104,0.22),transparent_60%)] pointer-events-none"
      />

      <div className="relative z-10 max-w-sm flex flex-col items-center">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 border ${
            darkSurface
              ? 'bg-white/10 border-[#D4AF68]/40 text-[#D4AF68]'
              : 'bg-white border-[#123B75]/20 text-[#123B75]'
          }`}
        >
          <Camera className="w-5 h-5" aria-hidden="true" />
        </div>

        <p
          className={`text-[11px] font-semibold tracking-[0.16em] uppercase ${
            darkSurface ? 'text-[#D4AF68]' : 'text-[#795548]'
          }`}
        >
          {slot.badgeText}
        </p>

        <h4 className="mt-1 font-display text-lg sm:text-xl font-semibold uppercase tracking-wide">
          {slot.title}
        </h4>

        <p
          className={`mt-1.5 text-xs leading-relaxed ${
            darkSurface ? 'text-[#FFF8EC]/80' : 'text-[#30231C]/75'
          }`}
        >
          Add your real photograph at{' '}
          <code className="font-mono text-[11px] underline decoration-dotted">
            {slot.filenameHint}
          </code>
        </p>

        {showUploadControl && onUploadOverride && (
          <>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label={`Upload preview photo for ${slot.title}`}
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.click();
              }}
              className={`mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                darkSurface
                  ? 'bg-[#FFF8EC] text-[#09274F] hover:bg-white'
                  : 'bg-[#123B75] text-white hover:bg-[#09274F]'
              }`}
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Load Real Photo</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
