import { profile } from "@/content/profile";
import { COLUMN } from "./section";
import Socials from "./socials";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className={`${COLUMN} flex flex-col gap-6 py-12`}>
        <h2 className="font-display text-2xl">Get in touch</h2>
        <a
          href={`mailto:${profile.email}`}
          className="w-fit break-all text-lg underline decoration-neutral-500 underline-offset-4 hover:decoration-current"
        >
          {profile.email}
        </a>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Socials />
          <p className="text-neutral-400">{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
