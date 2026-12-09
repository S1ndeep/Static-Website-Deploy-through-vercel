import { chapterImage, type ChapterArt as Art } from "./chapters";

export default function ChapterArt({ art, className, priority = false }: { art: Art; className?: string; priority?: boolean }) {
  return <picture className={className}>
    <source media="(max-width: 680px) and (orientation: portrait)" srcSet={chapterImage(art, true)} />
    <img src={chapterImage(art)} alt="" width={1000} height={620} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding={priority ? "auto" : "async"} />
  </picture>;
}