interface EastWestDividerProps {
  className?: string;
}

export function EastWestDivider({ className = 'my-10' }: EastWestDividerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-gold ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-gold-line" />
      {/* Crescent Moon (West) */}
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
        <path
          d="M15.5 4.5A7.5 7.5 0 1 0 19.5 16.5A6 6 0 1 1 15.5 4.5Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {/* Center Dot */}
      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
      {/* Tai Chi / Bagua Trigram hint (East) */}
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M12 3.5a4.25 4.25 0 0 1 0 8.5 4.25 4.25 0 0 0 0 8.5 8.5 8.5 0 0 0 0-17Z"
          fill="currentColor"
          fillOpacity="0.22"
        />
        <circle cx="12" cy="7.75" r="1.2" fill="currentColor" />
        <circle cx="12" cy="16.25" r="1.2" stroke="currentColor" strokeWidth="1.1" />
      </svg>
      <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-gold-line" />
    </div>
  );
}
