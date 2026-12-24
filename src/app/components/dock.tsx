import type { SocialLink } from "@/sanity/lib/queries";
import { FaArrowRight } from "react-icons/fa";
import Socials from "./socials";

interface DockProps {
  action?: { label: string; href: string };
  links: SocialLink[];
  className?: string;
}

/**
 * The main link and the social links in one bar. The narrowest phones don't have
 * the width for the bar, so there the links go below, in the colour around them.
 */
export default function Dock({ action, links, className = "" }: DockProps) {
  return (
    <div
      data-dock
      className={`flex w-fit max-w-full flex-wrap items-center gap-x-1.5 gap-y-1 min-[350px]:flex-nowrap min-[350px]:rounded-full min-[350px]:bg-bar min-[350px]:py-1 min-[350px]:pl-1 min-[350px]:pr-2 min-[350px]:text-fg min-[350px]:shadow-bar min-[350px]:ring-1 min-[350px]:ring-bar-edge min-[350px]:ring-offset-bar ${className}`}
    >
      {action && (
        <a
          href={action.href}
          target={action.href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noreferrer"
          className="group flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-button px-3 text-sm font-extrabold text-on-button transition-opacity active:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus max-[349px]:ring-1 max-[349px]:ring-white/40"
        >
          {action.label}
          <FaArrowRight
            aria-hidden
            className="transition-transform duration-[250ms] ease-arrive group-hover:translate-x-1 motion-reduce:transition-none max-[389px]:hidden"
          />
        </a>
      )}
      <Socials links={links} />
    </div>
  );
}
