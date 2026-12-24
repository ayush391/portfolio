"use client";

import { useEffect, useRef, useState } from "react";
import { COLUMN } from "./section";

const SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/** Jump links that stay at the top of the home page on phones and tablets. */
export default function SectionNav() {
  const [current, setCurrent] = useState<string>();
  const jumpedTo = useRef<string>(undefined);

  useEffect(() => {
    const update = () => {
      const top = (id = "") =>
        document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
      const { scrollHeight } = document.documentElement;
      if (window.scrollY + window.innerHeight > scrollHeight - 8) {
        // The last sections share the end of the page: trust the link tapped.
        const jumped = jumpedTo.current;
        const inView = top(jumped) >= 0 && top(jumped) < window.innerHeight;
        setCurrent(inView ? jumped : SECTIONS[SECTIONS.length - 1].id);
        return;
      }
      const line = window.innerHeight * 0.4;
      setCurrent(SECTIONS.filter(({ id }) => top(id) < line).at(-1)?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Scrolls without adding a history entry, so Back still leaves the page.
  const jump = (event: React.MouseEvent, id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    jumpedTo.current = id;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    section.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth" });
    section.focus({ preventScroll: true });
  };

  return (
    <nav
      aria-label="Sections"
      className="sticky top-0 z-10 border-b border-neutral-200 bg-white md:[@media(pointer:fine)]:hidden"
    >
      <ul className={`${COLUMN} flex !px-1`}>
        {SECTIONS.map(({ id, label }) => (
          <li key={id} className="flex-auto md:flex-none">
            <a
              href={`#${id}`}
              aria-current={current === id || undefined}
              onClick={(event) => jump(event, id)}
              className="flex h-11 min-w-[2.75rem] items-center justify-center rounded-lg px-1 font-bold text-neutral-600 decoration-blue-700 decoration-2 underline-offset-8 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700 active:opacity-60 aria-[current]:text-neutral-900 aria-[current]:underline md:px-4"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
