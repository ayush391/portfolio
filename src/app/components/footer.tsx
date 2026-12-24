import type { Profile, SocialLink } from "@/sanity/lib/queries";
import { COLUMN } from "./section";
import Socials from "./socials";

interface FooterProps {
  location: Profile["location"];
  socials: SocialLink[];
}

export default function Footer({ location, socials }: FooterProps) {
  const email = socials.find(({ href }) => href.startsWith("mailto:"))?.href;
  return (
    <footer className="bg-black text-white">
      <div className={`${COLUMN} flex flex-col gap-6 py-12`}>
        <h2 className="font-display text-2xl">Get in touch</h2>
        {email && (
          <a
            href={email}
            className="w-fit break-all text-lg underline decoration-neutral-500 underline-offset-4 hover:decoration-current"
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
