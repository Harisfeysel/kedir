// Gallery image sources for Apartment studies and Graphic Design works.
// Drop files into src/assets/ and swap the import path for that piece only.

// Apartment
import apartmentTerraceRender from "@/assets/mixedfloor.jpg";
import apartmentTerracePlan from "@/assets/mixed use apa.jpg";
import apartmentTerraceSection from "@/assets/g+2floor.jpg";
import apartmentCourtyardStudy from "@/assets/G+2 aa.jpg";

// Graphic design
import brandMarkStudy from "@/assets/kara_osam_banner.png";
import posterSeries from "@/assets/burger.png";
import editorialLayout from "@/assets/derfw.png";
import typeStudy from "@/assets/kitch dw.png";
import packagingConcept from "@/assets/shawarma.png";

export const GALLERY_IMAGES = {
  "apartment-terrace-render": apartmentTerraceRender,
  "apartment-terrace-plan": apartmentTerracePlan,
  "apartment-terrace-section": apartmentTerraceSection,
  "apartment-courtyard-study": apartmentCourtyardStudy,
  "brand-mark-study": brandMarkStudy,
  "poster-series": posterSeries,
  "editorial-layout": editorialLayout,
  "type-study": typeStudy,
  "packaging-concept": packagingConcept,
} as const;
