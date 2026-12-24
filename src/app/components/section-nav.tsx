"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

interface SectionNavProps {
  name: string;
  /** Stands for the top of the page: the intro and the social links. */
  photo: string | null;
}

/**
 * Jump links in thumb reach on phones and tablets. They tuck away while the
 * visitor reads down the page, and return as soon as they scroll up.
 */
export default function SectionNav({ name, photo }: SectionNavProps) {
  const [current, setCurrent] = useState<string>();
  const [tucked, setTucked] = useState(false);
  const jumpedTo = useRef<string>(undefined);
  const jumping = useRef(false);
  const lastY = useRef(0);

  useEffect(() => {
    const update = () => {
      const top = (id = "") =>
        document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
      const { scrollHeight } = document.documentElement;
      const y = window.scrollY;
      const atEnd = y + window.innerHeight > scrollHeight - 8;
      // Small moves are a resting thumb, not a change of direction.
      if (atEnd || Math.abs(y - lastY.current) > 6) {
        setTucked(!atEnd && !jumping.current && y > lastY.current && y > 80);
        lastY.current = y;
      }
      if (atEnd) {
        // The last sections share the end of the page: trust the link tapped.
        const jumped = jumpedTo.current;
        const inView = top(jumped) >= 0 && top(jumped) < window.innerHeight;
        setCurrent(inView ? jumped : SECTIONS[SECTIONS.length - 1].id);
        return;
      }
      const line = window.innerHeight * 0.4;
      setCurrent(SECTIONS.filter(({ id }) => top(id) < line).at(-1)?.id);
    };
    // Ends a jump, however it ended; a swipe during one takes over.
    const endJump = () => {
      jumping.current = false;
    };
    lastY.current = window.scrollY;
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("scrollend", endJump);
    window.addEventListener("touchstart", endJump, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("scrollend", endJump);
      window.removeEventListener("touchstart", endJump);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Scrolls without adding a history entry, so Back still leaves the page.
  const jump = (event: React.MouseEvent, id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    jumpedTo.current = id;
    jumping.current = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    section.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth" });
    section.focus({ preventScroll: true });
  };

  return (
    <nav
      aria-label="Sections"
      className={`pointer-events-none fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-10 flex justify-center [view-transition-name:section-nav] transition-[transform,opacity] duration-300 ease-out focus-within:!translate-y-0 focus-within:!opacity-100 motion-reduce:transition-none md:[@media(pointer:fine)]:hidden ${
        tucked ? "translate-y-20 opacity-0" : ""
      }`}
    >
      <ul className="pointer-events-auto flex rounded-full bg-white p-1 shadow-[0_4px_20px_#00000033] ring-1 ring-black/5">
        {SECTIONS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={current === id || undefined}
              onClick={(event) => jump(event, id)}
              className={`flex h-11 items-center rounded-full text-xs font-bold text-neutral-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700 active:opacity-60 min-[360px]:text-sm ${
                id === "about" && photo
                  ? "group w-11 justify-center"
                  : "px-1.5 aria-[current]:bg-neutral-900 aria-[current]:text-white min-[360px]:px-2 min-[390px]:px-2.5 min-[430px]:px-3"
              }`}
            >
              {id === "about" && photo ? (
                <Image
                  src={photo}
                  alt={`About ${name}`}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full object-cover ring-neutral-900 ring-offset-2 group-aria-[current]:ring-2"
                />
              ) : (
                label
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
