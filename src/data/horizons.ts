import { siteConfig } from "./site";

export const school = siteConfig;
export const callSchool = `tel:${school.contact.phone.replace(/\s/g, "")}`;
export const emailSchool = `mailto:${school.contact.email}`;
export function whatsapp(message: string) {
  return `${school.social.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const photos = {
  entrance: { id: 3829, alt: "Blue arched gates and white entrance pillars at Sri Chanukya School" },
  courtyard: { id: 3830, alt: "Sri Chanukya School courtyard, with the blue academic block and yellow school buses" },
  grounds: { id: 3831, alt: "Open school grounds with palms, pathways and yellow school buses" },
  transport: { id: 3832, alt: "The Sri Chanukya School bus and van fleet beside the campus" },
  building: { id: 3833, alt: "Three floors of blue classroom corridors with coral bands, beside a mural-painted wing" },
} as const;

export type CampusPhoto = (typeof photos)[keyof typeof photos];
export const photoUrl = (photo: CampusPhoto, width: 880 | 1680 = 1680) => `/images/chanukya/${photo.id}-${width}.webp`;
export const sharingImage = "/images/chanukya/campus-social.jpg";

export const landmarks = [
  { title: "Academic building", description: "Sky-blue walls, coral bands and open corridors define the three-level academic block.", photo: photos.building, point: [-8, 9, -8], view: [-21, 13, 22] },
  { title: "Main entrance", description: "The curved blue gate and white pillars mark the arrival from the village road.", photo: photos.entrance, point: [3, 4, 20], view: [4, 5, 40] },
  { title: "Mural wing", description: "The low-rise wing beside the main building is recognizable by the colourful murals along its front.", photo: photos.building, point: [19, 4, -4], view: [29, 12, 18] },
  { title: "Open grounds", description: "Grass, earth pathways and young palms fill the open courtyard between the gate and classrooms.", photo: photos.grounds, point: [-8, 1, 9], view: [-23, 17, 25] },
  { title: "School transport", description: "The yellow buses and van serve families around Pinnintipeta. Ask the office about your nearest stop.", photo: photos.transport, point: [15, 4, 9], view: [24, 10, 22] },
] as const;

export const learningStages = school.academics.levels.map((stage, index) => ({
  grades: stage.grades,
  title: ["Early years", "Primary school", "Middle school", "Secondary school"][index],
  description: [
    "Play, stories and conversation help young learners find their voice and begin to make sense of letters, numbers and the world around them.",
    "Reading, writing and mathematics become tools for asking better questions. Learners build confidence by explaining what they discover.",
    "Students connect ideas across mathematics and science, with introductions to coding, robotics and IIT-JEE and NEET foundations described by the school.",
    "Students prepare for the Andhra Pradesh SSC examinations with a focus on revision, problem-solving and learning to work independently.",
  ][index],
}));

export const programmes = [
  { name: "Mathematics & science", description: "Strengthen the concepts behind each calculation and build the habit of asking how and why.", symbol: "∑" },
  { name: "Coding, robotics & AI", description: "Explore computational thinking, basic programming and how technology can solve practical problems.", symbol: "⌘" },
  { name: "IIT-JEE & NEET foundations", description: "Build familiarity with the mathematics and science that underpin later entrance-exam preparation.", symbol: "∆" },
];

export const leaders = [
  { name: school.principal.founderName.split(",")[0], role: "Founder & Correspondent" },
  { name: school.principal.principalName.split(",")[0], role: "Principal" },
];

export const result = school.achievements.stateTopper;
export const [marksEarned, marksPossible] = result.score.split(" / ");
export const transportCoverage = "The school describes bus and van service within about 20 km of Pinnintipeta. Ask the office to confirm pickup for your locality.";
export const confirmedAdmissionYear: string | null = null;
