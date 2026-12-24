import type { Profile, SocialLink } from "@/sanity/lib/queries";
import { COLUMN, JUMP_TARGET } from "./section";
import Socials from "./socials";

interface FooterProps {
  location: Profile["location"];
  socials: SocialLink[];
}

export default function Footer({ location, socials }: FooterProps) {
  const email = socials.find(({ href }) => href.startsWith("mailto:"))?.href;
  return (
    <footer
      id="contact"
      tabIndex={-1}
      className={`${JUMP_TARGET} bg-black text-white`}
    >
      <div className={`${COLUMN} flex flex-col gap-4 pb-20 pt-10 md:gap-6 md:py-12 md:[@media(pointer:coarse)]:pb-24`}>
        <h2 className="font-display text-2xl">Get in touch</h2>
        {email && (
          <a
            href={email}
            className="-my-2 w-fit break-all py-2 text-lg underline decoration-neutral-500 underline-offset-4 hover:decoration-current active:opacity-60"
          >
            {email.replace("mailto:", "")}
          </a>
        )}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Socials links={socials} />
          <p className="text-neutral-400">{location}</p>
        </div>
      </div>
    </footer>
  );
}
