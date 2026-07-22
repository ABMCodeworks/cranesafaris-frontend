import type { SiteData } from "./types";

const gallery = [
  "Kudu Female.webp", "Cheetah 2.webp", "The Two Lovers.webp", "Lioness.webp", "Vultures.webp",
  "Spoor 2.webp", "open road.webp", "Marabu.webp", "Marabu 2.webp", "Spoor.webp", "Elephant 3.webp",
  "Baobab.webp", "Face grazing.webp", "Camp 2.webp", "Buffalo.webp", "Waterhole.webp", "Lone Bull.webp",
  "Giraffe.webp", "Lioness and Cub.webp", "Dam Spillin g.webp", "Elephant.webp", "Elephant Herd.webp",
  "Big Tree.webp", "Chatting.webp", "Watering Hole 2.webp", "Nyala.webp", "Elephant 2.webp", "Hyena 3.webp",
  "Kettle.webp", "Hyena.webp", "Wilderbeest.webp", "Hyena 2.webp", "Vulture.webp", "Fire Pit.webp",
];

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
    ["Natalie", "Safari Team", "Natalie.webp"],
  ].map(([name, position, file], index) => ({ id: `fallback-${index}`, name, position, imageUrl: `/images/team/${file}`, sortOrder: index, description: `${name} is part of the Crane Safaris team, committed to thoughtful service, authentic Zimbabwean hospitality and memorable time in the bush.` })),
  gallery: gallery.map((file, index) => ({ id: `fallback-${index}`, imageUrl: `/images/gallery/${encodeURIComponent(file)}`, alt: file.replace(/\.webp$/i, ""), sortOrder: index })),
};
