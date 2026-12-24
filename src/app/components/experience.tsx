"use client";

import type { Job } from "@/sanity/lib/queries";
import SlideUp from "./anim/slide-up-anim";
import SanityImage from "./sanity-image";
import { COLUMN, SectionHeading } from "./section";

export default function Experience({ jobs }: { jobs: Job[] }) {
  return (
    <section className={`${COLUMN} flex flex-col gap-8`}>
      <SectionHeading>Experience</SectionHeading>
      <ol className="flex flex-col gap-5">
        {jobs.map((job) => (
          <li key={job._id}>
            <SlideUp>
              <JobCard {...job} />
            </SlideUp>
          </li>
        ))}
      </ol>
    </section>
  );
}

function JobCard({ role, company, href, logo, period, points }: Job) {
  return (
    <article className="flex flex-col gap-4 rounded-xl bg-gray-100 p-5 md:flex-row md:gap-7 md:p-7">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center">
        <SanityImage
          image={logo}
          alt=""
          sizes="48px"
          className="max-h-12 w-auto"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex flex-col justify-between gap-x-6 md:flex-row md:items-baseline">
          <h3 className="text-lg font-extrabold">
            {role},{" "}
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-neutral-400 underline-offset-4 hover:decoration-current"
              >
                {company}
              </a>
            ) : (
              company
            )}
          </h3>
          <p className="shrink-0 text-neutral-600">{period}</p>
        </div>
        <ul className="ml-4 flex list-disc flex-col gap-1.5 leading-relaxed marker:text-neutral-400">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
