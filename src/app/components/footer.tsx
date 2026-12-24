"use client";

import type { Profile, SocialLink } from "@/sanity/lib/queries";
import { HELD, useArrival } from "./anim/use-arrival";
import Dock from "./dock";
import { COLUMN, JUMP_TARGET } from "./section";

interface FooterProps {
  location: Profile["location"];
  socials: SocialLink[];
}

export default function Footer({ location, socials }: FooterProps) {
  const email = socials.find(({ href }) => href.startsWith("mailto:"))?.href;
  const scope = useArrival<HTMLElement>({
    trigger: "[data-card]",
    // The end of the page can't be scrolled any higher than this.
    from: 4,
    build: (animate, footer) => [
      animate(
        "[data-card]",
        { transform: ["translateY(70px) scale(0.94)", "none"] },
        { ...HELD, duration: 1 },
      ),
      ...Array.from(footer.querySelectorAll("[data-dock] li")).map(
        (icon, index) =>
          animate(
            icon,
            {
              opacity: [0, 1],
              transform: ["translateX(-22px) scale(0.5)", "none"],
            },
            { ...HELD, duration: 0.6, delay: 0.39 + index * 0.06 },
          ),
      ),
      // The bar opens from its main link, on screens wide enough to have a bar.
      ...(window.matchMedia("(min-width: 350px)").matches
        ? [
            animate(
              "[data-dock]",
              {
                clipPath: [
                  "inset(-30px calc(100% - 10.25rem) -30px -30px round 99px)",
                  "inset(-30px round 99px)",
                ],
              },
              { ...HELD, duration: 0.75, delay: 0.26 },
            ),
          ]
        : []),
    ],
  });

  return (
    <footer
      ref={scope}
      id="contact"
      tabIndex={-1}
      className={`${COLUMN} ${JUMP_TARGET} pb-20 md:pb-16 md:[@media(pointer:coarse)]:pb-24`}
    >
      <div
        data-card
        className="grid gap-3 rounded-3xl bg-contact p-5 text-white shadow-rim md:grid-cols-[1fr_auto] md:items-center md:gap-x-8 md:gap-y-2 md:rounded-[2rem] md:px-12 md:py-11"
      >
        <h2 className="font-display text-2xl md:text-[2rem]">Get in touch</h2>
        {email && (
          <a
            href={email}
            className="-my-2.5 flex min-h-[44px] w-fit items-center text-[min(1.125rem,4.9vw)] underline decoration-white/45 decoration-1 underline-offset-4 transition-colors hover:decoration-current active:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-current md:text-xl"
          >
            {email.replace("mailto:", "")}
          </a>
        )}
        <Dock
          action={email ? { label: "Send an email", href: email } : undefined}
          links={socials.filter(({ href }) => href !== email)}
          className="md:col-start-2 md:row-span-3 md:row-start-1"
        />
        <p className="text-[0.9375rem] text-ink-soft">{location}</p>
      </div>
    </footer>
  );
}
