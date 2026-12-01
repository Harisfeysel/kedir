import { PROJECT_IMAGES } from "@/lib/project-images";

export const CATEGORIES = [
  "Diary and Farm Industry",
  "Community Center",
  "High Rise Apartment",
  "Hospital",
  "Mesjid",
] as const;
export type Category = (typeof CATEGORIES)[number];

export type Drawing = { src: string; caption: string };
export type Project = {
  slug: string;
  title: string;
  year: string;
  category: Category;
  summary: string;
  cover: string;
  coverOrientation: "landscape" | "portrait";
  location: string;
  typology: string;
  software: string[];
  statement: string[];
  drawings: Drawing[];
};

export const PROJECTS: Project[] = [
  {
    slug: "diary-and-farm-industry",
    title: "Diary and Farm Industry",
    year: "2024",
    category: "Diary and Farm Industry",
    summary: "A working dairy and farm complex for production, storage, and animal care.",
    cover: PROJECT_IMAGES["diary-and-farm-industry"].cover,
    coverOrientation: "landscape",
    location: "Woldia, Ethiopia",
    typology: "Agriculture / Industry",
    software: ["Revit", "SketchUp"],
    statement: [
      "A dairy and farm complex laid out as a working sequence: animals, processing, and storage each have their own yard and roof.",
      "North light and simple framed sheds keep the buildings practical while the yards stay open for movement and loading.",
    ],
    drawings: PROJECT_IMAGES["diary-and-farm-industry"].drawings,
  },
  {
    slug: "community-center",
    title: "Community Center",
    year: "2024",
    category: "Community Center",
    summary: "A low courtyard hall where a library, clinic and assembly room share one roof.",
    cover: PROJECT_IMAGES["community-center"].cover,
    coverOrientation: "landscape",
    location: "Woldia, Ethiopia",
    typology: "Civic / Assembly",
    software: ["AutoCAD", "Revit", "Lumion"],
    statement: [
      "Three single-storey volumes — library, clinic and assembly hall — wrap a shaded gravel court that doubles as an outdoor classroom and gathering ground.",
      "Walls of local stone and lime render keep the interiors cool; deep overhangs and high clerestories pull daylight deep into the plan without glare.",
    ],
    drawings: PROJECT_IMAGES["community-center"].drawings,
  },
  {
    slug: "high-rise-apartment",
    title: "High Rise Apartment",
    year: "2025",
    category: "High Rise Apartment",
    summary: "A tall residential tower organised around shared cores and private outdoor rooms.",
    cover: PROJECT_IMAGES["high-rise-apartment"].cover,
    coverOrientation: "landscape",
    location: "Woldia, Ethiopia",
    typology: "Multi-family housing",
    software: ["Revit", "Adobe Photoshop"],
    statement: [
      "Diploma project exploring density without losing the courtyard: seven storeys step back from the street so upper units gain terraces and the block keeps a human edge on the sidewalk.",
      "Units cross-ventilate through a central breezeway core; exposed concrete fins and local eucalyptus screens shade the glazed loggias from the western sun.",
    ],
    drawings: PROJECT_IMAGES["high-rise-apartment"].drawings,
  },
  {
    slug: "hospital ",
    title: "Hospital Landscape",
    year: "2025",
    category: "Hospital",
    summary: "A care building planned around clear circulation for patients, staff, and visitors.",
    cover: PROJECT_IMAGES["hospital"].cover,
    coverOrientation: "portrait",
    location: "Woldia, Ethiopia",
    typology: "Healthcare",
    software: [],
    statement: [
      "A hospital organised so emergency, outpatient, and inpatient care stay easy to find from the main arrival court.",
      "Daylight and short walking distances keep wards calm while service routes stay separate from visitor paths.",
    ],
    drawings: PROJECT_IMAGES["hospital"].drawings,
  },
  {
    slug: "mesjid",
    title: "Mesjid",
    year: "2025",
    category: "Mesjid",
    summary: "A prayer hall and courtyard planned for gathering, quiet, and community use.",
    cover: PROJECT_IMAGES["mesjid"].cover,
    coverOrientation: "portrait",
    location: "Hawasa, Ethiopia",
    typology: "Religious",
    software: [],
    statement: [
      "A mesjid centred on a prayer hall that opens to a shaded courtyard for arrival, gathering, and ablution.",
      "The massing stays low and calm, with daylight brought in from above so the hall remains quiet and evenly lit.",
    ],
    drawings: PROJECT_IMAGES["mesjid"].drawings,
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
