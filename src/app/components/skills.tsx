"use client";

import type { Profile, Project } from "@/sanity/lib/queries";
import { useEffect, useRef, useState } from "react";
import { HELD, useArrival } from "./anim/use-arrival";
import SanityImage from "./sanity-image";
import { COLUMN, JUMP_TARGET, SectionHeading } from "./section";

interface SkillsProps {
  skills: NonNullable<Profile["skills"]>;
  projects: Project[];
}

/** Which of the skills a project's "Built with" list names. */
function skillsUsed({ tech }: Project, skills: string[]) {
  return skills.filter((skill) =>
    tech.some(
      (name) =>
        name === skill ||
        // "Hasura GraphQL" is two skills, but "Tailwind CSS" is one, and not CSS.
        (!skills.includes(name) && ` ${name} `.includes(` ${skill} `)),
    ),
  );
}

/** How the project cards lie before they are dealt out, in degrees. */
const TILTS = [0, 7, -6, 9, -8, 5, -4];

/** The skills as plain text. Picking a project marks what was used on it. */
export default function Skills({ skills, projects }: SkillsProps) {
  const all = skills.flatMap(({ items }) => items);
  const cards = projects
    .map((project) => ({ project, used: skillsUsed(project, all) }))
    .filter(({ project, used }) => project.logo?.url && used.length > 0);

  const [picked, setPicked] = useState<string>();
  const [touched, setTouched] = useState(false);
  const preview = useRef<ReturnType<typeof setTimeout>>(undefined);
  const current = cards.find(({ project }) => project.slug === picked);

  useEffect(() => () => clearTimeout(preview.current), []);

  const scope = useArrival<HTMLElement>({
    trigger: "[data-cards]",
    build: (animate, section) => {
      const tiles = Array.from(section.querySelectorAll<HTMLElement>("[data-tile]"));
      return [
        ...tiles.map((tile, index) => {
          const x = tiles[0].offsetLeft - tile.offsetLeft;
          const y = tiles[0].offsetTop - tile.offsetTop;
          return animate(
            tile,
            {
              transform: [
                `translate(${x}px, ${y}px) rotate(${TILTS[index % TILTS.length]}deg)`,
                "none",
              ],
            },
            { ...HELD, duration: 0.9, delay: 0.08 + index * 0.035 },
          );
        }),
        ...Array.from(section.querySelectorAll("[data-rule]")).map((rule, index) =>
          animate(
            rule,
            { transform: ["scaleX(0)", "none"] },
            { ...HELD, duration: 0.9, delay: 0.15 + index * 0.11 },
          ),
        ),
      ];
    },
    // Once dealt, the first card shows what picking one does, then lets go.
    onStart: () => {
      preview.current = setTimeout(() => {
        setPicked(cards[0]?.project.slug);
        preview.current = setTimeout(() => setPicked(undefined), 1900);
      }, 950);
    },
  });

  const pick = (slug: string) => {
    clearTimeout(preview.current);
    setTouched(true);
    setPicked(slug === picked && touched ? undefined : slug);
  };

  return (
    <section
      ref={scope}
      id="skills"
      tabIndex={-1}
      className={`${COLUMN} ${JUMP_TARGET}`}
    >
      <SectionHeading>Skills</SectionHeading>
      {cards.length > 0 && (
        <div className="mb-2.5 mt-3.5 flex flex-col gap-1.5 md:mb-5 md:mt-4 md:flex-row-reverse md:items-center md:justify-between md:gap-8 [@media(scripting:none)]:hidden">
          <ul
            data-cards
            className="grid grid-cols-4 gap-[7px] min-[370px]:grid-cols-7 md:gap-2.5"
          >
            {cards.map(({ project: { slug, title, background, logo } }) => (
              <li key={slug} data-tile>
                <button
                  type="button"
                  aria-label={title}
                  title={title}
                  aria-pressed={picked === slug}
                  onClick={() => pick(slug)}
                  className={`flex h-[50px] w-full items-center justify-center rounded-[14px] transition duration-[250ms] ease-travel hover:-translate-y-1.5 active:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 motion-reduce:transition-none md:h-14 md:w-14 md:rounded-2xl ${
                    picked === slug ? "-translate-y-1.5 shadow-[0_8px_16px_#0000002e]" : ""
                  } ${picked && picked !== slug ? "opacity-50" : ""}`}
                  style={{ background }}
                >
                  <SanityImage
                    image={logo}
                    alt=""
                    sizes="30px"
                    className="h-[26px] w-[26px] object-contain md:h-[30px] md:w-[30px]"
                  />
                </button>
              </li>
            ))}
          </ul>
          <p
            aria-live={touched ? "polite" : "off"}
            className="leading-snug text-neutral-600 md:text-lg"
          >
            {current
              ? `What I used on ${current.project.title}.`
              : "Pick a project to see what I used on it."}
          </p>
        </div>
      )}
      <dl>
        {skills.map(({ group, items }) => (
          <div
            key={group}
            className="relative py-2.5 md:grid md:grid-cols-[200px_1fr] md:gap-10 md:py-[1.125rem]"
          >
            <dt className="text-[0.9375rem] leading-snug text-neutral-600 md:pt-[0.5625rem] md:text-[1.0625rem]">
              <span
                data-rule
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left bg-neutral-200"
              />
              {group}
            </dt>
            <dd>
              <ul className="-mx-[7px] flex flex-wrap gap-x-0.5 md:gap-x-2.5">
                {items.map((item) => {
                  const order = current?.used.indexOf(item) ?? -1;
                  return (
                    <li
                      key={item}
                      className={`skill text-lg font-extrabold md:text-2xl ${
                        order >= 0 ? "skill-used" : current ? "text-[#737373]" : ""
                      }`}
                      style={
                        order >= 0
                          ? ({
                              "--mark": current?.project.background,
                              "--on-mark": current?.project.foreground,
                              "--i": order,
                            } as React.CSSProperties)
                          : undefined
                      }
                    >
                      {item}
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
