"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { useFirstLoad } from "./anim/use-first-load";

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
  const firstLoad = useFirstLoad();
  const marker = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);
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
      // On the way to a section, the marker is already there.
      if (jumping.current) return;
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
      if (!jumping.current) return;
      jumping.current = false;
      update();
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

  // The marker slides to the section in view, and follows the links as they resize.
  useLayoutEffect(() => {
    const place = () => {
      const mark = marker.current;
      const link = mark?.parentElement?.querySelector<HTMLElement>("[aria-current]");
      if (!mark) return;
      // The first time, it is just there. It only slides between sections.
      mark.style.transition = placed.current ? "" : "none";
      mark.style.opacity = link ? "1" : "0";
      if (!link) return;
      mark.style.width = `${link.offsetWidth}px`;
      mark.style.transform = `translateX(${link.offsetLeft}px)`;
      mark.getBoundingClientRect();
      placed.current = true;
    };
    place();
    const resized = new ResizeObserver(place);
    if (marker.current?.parentElement) resized.observe(marker.current.parentElement);
    return () => resized.disconnect();
  }, [current]);

  // Scrolls without adding a history entry, so Back still leaves the page.
  const jump = (event: React.MouseEvent, id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    jumpedTo.current = id;
    setCurrent(id);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const y = window.scrollY;
    // Without a scroll there is no end of one to wait for.
    jumping.current = !reduced.matches;
    section.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth" });
    setTimeout(() => {
      if (window.scrollY === y) jumping.current = false;
    }, 300);
    section.focus({ preventScroll: true });
  };

  return (
    <nav
      aria-label="Sections"
      className={`pointer-events-none fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-10 flex justify-center [view-transition-name:section-nav] transition-[transform,opacity] duration-300 ease-out focus-within:!translate-y-0 focus-within:!opacity-100 motion-reduce:transition-none md:[@media(pointer:fine)]:hidden ${
        tucked ? "translate-y-20 opacity-0" : ""
      }`}
    >
      <ul
        className={`pointer-events-auto relative flex rounded-full bg-bar p-1 shadow-[0_4px_20px_#00000033] ring-1 ring-bar-edge ring-offset-bar ${firstLoad ? "arrive-nav" : ""}`}
      >
        <span
          ref={marker}
          aria-hidden
          className="absolute bottom-1 left-0 top-1 rounded-full bg-button opacity-0 transition-[transform,width,opacity] duration-[400ms] ease-travel motion-reduce:transition-none"
        />
        {SECTIONS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={current === id || undefined}
              onClick={(event) => jump(event, id)}
              className={`relative flex h-11 items-center rounded-full text-xs font-bold text-muted transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus active:opacity-60 min-[360px]:text-sm ${
                id === "about" && photo
                  ? "group w-11 justify-center"
                  : "px-1.5 aria-[current]:text-on-button min-[360px]:px-2 min-[390px]:px-2.5 min-[430px]:px-3"
              }`}
            >
              {id === "about" && photo ? (
                <Image
                  src={photo}
                  alt={`About ${name}`}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full object-cover"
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
