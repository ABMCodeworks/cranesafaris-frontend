import type { SiteData } from "./types";

const gallery = ["Fire Pit.JPG", "Elephant.jpg", "Elephant 2.jpg", "Elephant 3.JPG", "Camp.JPG", "Cheetah.JPG", "Marabu.jpg", "Hyena.JPG", "Camp 2.JPG", "Kettle.jpg", "Hyena 3.JPG", "Marabu 2.jpg", "Cheetah 2.JPG", "Hyena 2.JPG", "Watering Hole 2.JPG", "Lone Bull.jpg", "Giraffe.JPG", "Baobab.JPG", "Wilderbeest.JPG"];

export const fallbackSiteData: SiteData = {
  content: {
    id: "main",
    heroStatement: "A truly African safari experience in Zimbabwe's wild places.",
    about: "Crane Safaris conducts customised hunting safaris in Zimbabwe's Save Valley Conservancy, where sustainability is the main focus. We hunt on a fair-chase, walk-and-stalk basis and encourage our clients to bring their family and friends to experience the beauty, wildlife and hospitality of Zimbabwe.",
  },
  team: [
    ["Mark Jansen", "Professional Hunter & Outfitter", "Mark.jpeg"],
    ["Livingston", "Safari Team", "Livingston.jpeg"],
    ["Precious Pachiti", "Client Services", "Precious_Pachiti.jpeg"],
    ["Steven", "Safari Team", "Steven.jpeg"],
    ["Natalie", "Safari Team", "Natalie.JPG"],
  ].map(([name, position, file], index) => ({ id: `fallback-${index}`, name, position, imageUrl: `/images/team/${file}`, sortOrder: index, description: `${name} is part of the Crane Safaris team, committed to thoughtful service, authentic Zimbabwean hospitality and memorable time in the bush.` })),
  gallery: gallery.map((file, index) => ({ id: `fallback-${index}`, imageUrl: `/images/gallery/${encodeURIComponent(file)}`, alt: file.replace(/\.(jpe?g)$/i, ""), sortOrder: index })),
};
