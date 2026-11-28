interface CarMagicLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function CarMagicLogo({ showWordmark = true, size = 'md' }: CarMagicLogoProps) {
  const iconDims =
    size === 'lg' ? 'w-10 h-10' : size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const textSize =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={`${iconDims} shrink-0`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" fill="#14171C" />
        <rect x="1.25" y="1.25" width="61.5" height="61.5" rx="12.75" stroke="#292E36" strokeWidth="2.5" />
        <path
          d="M45.5 21.2C42.3 17.4 37.5 15 32 15C22.0589 15 14 23.0589 14 33C14 42.9411 22.0589 51 32 51C37.6 51 42.5 48.5 45.7 44.5L40.2 39.8C38.2 42.3 35.3 43.8 32 43.8C26.0353 43.8 21.2 38.9647 21.2 33C21.2 27.0353 26.0353 22.2 32 22.2C35.2 22.2 38.1 23.6 40 25.9L45.5 21.2Z"
          fill="#FFFFFF"
        />
        <path
          d="M32 25.5C27.8579 25.5 24.5 28.8579 24.5 33C24.5 37.1421 27.8579 40.5 32 40.5C33.8 40.5 35.4 39.85 36.7 38.8L34.3 36.1C33.65 36.6 32.85 36.9 32 36.9C29.8461 36.9 28.1 35.1539 28.1 33C28.1 30.8461 29.8461 29.1 32 29.1C32.85 29.1 33.65 29.4 34.3 29.9L36.7 27.2C35.4 26.15 33.8 25.5 32 25.5Z"
          fill="#E32636"
        />
        <path d="M40.5 30.8H51L48.6 35.2H40.5V30.8Z" fill="#E32636" />
      </svg>

      {showWordmark && (
        <span className={`font-display ${textSize} font-extrabold tracking-tight text-white`}>
          Car<span className="text-[#E32636]">Magic</span>
        </span>
      )}
    </span>
  );
}
