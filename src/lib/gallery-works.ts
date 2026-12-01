import { GALLERY_IMAGES } from "@/lib/gallery-images";

export const GALLERY_KINDS = ["Apartment", "Graphic Design"] as const;
export type GalleryKind = (typeof GALLERY_KINDS)[number];

export type GalleryWork = {
  id: string;
  title: string;
  description: string;
  kind: GalleryKind;
  src: string;
  orientation: "landscape" | "portrait";
};

export const GALLERY_WORKS: GalleryWork[] = [
  {
    id: "apartment-terrace-render",
    title: "Mixed Use Apartment — floor plan",
    description: "A Mixed use floor plan project done for a client located in Addis Abeba city, Ethiopia..",
    kind: "Apartment",
    src: GALLERY_IMAGES["apartment-terrace-render"],
    orientation: "landscape",
  },
  {
    id: "apartment-terrace-plan",
    title: "Mixed Use Apartment — Rendered View",
    description: "A project done for a client located in Addis Abeba city, Ethiopia.",
    kind: "Apartment",
    src: GALLERY_IMAGES["apartment-terrace-plan"],
    orientation: "landscape",
  },
  {
    id: "apartment-terrace-section",
    title: "Ground + 2 Floor Plan",
    description: "A project done for a client located in Addis Abeba city, Ethiopia. ",
    kind: "Apartment",
    src: GALLERY_IMAGES["apartment-terrace-section"],
    orientation: "landscape",
  },
  {
    id: "apartment-courtyard-study",
    title: "Ground+2+Terrace view",
    description: "A project done for a client located in Addis Abeba city, Ethiopia, Around Alem bank ",
    kind: "Apartment",
    src: GALLERY_IMAGES["apartment-courtyard-study"],
    orientation: "landscape",
  },
  {
    id: "brand-mark-study",
    title: "Kara Osam – Your Favorite Fast Food Destination",
    description:
      "A modern advertising banner created to promote Kara Osam Fast Food and its delicious menu. It combines attractive food images, bold typography, and green-and-black colors to create a strong brand identity.",
    kind: "Graphic Design",
    src: GALLERY_IMAGES["brand-mark-study"],
    orientation: "landscape",
  },
  {
    id: "poster-series",
    title: "Double Cheese Burger – Double the Taste",
    description:
      "A creative promotional poster featuring a delicious double cheeseburger with juicy beef, melted cheese, and fresh vegetables. The rich colors and bold layout give the design a premium and appetizing look.",
    kind: "Graphic Design",
    src: GALLERY_IMAGES["poster-series"],
    orientation: "portrait",
  },
  {
    id: "editorial-layout",
    title: "Welcome to Kara Osam",
    description:
      "A welcoming promotional poster introducing Kara Osam Fast Food and its variety of delicious products. The combination of attractive food photography and green-and-white colors creates a fresh and inviting design",
    kind: "Graphic Design",
    src: GALLERY_IMAGES["editorial-layout"],
    orientation: "portrait",
  },
  {
    id: "type-study",
    title: "Chocolate Milkshake – Sweet Indulgence",
    description:
      "A delicious promotional poster designed to highlight a rich and creamy chocolate milkshake topped with whipped cream and cookies. The chocolate-themed background and visual effects create an attractive and irresistible design.",
    kind: "Graphic Design",
    src: GALLERY_IMAGES["type-study"],
    orientation: "portrait",
  },
  {
    id: "packaging-concept",
    title: "Shawarma – A Taste of PerfectionPackaging concept",
    description:
      "A mouthwatering promotional design showcasing delicious shawarma wraps filled with juicy grilled meat, fresh vegetables, and tasty sauces. The vibrant colors and attractive food presentation make the poster eye-catching and appetizing.",
    kind: "Graphic Design",
    src: GALLERY_IMAGES["packaging-concept"],
    orientation: "landscape",
  },
];

export const apartmentWorks = GALLERY_WORKS.filter((w) => w.kind === "Apartment");
export const graphicDesignWorks = GALLERY_WORKS.filter((w) => w.kind === "Graphic Design");
