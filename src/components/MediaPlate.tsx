import { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  accentHex?: string;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  accentHex = '#B7C4FF',
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="w-full h-full relative overflow-hidden flex items-center justify-center bg-light-surface-container-high dark:bg-dark-surface-container-high"
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at 75% 25%, ${accentHex} 0%, transparent 58%)`,
          }}
        />
        <svg
          className="w-16 h-16 opacity-35 text-light-on-surface-variant dark:text-dark-on-surface-variant"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <rect x="10" y="10" width="44" height="44" stroke="currentColor" strokeWidth="1" />
          <circle cx="32" cy="32" r="14" stroke={accentHex} strokeWidth="1.2" />
          <line x1="10" y1="54" x2="54" y2="10" stroke="currentColor" strokeWidth="0.8" />
        </svg>
        {fallbackLabel && (
          <span className="absolute bottom-3 left-3 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

interface EditorialPlateProps {
  label: string;
  accentHex: string;
  subtitle?: string;
}

export function EditorialPlate({ label, accentHex, subtitle }: EditorialPlateProps) {
  return (
    <div className="relative w-full h-full bg-light-surface-container-high dark:bg-dark-surface-container-high flex flex-col items-center justify-center overflow-hidden p-gutter-md select-none">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          background: `radial-gradient(circle at 80% 20%, ${accentHex} 0%, transparent 62%)`,
        }}
      />
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07] dark:opacity-[0.1]"
        viewBox="0 0 400 225"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line x1="0" y1="112.5" x2="400" y2="112.5" stroke="currentColor" strokeWidth="1" />
        <line x1="200" y1="0" x2="200" y2="225" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="112.5" r="56" stroke={accentHex} strokeWidth="1" fill="none" />
      </svg>
      <span className="relative font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tracking-wider uppercase text-center">
        {label}
      </span>
      {subtitle && (
        <span className="relative mt-1 font-display italic text-body-md text-light-on-surface-variant/80 dark:text-dark-on-surface-variant/80 text-center">
          {subtitle}
        </span>
      )}
    </div>
  );
}
