"use client";

import type { SocialLink } from "@/sanity/lib/queries";
import {
  FaCode,
  FaEnvelope,
  FaGithub,
  FaLink,
  FaLinkedin,
} from "react-icons/fa";

const ICONS: Record<string, typeof FaLink> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
  leetcode: FaCode,
};

export default function Socials({ links }: { links: SocialLink[] }) {
  return (
    <ul className="flex max-[349px]:-ml-2.5">
      {links.map(({ _id, label, href }, index) => {
        const Icon = ICONS[label.toLowerCase()] ?? FaLink;
        return (
          <li key={_id} style={{ "--i": index } as React.CSSProperties}>
            <a
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="flex h-11 w-11 items-center justify-center rounded-full text-xl transition-transform duration-[250ms] ease-arrive hover:-translate-y-[3px] active:opacity-60 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-current"
            >
              <Icon aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
