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
import { COLUMN, SectionHeading } from "./section";

/** Where the visitor left the carousel, for when they come back to this page. */
let carouselPosition = 0;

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
    const card = el?.querySelector("a");
    if (!el || !card) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    el.scrollBy({
      // One card plus the gap between cards.
      left: direction * (card.clientWidth + 32),
      behavior: reduced.matches ? "auto" : "smooth",
    });
  };

  return (
    <section id="projects" className="flex flex-col gap-2">
      <div className={`${COLUMN} flex items-center justify-between`}>
        <SectionHeading>Projects</SectionHeading>
        <div className="flex gap-2">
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
        className="flex w-full cursor-grab gap-5 py-6 active:cursor-grabbing md:gap-8"
        // First card lines up with the content column; the rest run off the edge.
        style={{
          paddingInline: "max(1.25rem, calc((100% - 56rem) / 2 + 1.25rem))",
        }}
      >
        {projects.map((project, index) => (
          <Entrance key={project.slug} delay={200 + index * 100}>
            <Link
              href={`/projects/${project.slug}`}
              draggable={false}
              className="group block w-60 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 md:w-[300px]"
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
                    sizes="(min-width: 768px) 300px, 240px"
                    loading={index < 3 ? "eager" : "lazy"}
                    draggable={false}
                    className="h-auto w-full rounded-xl"
                  />
                </ViewTransition>
              </HoverRise>
              <h3 className="mt-5 text-lg font-extrabold group-hover:underline">
                {project.title}
              </h3>
              <p className="leading-snug text-neutral-600">{project.summary}</p>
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
      className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-900 text-white transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-25"
      {...props}
    >
      {children}
    </button>
  );
}
