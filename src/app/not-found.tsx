import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import ModeToggle from "./components/mode-toggle";
import { COLUMN } from "./components/section";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main
      className={`${COLUMN} relative flex min-h-[80vh] flex-col items-start justify-center gap-5`}
    >
      <ModeToggle className="top-3.5 md:top-16" />
      <h1 className="font-display text-3xl leading-tight md:text-5xl">
        Page not found
      </h1>
      <p className="text-lg">There is nothing at this address.</p>
      <Link
        href="/"
        className="flex items-center gap-2 rounded-full bg-button px-4 py-2.5 font-bold text-on-button transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:opacity-60"
      >
        <FaArrowLeft aria-hidden />
        Back to home
      </Link>
    </main>
  );
}
