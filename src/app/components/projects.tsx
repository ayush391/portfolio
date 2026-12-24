"use client";

import type { Project } from "@/sanity/lib/queries";
import Link from "next/link";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import ScrollContainer from "react-indiana-drag-scroll";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { HELD, useArrival } from "./anim/use-arrival";
import { useFirstLoad } from "./anim/use-first-load";
import ProjectArt from "./project-art";
import { PROJECT_LOGO, PROJECT_PART, ProjectPart, ProjectSurface } from "./project-parts";
import SanityImage from "./sanity-image";
import { COLUMN, JUMP_TARGET, SectionHeading } from "./section";

/** On phones, the next card covers the bottom of this one. */
const OVERLAPPED = {
  card: "max-md:-mb-6",
  // Only the part in view moves, so it never passes over the next card.
  surface: "max-md:bottom-6 max-md:rounded-b-none",
};

/** Where the visitor left the carousel, for when they come back to this page. */
let carouselPosition = 0;

/**
 * A carousel of covers. On phones, a stack of overlapping cards in each project's
 * colours, so all of them show at once: the first with its artwork, the rest as
 * strips. The coloured part of a card is what grows into the project's page.
 */
export default function Projects({ projects }: { projects: Project[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const firstLoad = useFirstLoad();
  // On phones the stack is closed up until the visitor reaches it.
  const scope = useArrival<HTMLElement>({
    trigger: "[data-card]:nth-child(2)",
    build: (animate, section) => {
      if (window.matchMedia("(min-width: 768px)").matches) return [];
      return Array.from(section.querySelectorAll<HTMLElement>("[data-card]"))
        .slice(1)
        .flatMap((card, index) => [
          animate(
            card,
            { transform: [`translateY(${(index + 1) * -42}px)`, "none"] },
            { ...HELD, duration: 1, delay: index * 0.03 },
          ),
          animate(
            card.querySelectorAll("[data-logo]"),
            { transform: ["rotate(-24deg) scale(0.6)", "none"] },
            { ...HELD, duration: 0.9, delay: 0.12 + index * 0.045 },
          ),
        ]);
    },
  });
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
    const cards = el?.querySelectorAll<HTMLElement>("[data-card]");
    if (!el || !cards || cards.length < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    el.scrollBy({
      // One card plus the gap between cards.
      left: direction * (cards[1].offsetLeft - cards[0].offsetLeft),
      behavior: reduced.matches ? "auto" : "smooth",
    });
  };

  return (
    <section
      ref={scope}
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
        className={`grid w-full px-[var(--edge)] pt-3 [--edge:max(1.25rem,calc((100%_-_56rem)/2_+_1.25rem))] max-md:!overflow-visible md:flex md:cursor-grab md:gap-8 md:py-6 md:active:cursor-grabbing md:[@media(pointer:coarse)]:snap-x md:[@media(pointer:coarse)]:snap-mandatory md:[@media(pointer:coarse)]:scroll-px-[var(--edge)] ${firstLoad ? "arrive-cards" : ""}`}
      >
        {projects.map((project, index) => (
          <div
            key={project.slug}
            data-card
            // The first cover lies on top of the ones dealt from under it.
            className={firstLoad ? "arrive-card relative md:z-[var(--z)]" : ""}
            style={
              { "--i": index, "--z": projects.length - index } as React.CSSProperties
            }
          >
            <Link
              href={`/projects/${project.slug}`}
              draggable={false}
              style={
                {
                  "--card": project.background,
                  "--on-card": project.foreground,
                } as React.CSSProperties
              }
              className={`group relative block rounded-3xl [-webkit-tap-highlight-color:transparent] focus-visible:outline focus-visible:outline-2 max-md:text-[color:var(--on-card)] max-md:shadow-[0_-6px_20px_#00000024] max-md:[background:var(--card)] max-md:transition-transform max-md:active:-translate-y-1.5 max-md:focus-visible:-outline-offset-8 max-md:focus-visible:outline-[color:var(--on-card)] md:w-[300px] md:snap-start md:focus-visible:outline-offset-4 md:focus-visible:outline-blue-700 ${
                index < projects.length - 1 ? OVERLAPPED.card : ""
              }`}
            >
              <div
                className={`rounded-[inherit] transition duration-[400ms] ease-arrive max-md:absolute max-md:inset-0 md:group-hover:-translate-y-2.5 md:group-hover:shadow-[0_18px_30px_#00000026] motion-reduce:transition-none ${
                  index < projects.length - 1 ? OVERLAPPED.surface : ""
                }`}
              >
                <ProjectSurface project={project} on="card">
                  <div className="max-md:relative max-md:h-full max-md:overflow-hidden max-md:rounded-[inherit] max-md:[background:var(--card)]">
                    <ProjectArt
                      project={project}
                      onPhones={index === 0}
                      loading={index < 3 ? "eager" : "lazy"}
                    />
                  </div>
                </ProjectSurface>
              </div>
              <div
                className={`max-md:relative max-md:flex max-md:items-start max-md:gap-4 max-md:px-5 max-md:pt-[1.125rem] ${
                  index === 0
                    ? "max-md:pb-[65%]"
                    : index < projects.length - 1
                      ? "max-md:min-h-[7.25rem] max-md:pb-[2.375rem]"
                      : "max-md:pb-6"
                }`}
              >
                <div className="max-md:flex-1">
                  <ProjectPart slug={project.slug} part="title">
                    <h3
                      className={`${PROJECT_PART} font-display leading-tight group-hover:underline md:mt-5 md:font-sans md:text-lg md:font-extrabold md:leading-7 ${
                        index === 0 ? "text-[1.6875rem]" : "text-xl"
                      }`}
                    >
                      {project.title}
                    </h3>
                  </ProjectPart>
                  <ProjectPart slug={project.slug} part="detail">
                    <p
                      className={`${PROJECT_PART} leading-snug max-md:mt-1 md:text-neutral-600`}
                    >
                      {project.summary}
                    </p>
                  </ProjectPart>
                </div>
                {project.logo && (
                  <ProjectPart slug={project.slug} part="logo">
                    <div data-logo className={`${PROJECT_PART} ${PROJECT_LOGO}`}>
                      <SanityImage
                        image={project.logo}
                        alt=""
                        sizes="48px"
                        draggable={false}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </ProjectPart>
                )}
              </div>
            </Link>
          </div>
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
