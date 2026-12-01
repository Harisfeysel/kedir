import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/profile.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Kedir Hussien, Architectural Designer" },
      {
        name: "description",
        content:
          "Bio, design philosophy and software proficiency of B.Arch graduate Kedir Hussien.",
      },
      { property: "og:title", content: "About — Kedir Hussien" },
      {
        property: "og:description",
        content: "Design philosophy and skills of an emerging architectural designer.",
      },
    ],
  }),
  component: About,
});

const SKILLS = [
  ["Revit", 90],
  ["AutoCAD", 70],
  ["SketchUp", 60],
  ["Adobe Photoshop", 85],
  ["Lumion", 80],
  ["Adobe Illustrater", 70],
  ["D5", 50],
] as const;

const PRINCIPLES = [
  [
    "Context first",
    "Every project begins with the ground it stands on — climate, history and the people around it.",
  ],
  ["Honest material", "Few materials, used well, allowed to age with dignity."],
  [
    "Light as structure",
    "Daylight is the most generous element a building can offer; I design around it.",
  ],
];

function About() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-20 md:px-10">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <img
            src={portrait}
            alt="Portrait of Kedir Hussien"
            width={1024}
            height={1280}
            loading="eager"
            decoding="async"
            className="fade-up aspect-[4/5] w-full object-cover"
          />
        </div>
        <div className="md:col-span-6 md:col-start-7 md:pt-12">
          <p className="eyebrow">About</p>
          <h1 className="mt-4 text-5xl leading-none md:text-7xl">
            Architecture as quiet infrastructure.
          </h1>
          <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              I'm Kedir, an architectural designer who recently completed my Bachelor's of Architecture.
              My work spans civic buildings, housing and public landscapes, with a focus on
              low-carbon construction and spaces shaped by light.
            </p>
            <p>
              I've contributed to competition entries, planning packages and detailed design, and
              I'm now looking to join a practice — or collaborate with clients — on thoughtful,
              well-made projects.
            </p>
          </div>
        </div>
      </div>

      <section className="mt-32">
        <h2 className="text-4xl md:text-6xl">Philosophy</h2>
        <div className="mt-12 grid border-t md:grid-cols-3">
          {PRINCIPLES.map(([t, d], i) => (
            <div
              key={t}
              className="border-b py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
            >
              <p className="eyebrow">0{i + 1}</p>
              <h3 className="mt-4 text-3xl">{t}</h3>
              <p className="mt-3 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-32">
        <h2 className="text-4xl md:text-6xl">Software</h2>
        <div className="mt-12 grid grid-cols-1 border-l border-t sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map(([name, lvl]) => (
            <div key={name} className="border-b border-r p-6">
              <div className="flex items-baseline justify-between">
                <p className="font-display text-2xl">{name}</p>
                <p className="eyebrow">{lvl}%</p>
              </div>
              <div className="mt-5 h-px bg-border">
                <div className="h-px bg-foreground" style={{ width: `${lvl}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
