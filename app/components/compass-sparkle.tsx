export function CompassSparkle({ className }: { className: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" className="h-full w-full">
        <path
          d="M16 1.8C17.6 10.2 21.8 14.4 30.2 16C21.8 17.6 17.6 21.8 16 30.2C14.4 21.8 10.2 17.6 1.8 16C10.2 14.4 14.4 10.2 16 1.8Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

