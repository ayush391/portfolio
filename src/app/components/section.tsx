/** The page's single content column. */
export const COLUMN = "mx-auto w-full max-w-4xl px-5";

export function SectionHeading({ children }: React.PropsWithChildren) {
  return <h2 className="font-display text-2xl">{children}</h2>;
}
