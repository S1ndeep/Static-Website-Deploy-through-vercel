import { photoUrl, type CampusPhoto as Photo } from "@/data/horizons";

export default function CampusPhoto({ photo, className, priority = false, sizes = "(max-width: 760px) 100vw, 55vw" }: {
  photo: Photo; className?: string; priority?: boolean; sizes?: string;
}) {
  return (
    // Both pre-optimized source widths are served directly by the existing host.
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} alt={photo.alt} src={photoUrl(photo, 880)}
      srcSet={`${photoUrl(photo, 880)} 880w, ${photoUrl(photo)} 1680w`}
      sizes={sizes} width={1680} height={1119} loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined} decoding={priority ? "auto" : "async"} />
  );
}
