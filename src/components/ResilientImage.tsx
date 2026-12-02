import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Safari Gym',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#141519] via-[#0E0F12] to-[#1A1610] border border-white/10 p-6 text-center"
      >
        <Dumbbell className="w-8 h-8 text-[#D4A853] mb-3" strokeWidth={1.5} />
        <span className="font-display text-lg uppercase tracking-wider text-[#F4F4F0]">
          {fallbackTitle}
        </span>
        <span className="text-xs text-zinc-400 mt-1">Safari Villas, Rawalpindi</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
