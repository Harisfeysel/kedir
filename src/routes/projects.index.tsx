import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GalleryPiece } from "@/components/gallery-piece";
import { Lightbox } from "@/components/lightbox";
import { ProjectCard } from "@/components/project-card";
import { apartmentWorks, graphicDesignWorks, type GalleryWork } from "@/lib/gallery-works";
import { CATEGORIES, PROJECTS, type Category } from "@/lib/projects";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — Kedir Hussien" },
      {
        name: "description",
        content:
          "Diary and farm, community center, high-rise, hospital, mesjid, aparent, and graphic design work by Kedir Hussien.",
      },
      { property: "og:title", content: "Projects — Kedir Hussien" },
      {
        property: "og:description",
        content: "Browse apartment, graphic design, and architectural work.",
      },
    ],
  }),
  component: Projects,
});

const LAYOUT = [
  "md:col-span-7",
  "md:col-span-4 md:col-start-9 md:mt-32",
  "md:col-span-5 md:col-start-2",
  "md:col-span-6 md:col-start-7 md:mt-20",
];

const GALLERY_LAYOUT = [
  "md:col-span-6",
  "md:col-span-5 md:col-start-8 md:mt-16",
  "md:col-span-5 md:col-start-2",
  "md:col-span-6 md:col-start-7 md:mt-12",
];

type View = "All" | Category | "Aparent gallery" | "Graphic Design";

function Projects() {
  const [filter, setFilter] = useState<View>("All");
  const [lightbox, setLightbox] = useState<{ works: GalleryWork[]; index: number } | null>(null);

  const showArchitecture = filter === "All" || CATEGORIES.includes(filter as Category);
  const showApartmentGallery = filter === "All" || filter === "Aparent gallery";
  const showGraphicDesign = filter === "All" || filter === "Graphic Design";

  const architectureList =
    filter === "All" || filter === "Aparent gallery" || filter === "Graphic Design"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const filters: View[] = ["All", ...CATEGORIES, "Aparent gallery", "Graphic Design"];

  return (
    <section className="mx-auto max-w-7xl px-6 pt-20 md:px-10">
      <p className="eyebrow">Index</p>
      <h1 className="mt-4 text-6xl md:text-8xl">Projects</h1>
      <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-y py-5">
        {filters.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`eyebrow transition-colors hover:text-foreground ${filter === c ? "text-foreground underline underline-offset-8" : ""}`}
          >
            {c}
          </button>
        ))}
      </div>

      {showArchitecture && filter !== "Aparent gallery" && filter !== "Graphic Design" && (
        <div key={`arch-${filter}`} className="mt-16 grid gap-16 md:grid-cols-12 md:gap-x-10">
          {architectureList.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              index={i}
              className={architectureList.length > 1 ? (LAYOUT[i % 4] ?? "") : "md:col-span-8"}
            />
          ))}
        </div>
      )}

      {showApartmentGallery && (
        <div className={filter === "All" ? "mt-28 border-t pt-20" : "mt-16"}>
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">Gallery</p>
            <h2 className="mt-3 text-4xl md:text-6xl">Aparent gallery</h2>
            <p className="mt-4 text-muted-foreground">
              Selected apartment images — renders, plans, and studies with a short note for each.
            </p>
          </div>
          <div className="grid gap-16 md:grid-cols-12 md:gap-x-10">
            {apartmentWorks.map((work, i) => (
              <GalleryPiece
                key={work.id}
                work={work}
                index={i}
                onOpen={(index) => setLightbox({ works: apartmentWorks, index })}
                className={GALLERY_LAYOUT[i % 4] ?? "md:col-span-6"}
              />
            ))}
          </div>
        </div>
      )}

      {showGraphicDesign && (
        <div
          className={filter === "All" || showApartmentGallery ? "mt-28 border-t pt-20" : "mt-16"}
        >
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">Gallery</p>
            <h2 className="mt-3 text-4xl md:text-6xl">Graphic design</h2>
            <p className="mt-4 text-muted-foreground">
              Brand, poster, editorial, and packaging work — each piece with a brief description.
            </p>
          </div>
          <div className="grid gap-16 md:grid-cols-12 md:gap-x-10">
            {graphicDesignWorks.map((work, i) => (
              <GalleryPiece
                key={work.id}
                work={work}
                index={i}
                onOpen={(index) => setLightbox({ works: graphicDesignWorks, index })}
                className={GALLERY_LAYOUT[i % 4] ?? "md:col-span-6"}
              />
            ))}
          </div>
        </div>
      )}

      {lightbox && (
        <Lightbox
          images={lightbox.works.map((w) => ({
            src: w.src,
            caption: `${w.title} — ${w.description}`,
          }))}
          index={lightbox.index}
          onIndex={(index) => setLightbox({ ...lightbox, index })}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
}
