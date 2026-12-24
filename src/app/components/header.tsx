"use client";

import { profile } from "@/content/profile";
import profileImage from "@/content/images/profile.jpg";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import Entrance from "./anim/entrance";
import { COLUMN } from "./section";
import Socials from "./socials";

export default function Header() {
  return (
    <header
      className={`${COLUMN} flex flex-col gap-6 md:flex-row md:items-center md:gap-12`}
    >
      <Entrance delay={800}>
        <Image
          src={profileImage}
          alt={`${profile.firstName} ${profile.lastName}`}
          width={224}
          height={224}
          priority
          className="h-32 w-32 rounded-full object-cover md:h-56 md:w-56"
        />
      </Entrance>
      <div className="flex flex-1 flex-col gap-5">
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
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href={profile.resume}
              target="_blank"
              className="flex w-fit items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 font-bold text-white transition-colors hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              View my resume
              <FaArrowRight aria-hidden />
            </a>
            <Socials />
          </div>
        </Entrance>
      </div>
    </header>
  );
}
