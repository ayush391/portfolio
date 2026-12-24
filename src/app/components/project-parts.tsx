import type { Project } from "@/sanity/lib/queries";
import { ViewTransition } from "react";

interface ProjectSurfaceProps extends React.PropsWithChildren {
  project: Project;
  /** Where this is: the card on the home page, or the project's own page. */
  on: "card" | "page";
}

/**
 * The coloured surface of a project. The card's grows into the page's, and back.
 * The moving box is painted in the project's colour, so what was on it can fade
 * out before what comes next fades in.
 */
export function ProjectSurface({ project, on, children }: ProjectSurfaceProps) {
  const { slug, background } = project;
  const surface = `surface-${slug.replace(/[^\w-]/g, "")}`;
  return (
    <>
      <style>
        {`::view-transition-image-pair(.${surface}){background:${background}}`}
      </style>
      <ViewTransition
        name={`project-${slug}`}
        share={`project project-to-${on} ${surface}`}
        enter={on === "page" ? "page-enter" : "none"}
        exit={on === "page" ? "page-exit" : "none"}
        default="none"
      >
        {children}
      </ViewTransition>
    </>
  );
}

interface ProjectPartProps extends React.PropsWithChildren {
  slug: string;
  part: "title" | "detail" | "logo";
}

/**
 * On phones these sit on the coloured surface. This moves them above it, from the
 * card to their place on the page and back. Wrap the matching element in both
 * places, and give it PROJECT_PART.
 */
export function ProjectPart({ slug, part, children }: ProjectPartProps) {
  return (
    <ViewTransition
      name={`project-${part}-${slug}`}
      share={`project-part project-${part}`}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

/** Wider screens only move the cover, so the other parts stay out of it there. */
export const PROJECT_PART = "max-md:w-fit md:![view-transition-name:none]";

/** The logo's box, on the card and on the page. Wider screens show it on the cover. */
export const PROJECT_LOGO = "h-12 !w-12 shrink-0 md:hidden";
