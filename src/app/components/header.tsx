"use client";

import type { Profile, SocialLink } from "@/sanity/lib/queries";
import Image from "next/image";
import { useFirstLoad } from "./anim/use-first-load";
import Dock from "./dock";
import ModeToggle from "./mode-toggle";
import { COLUMN, JUMP_TARGET } from "./section";

interface HeaderProps {
  profile: Profile;
  socials: SocialLink[];
}

export default function Header({ profile, socials }: HeaderProps) {
  // The styles for these are in globals.css, so they start with the first paint.
  const firstLoad = useFirstLoad();
  const arrive = (name: string) => (firstLoad ? `arrive-${name}` : "");

  return (
    <header
      id="about"
      tabIndex={-1}
      // The section nav returns to the very top of the page, margin included.
      className={`${COLUMN} ${JUMP_TARGET} relative grid scroll-mt-16 grid-cols-[116px_1fr] items-end gap-x-[1.125rem] gap-y-4 md:grid-cols-[250px_1fr] md:items-center md:gap-x-12`}
    >
      {/* In the free corner above the name, the one place with room on every screen. */}
      <ModeToggle className={`-top-2.5 md:top-5 ${arrive("sky")}`} />
      {profile.image && (
        <div
          className={`h-[132px] overflow-hidden rounded-3xl md:row-span-3 md:h-[310px] md:rounded-[2rem] ${arrive("portrait")}`}
        >
          <Image
            src={profile.image}
            alt={`${profile.firstName} ${profile.lastName}`}
            width={310}
            height={310}
            sizes="(min-width: 768px) 310px, 132px"
            priority
            className="h-full w-full object-cover object-[46%_0]"
          />
        </div>
      )}
      <h1 className="font-display text-[clamp(1.8125rem,10.6vw,2.6875rem)] leading-[1.12] md:self-end md:text-[4rem]">
        {[`${profile.firstName} `, profile.lastName].map((name, index) => (
          // The padding keeps descenders inside the edge the name rises from.
          <span key={name} className="-mb-2 -mr-1.5 block overflow-clip pb-2 pr-1.5">
            <span
              className={`block ${arrive("name")}`}
              style={{ animationDelay: `${60 + index * 90}ms` }}
            >
              {name}
            </span>
          </span>
        ))}
      </h1>
      <p
        className={`col-span-2 text-lg leading-relaxed md:col-span-1 md:col-start-2 md:max-w-lg ${arrive("bio")}`}
      >
        {profile.bio}
      </p>
      <Dock
        action={
          profile.resumeUrl
            ? { label: "View my resume", href: profile.resumeUrl }
            : undefined
        }
        links={socials}
        className={`col-span-2 md:col-span-1 md:col-start-2 md:mt-1.5 md:self-start ${arrive("dock")}`}
      />
    </header>
  );
}
