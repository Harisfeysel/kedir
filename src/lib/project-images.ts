// ALL PROJECT IMAGE SOURCES LIVE HERE.
// Add your image files to src/assets/ and import them above each project block,
// then assign them below. Each project has its own cover and drawings imports —
// swap a path here without touching other projects.

// Apartment — Terrace Apartments
import terraceApartmentsCover from "@/assets/hrc.jpg";
import terraceApartmentsPlan from "@/assets/hr ground.jpg";
import terraceApartmentsSection from "@/assets/hrfirst.jpg";
import terraceApartmentsDiagram from "@/assets/hrsecond.jpg";

// Community Center — Bole Community Center
import boleCommunityCenterCover from "@/assets/community cover.jpg";
import boleCommunityCenterPlan from "@/assets/com-GROUND.jpg";
import boleCommunityCenterSection from "@/assets/com Floor Plan - FIRST.jpg";
import boleCommunityCenterDiagram from "@/assets/com Floor Plan - SECOND.jpg";

// diary and farm industry
import kalityWorkshopCover from "@/assets/diary cover.jpg";
import kalityWorkshopPlan from "@/assets/diary ground.png";
import kalityWorkshopSection from "@/assets/diary site plan.png";
import kalityWorkshopDiagram from "@/assets/diary elivation.png";

// Hospital
import culinaryStudioCover from "@/assets/hos cover.png";
import culinaryStudioPlan from "@/assets/hos rend.jpg";
import culinaryStudioSection from "@/assets/hos site plan.png";
import culinaryStudioDiagram from "@/assets/hos collected.png";

// Mesjid
import mesjidCover from "@/assets/mesjid cover.png";
import mesjidPlan from "@/assets/ground.jpg";
import mesjidSection from "@/assets/mesjid sec.png";
import mesjidDiagram from "@/assets/mesjid explo.png";

export const PROJECT_IMAGES = {
  "high-rise-apartment": {
    cover: terraceApartmentsCover,
    drawings: [
      { src: terraceApartmentsPlan, caption: "High Rise Apartment — Ground floor plan" },
      { src: terraceApartmentsSection, caption: "High Rise Apartment — First floor plan" },
      { src: terraceApartmentsDiagram, caption: "High Rise Apartment — Second floor plan" },
    ],
  },
  "community-center": {
    cover: boleCommunityCenterCover,
    drawings: [
      { src: boleCommunityCenterPlan, caption: "Community Center — Ground floor plan" },
      { src: boleCommunityCenterSection, caption: "Community Center — First floor plan" },
      { src: boleCommunityCenterDiagram, caption: "Community Center — Second floor plan" },
    ],
  },
  "diary-and-farm-industry": {
    cover: kalityWorkshopCover,
    drawings: [
      { src: kalityWorkshopPlan, caption: "Diary and Farm Industry — Ground floor plan" },
      { src: kalityWorkshopSection, caption: "Diary and Farm Industry — Site Plan" },
      { src: kalityWorkshopDiagram, caption: "Diary and Farm Industry — Elivation" },
    ],
  },
  hospital: {
    cover: culinaryStudioCover,
    drawings: [
      { src: culinaryStudioPlan, caption: "Hospital — Render" },
      { src: culinaryStudioSection, caption: "Hospital — Site plan" },
      { src: culinaryStudioDiagram, caption: "Hospital — Site development" },
    ],
  },
  mesjid: {
    cover: mesjidCover,
    drawings: [
      { src: mesjidPlan, caption: "Mesjid — Ground floor plan" },
      { src: mesjidSection, caption: "Mesjid — Section A–A" },
      { src: mesjidDiagram, caption: "Mesjid — Exploded axonometric" },
    ],
  },
};
