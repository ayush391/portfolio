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
    <ul className="-mx-2.5 flex gap-1">
      {links.map(({ _id, label, href }) => {
        const Icon = ICONS[label.toLowerCase()] ?? FaLink;
        return (
          <li key={_id}>
            <a
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="flex h-11 w-11 items-center justify-center rounded-full text-2xl transition-colors hover:bg-neutral-900 hover:text-white active:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-current"
            >
              <Icon aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
