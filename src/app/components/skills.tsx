import type { Profile } from "@/sanity/lib/queries";
import { COLUMN, SectionHeading } from "./section";

interface SkillsProps {
  skills: NonNullable<Profile["skills"]>;
}

export default function Skills({ skills }: SkillsProps) {
  return (
    <section className={`${COLUMN} flex flex-col gap-8`}>
      <SectionHeading>Skills</SectionHeading>
      <dl className="grid gap-x-10 gap-y-7 md:grid-cols-2">
        {skills.map(({ group, items }) => (
          <div key={group} className="flex flex-col gap-3">
            <dt className="font-extrabold">{group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="rounded-lg bg-gray-100 px-3 py-1.5">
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
