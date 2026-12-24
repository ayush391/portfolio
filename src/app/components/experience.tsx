"use client";

import type { Job } from "@/sanity/lib/queries";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { HELD, useArrival } from "./anim/use-arrival";
import SanityImage from "./sanity-image";
import { COLUMN, JUMP_TARGET, SectionHeading } from "./section";

/** Jobs opened on a phone, for when the visitor comes back to this page. */
const openJobs = new Set<string>();

/** One blue, closer to the page the further back the job is. Set in globals.css. */
const TINTS = [1, 2, 3, 4].map((tint) => `var(--job-${tint})`);

/** A stack like the projects', quieter: the next card covers the end of this one. */
export default function Experience({ jobs }: { jobs: Job[] }) {
  const scope = useArrival<HTMLElement>({
    trigger: "li",
    build: (animate, section) => {
      const step = window.matchMedia("(min-width: 768px)").matches ? 90 : 56;
      return Array.from(section.querySelectorAll<HTMLElement>("[data-job]")).flatMap(
        (card, index) => [
          animate(
            card,
            { transform: [`translateY(${-index * step}px)`, "none"] },
            { ...HELD, duration: 1, delay: index * 0.04 },
          ),
          animate(
            card.querySelectorAll("[data-logo]"),
            { transform: ["rotate(-24deg) scale(0.6)", "none"] },
            { ...HELD, duration: 0.9, delay: 0.1 + index * 0.07 },
          ),
        ],
      );
    },
  });

  return (
    <section
      ref={scope}
      id="experience"
      tabIndex={-1}
      className={`${COLUMN} ${JUMP_TARGET} flex flex-col gap-4 md:gap-7`}
    >
      <SectionHeading>Experience</SectionHeading>
      <ol>
        {jobs.map((job, index) => (
          <li
            key={job._id}
            data-job
            className="group/job relative -mb-6 rounded-t-3xl shadow-job last:mb-0 last:rounded-b-3xl"
            style={{ background: TINTS[Math.min(index, TINTS.length - 1)] }}
          >
            <JobCard job={job} preview={index === 0 ? 2 : 0} />
          </li>
        ))}
      </ol>
    </section>
  );
}

interface JobCardProps {
  job: Job;
  /** How many points a phone shows before the job is opened. Wider screens show all. */
  preview: number;
}

function JobCard({ job, preview }: JobCardProps) {
  const { _id, role, company, href, logo, period, points } = job;
  const [open, setOpen] = useState(() => openJobs.has(_id));
  // The points of a job left open are already there when the visitor returns.
  const [toggled, setToggled] = useState(false);
  const more = points.length - preview;
  const listId = `points-${_id}`;

  const toggle = () => {
    if (open) openJobs.delete(_id);
    else openJobs.add(_id);
    setOpen(!open);
    setToggled(true);
  };
  const button = {
    type: "button",
    "aria-expanded": open,
    "aria-controls": listId,
    onClick: toggle,
  } as const;
  const chevron = (
    <FaChevronDown
      aria-hidden
      className={`text-[0.8125rem] transition-transform duration-[400ms] ease-travel motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
    />
  );

  return (
    <article className="px-5 pb-6 text-job group-last/job:pb-0 md:grid md:grid-cols-[304px_1fr] md:gap-x-8 md:px-8 md:pb-12 md:pt-7 md:group-last/job:pb-7">
      <div className="relative flex items-start gap-3 py-4 md:gap-3.5 md:py-0">
        <div className="min-w-0 flex-1">
          <h3 className="text-balance font-display text-lg leading-tight md:text-xl">
            {role}
          </h3>
          <p className="mt-0.5 text-[0.9375rem] leading-snug md:mt-1.5 md:text-base">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="relative z-[1] py-3 underline decoration-job-link decoration-1 underline-offset-4 hover:decoration-current active:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
              >
                {company}
              </a>
            ) : (
              company
            )}
            ,{" "}
            <span className="whitespace-nowrap">
              {period}
              {preview === 0 && more > 0 && (
                <button
                  {...button}
                  aria-label={`${role}, ${company}: details`}
                  // The whole top of the card opens and closes it.
                  className="-my-3 -ml-1.5 -mr-4 inline-flex h-11 w-11 items-center justify-center rounded-full align-middle after:absolute after:inset-0 active:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-focus md:hidden [@media(scripting:none)]:hidden"
                >
                  {chevron}
                </button>
              )}
            </span>
          </p>
        </div>
        <div
          data-logo
          className="logo-plate flex h-10 w-10 shrink-0 items-start justify-end md:order-first md:justify-start"
        >
          <SanityImage
            image={logo}
            alt=""
            sizes="40px"
            className="h-full w-full object-contain"
          />
        </div>
      </div>
      <div>
        {preview > 0 && <Points points={points.slice(0, preview)} first />}
        <div id={listId} className="fold" data-open={open} data-toggled={toggled}>
          <div>
            <Points
              points={points.slice(preview)}
              first={preview === 0}
              className={preview === 0 ? "max-md:pb-3" : ""}
            />
          </div>
        </div>
        {preview > 0 && more > 0 && (
          <button
            {...button}
            className="flex h-12 w-full items-center gap-2 border-t border-job-line font-extrabold active:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus md:hidden [@media(scripting:none)]:hidden"
          >
            {open ? "Show less" : `Show ${more} more`}
            {chevron}
          </button>
        )}
      </div>
    </article>
  );
}

interface PointsProps {
  points: string[];
  /** Beside the job's title on wider screens, so without the line above it there. */
  first: boolean;
  className?: string;
}

function Points({ points, first, className = "" }: PointsProps) {
  return (
    <ul className={className}>
      {points.map((point, index) => (
        <li
          key={point}
          className={`border-t border-job-line py-[0.6875rem] leading-normal md:py-2.5 ${
            first ? "md:first:border-0 md:first:pt-0" : ""
          }`}
          style={{ "--i": index } as React.CSSProperties}
        >
          {point}
        </li>
      ))}
    </ul>
  );
}
