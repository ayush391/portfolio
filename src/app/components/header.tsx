"use client";

import { profile } from "@/content/profile";
import profileImage from "@/content/images/profile.jpg";
import { useChain, useSpringRef } from "@react-spring/web";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import SlideLeft from "./anim/slide-left-anim";
import SlideUp from "./anim/slide-up-anim";
import Trail from "./anim/trail-anim";
import { COLUMN } from "./section";
import Socials from "./socials";

export default function Header() {
  const dpRef = useSpringRef();
  const nameRef = useSpringRef();
  const bioRef = useSpringRef();
  useChain([nameRef, bioRef, dpRef], [0, 0.3, 0.8]);

  return (
    <header
      className={`${COLUMN} flex flex-col gap-6 md:flex-row md:items-center md:gap-12`}
    >
      <SlideUp animRef={dpRef}>
        <Image
          src={profileImage}
          alt={`${profile.firstName} ${profile.lastName}`}
          width={224}
          height={224}
          priority
          className="h-32 w-32 rounded-full object-cover md:h-56 md:w-56"
        />
      </SlideUp>
      <div className="flex flex-1 flex-col gap-5">
        <h1 className="font-display text-4xl leading-tight md:text-5xl">
          <Trail animRef={nameRef}>
            <span className="block">{profile.firstName} </span>
            <span className="block">{profile.lastName}</span>
          </Trail>
        </h1>
        <SlideLeft animRef={bioRef}>
          <p className="max-w-lg text-lg leading-relaxed">{profile.bio}</p>
        </SlideLeft>
        <SlideLeft animRef={bioRef}>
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
        </SlideLeft>
      </div>
    </header>
  );
}
