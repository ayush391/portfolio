"use client";

import type { Profile, SocialLink } from "@/sanity/lib/queries";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import Entrance from "./anim/entrance";
import { COLUMN, JUMP_TARGET } from "./section";
import Socials from "./socials";

interface HeaderProps {
  profile: Profile;
  socials: SocialLink[];
}

export default function Header({ profile, socials }: HeaderProps) {
  return (
    <header
      id="about"
      tabIndex={-1}
      // The section nav returns to the very top of the page, margin included.
      className={`${COLUMN} ${JUMP_TARGET} scroll-mt-16 grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-5 md:flex md:gap-12`}
    >
      <Entrance delay={800}>
        {profile.image && (
          <Image
            src={profile.image}
            alt={`${profile.firstName} ${profile.lastName}`}
            width={224}
            height={224}
            sizes="(min-width: 768px) 224px, 96px"
            priority
            className="h-24 w-24 rounded-full object-cover md:h-56 md:w-56"
          />
        )}
      </Entrance>
      {/* On phones the name sits beside the photo, and the rest goes below both. */}
      <div className="contents md:flex md:flex-1 md:flex-col md:gap-5 [&>div]:col-span-2">
        <h1 className="font-display text-4xl leading-tight md:text-5xl">
          <Entrance>
            <span className="block">{profile.firstName} </span>
          </Entrance>
          <Entrance delay={100}>
            <span className="block">{profile.lastName}</span>
          </Entrance>
        </h1>
        <Entrance from="right" delay={300}>
          <p className="max-w-lg text-lg leading-relaxed">{profile.bio}</p>
        </Entrance>
        <Entrance from="right" delay={300}>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 md:gap-y-5">
            <a
              href={profile.resumeUrl}
              target="_blank"
              className="flex w-fit items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 font-bold text-white transition-colors hover:bg-blue-800 active:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              View my resume
              <FaArrowRight aria-hidden />
            </a>
            <Socials links={socials} />
          </div>
        </Entrance>
      </div>
    </header>
  );
}
