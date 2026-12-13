import { useState } from 'react';
import { Camera } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-video',
  fallbackTitle = 'Weave Kiran Inspection Visual',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClassName} w-full bg-slate-900 border border-slate-700 flex flex-col items-center justify-center p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <Camera className="w-8 h-8 text-sky-500 mb-3" strokeWidth={1.5} />
        <p className="font-display text-sm font-semibold text-white">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-slate-400 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClassName} w-full overflow-hidden bg-slate-900`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
