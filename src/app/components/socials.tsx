"use client";

import { profile } from "@/content/profile";
import { FaCode, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const LINKS = [
  { label: "GitHub", href: profile.github, Icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedin },
  { label: "Email", href: `mailto:${profile.email}`, Icon: FaEnvelope },
  { label: "LeetCode", href: profile.leetcode, Icon: FaCode },
];

export default function Socials() {
  return (
    <ul className="-mx-2.5 flex gap-1">
      {LINKS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={label}
            title={label}
            className="flex h-11 w-11 items-center justify-center rounded-full text-2xl transition-colors hover:bg-neutral-900 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-current"
          >
            <Icon aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
