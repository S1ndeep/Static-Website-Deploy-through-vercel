export const chapters = [
  { id: "horizon", title: "Welcome to campus", art: "arrival", align: "left" },
  { id: "explore", title: "Campus discovery", art: "campus", align: "right" },
  { id: "blue-gates", title: "The blue gates", art: "gate", align: "right" },
  { id: "legacy", title: "School history", art: "legacy", align: "left" },
  { id: "learning", title: "Academics", art: "academics", align: "left" },
  { id: "technology", title: "AI, coding and robotics", art: "technology", align: "right" },
  { id: "school-years", title: "Educational stages", art: "stages", align: "right" },
  { id: "achievement", title: "Achievements", art: "achievement", align: "left" },
  { id: "student-life", title: "Student life", art: "life", align: "right" },
  { id: "school-leadership", title: "Leadership", art: "leadership", align: "right" },
  { id: "transport-journey", title: "School transport", art: "transport", align: "left" },
  { id: "next-horizon", title: "Admissions", art: "visit", align: "left" },
] as const;

export type SceneArt = typeof chapters[number]["art"];
export type ChapterArt = SceneArt | "admissions" | "arrival-rotated";

export function chapterImage(art: ChapterArt, portrait = false) {
  return `/images/visual-upgrade/${art}${portrait ? "-portrait" : ""}.webp`;
}

export const openingChapter = chapters[0];

export const objectInteraction = "chanukya:study";