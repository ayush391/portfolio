"use client";

import type { Project } from "@/sanity/lib/queries";
import Link from "next/link";
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  ViewTransition,
} from "react";
import ScrollContainer from "react-indiana-drag-scroll";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Entrance from "./anim/entrance";
import HoverRise from "./anim/hover-rise-anim";
import SanityImage from "./sanity-image";
import { COLUMN, JUMP_TARGET, SectionHeading } from "./section";

/** Where the visitor left the carousel, for when they come back to this page. */
let carouselPosition = 0;

/** A carousel of covers, or on phones a list of rows that shows every project. */
export default function Projects({ projects }: { projects: Project[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    carouselPosition = el.scrollLeft;
    setEdges({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
    });
  }, []);

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = carouselPosition;
    updateEdges();
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges]);

  const scroll = (direction: 1 | -1) => {
    const el = scrollRef.current;
    const cards = el?.querySelectorAll("a");
    if (!el || !cards || cards.length < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    el.scrollBy({
      // One card plus the gap between cards.
      left:
        direction *
        (cards[1].getBoundingClientRect().left -
          cards[0].getBoundingClientRect().left),
      behavior: reduced.matches ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="projects"
      tabIndex={-1}
      className={`${JUMP_TARGET} flex flex-col gap-2`}
    >
      <div className={`${COLUMN} flex items-center justify-between`}>
        <SectionHeading>Projects</SectionHeading>
        <div className="hidden gap-2 md:flex">
          <ArrowButton
            label="Previous projects"
            disabled={edges.start}
            onClick={() => scroll(-1)}
          >
            <FaChevronLeft aria-hidden />
          </ArrowButton>
          <ArrowButton
            label="More projects"
            disabled={edges.end}
            onClick={() => scroll(1)}
          >
            <FaChevronRight aria-hidden />
          </ArrowButton>
        </div>
      </div>
      <ScrollContainer
        horizontal
        nativeMobileScroll
        innerRef={scrollRef}
        // First card lines up with the content column; the rest run off the edge.
        className="grid w-full gap-4 px-[var(--edge)] pt-3 [--edge:max(1.25rem,calc((100%_-_56rem)/2_+_1.25rem))] max-md:!overflow-visible md:flex md:cursor-grab md:gap-8 md:py-6 md:active:cursor-grabbing md:[@media(pointer:coarse)]:snap-x md:[@media(pointer:coarse)]:snap-mandatory md:[@media(pointer:coarse)]:scroll-px-[var(--edge)]"
      >
        {projects.map((project, index) => (
          <Entrance key={project.slug} delay={200 + index * 100}>
            <Link
              href={`/projects/${project.slug}`}
              draggable={false}
              className="group grid grid-cols-[4.5rem_1fr] items-center gap-x-4 rounded-xl transition-opacity active:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 md:block md:w-[300px] md:snap-start"
            >
              <HoverRise>
                <ViewTransition
                  name={`project-${project.slug}`}
                  share="project"
                  default="none"
                >
                  <SanityImage
                    image={project.cover}
                    alt=""
                    sizes="(min-width: 768px) 300px, 72px"
                    loading={index < 3 ? "eager" : "lazy"}
                    draggable={false}
                    className="h-auto w-full rounded-xl max-md:aspect-square max-md:object-cover max-md:object-top"
                  />
                </ViewTransition>
              </HoverRise>
              <div>
                <h3 className="text-lg font-extrabold group-hover:underline max-md:leading-snug md:mt-5">
                  {project.title}
                </h3>
                <p className="leading-snug text-neutral-600">
                  {project.summary}
                </p>
              </div>
            </Link>
          </Entrance>
        ))}
      </ScrollContainer>
    </section>
  );
}

function ArrowButton({
  label,
  children,
  ...props
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-900 text-white transition-opacity hover:opacity-80 active:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-25"
      {...props}
    >
      {children}
    </button>
  );
}
