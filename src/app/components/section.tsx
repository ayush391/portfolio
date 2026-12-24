/** The page's single content column. */
export const COLUMN = "mx-auto w-full max-w-4xl px-5";

/** For a section the section nav jumps to, which moves focus there. */
export const JUMP_TARGET = "focus:outline-none";

export function SectionHeading({ children }: React.PropsWithChildren) {
  return <h2 className="font-display text-2xl">{children}</h2>;
}
