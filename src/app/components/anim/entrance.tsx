"use client";

import { useFirstLoad } from "./use-first-load";

interface EntranceProps extends React.PropsWithChildren {
  from?: "below" | "right";
  /** Milliseconds. */
  delay?: number;
}

/**
 * Slides its children in as the page first paints. The animation is CSS only,
 * so the content shows without waiting for JavaScript.
 */
export default function Entrance({
  from = "below",
  delay = 0,
  children,
}: EntranceProps) {
  const firstLoad = useFirstLoad();
  if (!firstLoad) return <div>{children}</div>;
  return (
    <div
      className={`entrance-from-${from}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
