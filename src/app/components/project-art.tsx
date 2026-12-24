import type { Project } from "@/sanity/lib/queries";
import { getImageProps } from "next/image";

const PHONE = "(max-width: 767px)";
/** A transparent pixel. */
const NOTHING =
  "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

interface ProjectArtProps {
  project: Project;
  /** Whether a phone shows the project's banner, or only its colour. */
  onPhones: boolean;
  loading: "eager" | "lazy";
}

/** The project's cover; on phones its banner, which sits on the card's own colour. */
export default function ProjectArt({
  project: { cover, banner },
  onPhones,
  loading,
}: ProjectArtProps) {
  if (!cover?.url || !cover.width || !cover.height) return null;
  const { props } = getImageProps({
    src: cover.url,
    width: cover.width,
    height: cover.height,
    alt: "",
    sizes: "300px",
    loading,
  });
  const phone =
    onPhones && banner?.url && banner.width && banner.height
      ? getImageProps({
          src: banner.url,
          width: banner.width,
          height: banner.height,
          alt: "",
          sizes: "100vw",
        }).props
      : undefined;

  return (
    <picture>
      {/* Without artwork to show, a phone doesn't download the cover either. */}
      <source
        media={PHONE}
        srcSet={phone?.srcSet ?? NOTHING}
        sizes={phone?.sizes}
        width={phone?.width}
        height={phone?.height}
      />
      <img
        {...props}
        alt=""
        draggable={false}
        className={`h-auto w-full md:rounded-3xl ${
          phone ? "max-md:absolute max-md:-bottom-10 project-drift" : "max-md:hidden"
        }`}
      />
    </picture>
  );
}
