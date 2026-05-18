import { getUnsplashSrc, type UnsplashImage } from "@/lib/images";
import Image from "next/image";

type SiteImageProps = {
  image: UnsplashImage;
  priority?: boolean;
  className?: string;
  sizes?: string;
};

export function SiteImage({
  image,
  priority = false,
  className = "object-cover",
  sizes = "(max-width: 768px) 100vw, 50vw",
}: SiteImageProps) {
  return (
    <Image
      src={getUnsplashSrc(image, 1600)}
      alt={image.alt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
    />
  );
}
