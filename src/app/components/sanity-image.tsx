import Image, { type ImageProps } from "next/image";

interface SanityImageProps extends Omit<ImageProps, "src"> {
  image: {
    url: string | null;
    width: number | null;
    height: number | null;
  } | null;
}

/** An image stored in Sanity, at its real proportions. Renders nothing if it is missing. */
export default function SanityImage({ image, alt, ...props }: SanityImageProps) {
  if (!image?.url || !image.width || !image.height) return null;
  return (
    <Image
      src={image.url}
      width={image.width}
      height={image.height}
      alt={alt}
      {...props}
    />
  );
}
