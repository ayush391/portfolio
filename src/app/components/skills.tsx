import type { Profile } from "@/sanity/lib/queries";
import { COLUMN, JUMP_TARGET, SectionHeading } from "./section";

interface SkillsProps {
  skills: NonNullable<Profile["skills"]>;
}

export default function Skills({ skills }: SkillsProps) {
  return (
    <section
      id="skills"
      tabIndex={-1}
      className={`${COLUMN} ${JUMP_TARGET} flex flex-col gap-5 md:gap-8`}
    >
      <SectionHeading>Skills</SectionHeading>
      <dl className="grid gap-x-10 gap-y-5 md:gap-y-7 md:grid-cols-2">
        {skills.map(({ group, items }) => (
          <div key={group} className="flex flex-col gap-2 md:gap-3">
            <dt className="font-extrabold">{group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5 md:gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg bg-gray-100 px-2.5 py-1 text-sm md:px-3 md:py-1.5 md:text-base"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
