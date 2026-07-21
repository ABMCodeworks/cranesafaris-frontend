import type { SiteData } from "./types";

const gallery = ["Fire Pit.webp", "Elephant.webp", "Elephant 2.webp", "Elephant 3.webp", "Camp.webp", "Cheetah.webp", "Marabu.webp", "Hyena.webp", "Camp 2.webp", "Kettle.webp", "Hyena 3.webp", "Marabu 2.webp", "Cheetah 2.webp", "Hyena 2.webp", "Watering Hole 2.webp", "Lone Bull.webp", "Giraffe.webp", "Baobab.webp", "Wilderbeest.webp"];

export const fallbackSiteData: SiteData = {
  content: {
    id: "main",
    heroStatement: "A truly African safari experience in Zimbabwe's wild places.",
    about: "Crane Safaris conducts customised hunting safaris in Zimbabwe's Save Valley Conservancy, where sustainability is the main focus. We hunt on a fair-chase, walk-and-stalk basis and encourage our clients to bring their family and friends to experience the beauty, wildlife and hospitality of Zimbabwe.",
  },
  team: [
    ["Mark Jansen", "Professional Hunter & Outfitter", "Mark.webp"],
    ["Livingston", "Safari Team", "Livingston.webp"],
    ["Steven", "Safari Team", "Steven.webp"],
    ["Precious Pachiti", "Client Services", "Precious_Pachiti.webp"],
  ].map(([name, position, file], index) => ({ id: `fallback-${index}`, name, position, imageUrl: `/images/team/${file}`, sortOrder: index, description: `${name} is part of the Crane Safaris team, committed to thoughtful service, authentic Zimbabwean hospitality and memorable time in the bush.` })),
  gallery: gallery.map((file, index) => ({ id: `fallback-${index}`, imageUrl: `/images/gallery/${encodeURIComponent(file)}`, alt: file.replace(/\.webp$/i, ""), sortOrder: index })),
};
