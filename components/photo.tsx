import Image, { getImageProps } from "next/image";
import { campaign } from "@/lib/catalog";

export function CampaignHeroPhoto({ runway = false }: { runway?: boolean }) {
  const common = {
    alt: runway
      ? "Two models walking a concrete runway in VÉRAKO streetwear"
      : "Black streetwear models in a brutalist London car park",
    sizes: "100vw",
  };
  const { props: desktop } = getImageProps({
    ...common,
    src: campaign(runway ? "hero-runway" : "hero"),
    width: 1672,
    height: 941,
    loading: "eager",
    fetchPriority: runway ? "low" : "high",
  });
  const { props: mobile } = getImageProps({
    ...common,
    src: campaign(runway ? "hero-runway-mobile" : "hero-mobile"),
    width: runway ? 760 : 620,
    height: 941,
  });
  return (
    <picture>
      <source
        media="(max-width: 620px)"
        srcSet={mobile.srcSet}
        sizes={mobile.sizes}
      />
      <img {...desktop} alt={common.alt} />
    </picture>
  );
}

export function Photo({
  src,
  alt,
  className = "",
  sizes = "(max-width: 680px) 100vw, 50vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={priority}
      className={className}
    />
  );
}
