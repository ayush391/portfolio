"use client";

import { experience, type Job } from "@/content/profile";
import Image from "next/image";
import SlideUp from "./anim/slide-up-anim";
import { COLUMN, SectionHeading } from "./section";

export default function Experience() {
  return (
    <section className={`${COLUMN} flex flex-col gap-8`}>
      <SectionHeading>Experience</SectionHeading>
      <ol className="flex flex-col gap-5">
        {experience.map((job) => (
          <li key={`${job.company} ${job.period}`}>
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
        {logo ? (
          <Image src={logo} alt="" className="max-h-12 w-auto" />
        ) : (
          <span
            aria-hidden
            className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-900 font-display text-sm text-white"
          >
            JK
          </span>
        )}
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
