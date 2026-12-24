"use client";

import type { Job } from "@/sanity/lib/queries";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import SlideUp from "./anim/slide-up-anim";
import SanityImage from "./sanity-image";
import { COLUMN, JUMP_TARGET, SectionHeading } from "./section";

/** Jobs opened on a phone, for when the visitor comes back to this page. */
const openJobs = new Set<string>();

// Closed on phones only, and never when there is no JavaScript to open it.
const HIDDEN_LIST = "hidden md:flex [@media(scripting:none)]:flex";
const HIDDEN_ITEM =
  "hidden md:list-item [@media(scripting:none)]:list-item";

export default function Experience({ jobs }: { jobs: Job[] }) {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className={`${COLUMN} ${JUMP_TARGET} flex flex-col gap-5 md:gap-8`}
    >
      <SectionHeading>Experience</SectionHeading>
      <ol className="flex flex-col gap-3 md:gap-5">
        {jobs.map((job, index) => (
          <li key={job._id}>
            <SlideUp>
              <JobCard job={job} preview={index === 0 ? 2 : 0} />
            </SlideUp>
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
  const more = points.length - preview;
  const listId = `points-${_id}`;

  const toggle = () => {
    if (open) openJobs.delete(_id);
    else openJobs.add(_id);
    setOpen(!open);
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
      className={`text-sm transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
    />
  );

  return (
    <article className="relative grid grid-cols-[auto_1fr_auto] items-center gap-x-3 rounded-xl bg-gray-100 px-4 py-3 md:flex md:items-start md:gap-7 md:p-7">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center md:h-12 md:w-12">
        <SanityImage
          image={logo}
          alt=""
          sizes="48px"
          className="max-h-10 w-auto md:max-h-12"
        />
      </div>
      <div className="contents md:flex md:flex-1 md:flex-col md:gap-3">
        <div className="flex flex-col justify-between gap-x-6 md:flex-row md:items-baseline">
          <h3 className="text-lg font-extrabold max-md:leading-snug">
            {role},{" "}
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="relative z-[1] py-2.5 underline decoration-neutral-400 underline-offset-4 hover:decoration-current active:opacity-60"
              >
                {company}
              </a>
            ) : (
              company
            )}
          </h3>
          <p className="shrink-0 text-neutral-600">{period}</p>
        </div>
        {preview === 0 && more > 0 && (
          <button
            {...button}
            aria-label={`${role}, ${company}: details`}
            // While closed, the whole card opens it.
            className={`-mr-2 flex h-11 w-11 items-center justify-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 active:opacity-60 md:hidden ${
              open ? "" : "after:absolute after:inset-0"
            }`}
          >
            {chevron}
          </button>
        )}
        <ul
          id={listId}
          className={`col-span-3 ml-4 list-disc flex-col gap-1.5 leading-relaxed marker:text-neutral-400 max-md:mt-3 ${
            open || preview > 0 ? "flex" : HIDDEN_LIST
          }`}
        >
          {points.map((point, index) => (
            <li
              key={point}
              className={open || index < preview || preview === 0 ? "" : HIDDEN_ITEM}
            >
              {point}
            </li>
          ))}
        </ul>
        {preview > 0 && more > 0 && (
          <button
            {...button}
            className="col-span-3 -mb-2 ml-4 flex h-11 w-fit items-center gap-2 rounded-lg font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 active:opacity-60 md:hidden"
          >
            {open ? "Show less" : `Show ${more} more`}
            {chevron}
          </button>
        )}
      </div>
    </article>
  );
}
