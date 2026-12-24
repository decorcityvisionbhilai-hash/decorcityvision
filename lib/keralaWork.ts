import type { GalleryItem, ProjectV2 } from "@/lib/data";
import type { Lang } from "@/lib/i18n";

// Completed work from the Kerala studio (Vellaikadavu, Trivandrum). These are
// kept in code rather than Sanity so they always lead the gallery and project
// lists; they are merged in front of the CMS content in lib/content.ts.

export const KERALA_LOCATION = "Vellaikadavu, Trivandrum, Kerala";

const dir = "/work/kerala";

const photos = {
  islandKitchen: `${dir}/island-modular-kitchen-trivandrum.jpg`,
  kitchenIsland: `${dir}/kitchen-island-trivandrum.jpg`,
  kitchenCounter: `${dir}/kitchen-counter-trivandrum.jpg`,
  masterBedroom: `${dir}/master-bedroom-trivandrum.jpg`,
  guestBedroom: `${dir}/guest-bedroom-trivandrum.jpg`,
  wardrobe: `${dir}/high-gloss-wardrobe-trivandrum.jpg`,
  understair: `${dir}/under-stair-storage-trivandrum.jpg`,
  utility: `${dir}/utility-laundry-room-trivandrum.jpg`,
};

/** Photos shown in the KeralaBanner strip on the home page. */
export const keralaHighlights = [
  photos.islandKitchen,
  photos.masterBedroom,
  photos.understair,
  photos.wardrobe,
];

type Copy = { title: string; category: string; image: string };

const galleryCopy: Record<Lang, Copy[]> = {
  en: [
    { title: "Island Modular Kitchen, Trivandrum", category: "Kitchen", image: photos.islandKitchen },
    { title: "Master Bedroom, Trivandrum", category: "Bedroom", image: photos.masterBedroom },
    { title: "Under-Stair Storage & Display, Trivandrum", category: "Living Room", image: photos.understair },
    { title: "High-Gloss Wardrobe, Trivandrum", category: "Bedroom", image: photos.wardrobe },
    { title: "Kitchen Island in Use, Trivandrum", category: "Kitchen", image: photos.kitchenIsland },
    { title: "Guest Bedroom, Trivandrum", category: "Bedroom", image: photos.guestBedroom },
    { title: "Kitchen Counter & Backsplash, Trivandrum", category: "Kitchen", image: photos.kitchenCounter },
    { title: "Utility & Laundry Room, Trivandrum", category: "Utility", image: photos.utility },
  ],
  hi: [
    { title: "Island Modular Kitchen, Trivandrum", category: "Kitchen", image: photos.islandKitchen },
    { title: "Master Bedroom, Trivandrum", category: "Bedroom", image: photos.masterBedroom },
    { title: "Seedhi Ke Neeche Storage, Trivandrum", category: "Living Room", image: photos.understair },
    { title: "High-Gloss Wardrobe, Trivandrum", category: "Bedroom", image: photos.wardrobe },
    { title: "Kitchen Island, Trivandrum", category: "Kitchen", image: photos.kitchenIsland },
    { title: "Guest Bedroom, Trivandrum", category: "Bedroom", image: photos.guestBedroom },
    { title: "Kitchen Counter Aur Backsplash, Trivandrum", category: "Kitchen", image: photos.kitchenCounter },
    { title: "Utility Aur Laundry Room, Trivandrum", category: "Utility", image: photos.utility },
  ],
};

export function keralaGallery(lang: Lang): GalleryItem[] {
  return galleryCopy[lang].map((g) => ({ ...g, location: KERALA_LOCATION }));
}

export function keralaProjects(lang: Lang): (ProjectV2 & { featured?: boolean })[] {
  const hi = lang === "hi";
  return [
    {
      title: hi ? "Island Modular Kitchen" : "Modular Kitchen with Island",
      location: KERALA_LOCATION,
      tags: ["Modular Kitchen", "Kitchen Island", "False Ceiling", "Profile Lighting"],
      images: [photos.islandKitchen, photos.kitchenCounter, photos.kitchenIsland],
      featured: true,
    },
    {
      title: hi ? "Bedrooms Aur Wardrobe" : "Bedrooms & Wardrobe",
      location: KERALA_LOCATION,
      tags: ["Bed with Side Table", "Wardrobe Work", "Window Seating", "Fluted Panels"],
      images: [photos.masterBedroom, photos.guestBedroom, photos.wardrobe],
      featured: true,
    },
    {
      title: hi ? "Seedhi Ke Neeche Storage Aur Utility" : "Under-Stair Storage & Utility Room",
      location: KERALA_LOCATION,
      tags: ["Under-Stair Storage", "Glass Railing", "Utility Cabinets", "Laundry Area"],
      images: [photos.understair, photos.utility],
    },
  ];
}
