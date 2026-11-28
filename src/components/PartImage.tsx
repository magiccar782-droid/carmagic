import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface PartImageProps {
  src: string;
  alt: string;
  className?: string;
  zoomCrop?: boolean;
  priority?: boolean;
}

export function PartImage({
  src,
  alt,
  className = '',
  zoomCrop = false,
  priority = false,
}: PartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1E24] to-[#14171C] text-[#A5AAB2] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Wrench className="w-8 h-8 mb-2 text-[#A5AAB2]" strokeWidth={1.5} />
        <span className="text-xs font-medium text-[#A5AAB2] line-clamp-2 max-w-[200px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${zoomCrop ? 'scale-[1.08]' : ''} ${className}`}
    />
  );
}
