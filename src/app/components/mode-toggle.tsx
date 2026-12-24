/**
 * A window on the sky. The sun and the moon sit on opposite sides of a wheel behind
 * it: turning the wheel sets one and raises the other. The clicks are handled in
 * mode.ts, and the mode it shows comes from the styles, so it is right from the
 * first paint.
 */
export default function ModeToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      data-mode-toggle
      className={`sky absolute right-5 h-11 w-11 overflow-hidden rounded-full bg-job-1 active:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus [@media(scripting:none)]:hidden ${className}`}
    >
      <span className="by-day sr-only">Switch to night mode</span>
      <span className="by-night sr-only">Switch to day mode</span>
      <svg
        aria-hidden
        viewBox="0 0 44 100"
        className="sky-wheel absolute left-0 top-0 h-[100px] w-11"
      >
        <g className="fill-ink stroke-ink" strokeWidth="3.2" strokeLinecap="round">
          <circle cx="22" cy="22" r="6" stroke="none" />
          {Array.from({ length: 8 }, (_, index) => (
            <path key={index} d="M22 11.4v-1.6" transform={`rotate(${index * 45} 22 22)`} />
          ))}
        </g>
        <g className="fill-lamp" transform="rotate(180 22 50)">
          <path d="M24.6 11.2a11 11 0 1 0 8.6 15.4 9.2 9.2 0 0 1-8.6-15.4Z" />
          <circle cx="32.2" cy="14.6" r="1.7" />
          <circle cx="34.6" cy="20.4" r="1.1" />
        </g>
      </svg>
    </button>
  );
}
