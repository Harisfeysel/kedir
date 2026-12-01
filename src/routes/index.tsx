import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { PROJECTS, type Project } from "@/lib/projects";
import diagram from "@/assets/diagram.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kedir Hussien — Architectural Designer, B.Arch" },
      {
        name: "description",
        content:
          "Portfolio of Kedir Hussien, B.Arch graduate designing spatial experiences bridging form, context and sustainability.",
      },
      { property: "og:title", content: "Kedir Hussien — Architectural Designer" },
      {
        property: "og:description",
        content: "Selected dairy, community, high-rise, hospital, and mesjid design work.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [a, b, c, d] = PROJECTS as [Project, Project, Project, Project];
  return (
    <>
      <section className="blueprint-grid relative overflow-hidden border-b">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <img
            src={diagram}
            data-drawing
            alt=""
            loading="eager"
            decoding="async"
            fetchPriority="low"
            className="absolute left-[48%] top-1/2 h-[140%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.38] mix-blend-multiply [mask-image:radial-gradient(ellipse_46%_46%_at_50%_50%,#000_6%,transparent_66%)] dark:opacity-[0.30] dark:mix-blend-screen md:left-[52%]"
          />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-24 md:grid-cols-12 md:px-10 md:pb-32 md:pt-36">
          <div className="md:col-span-9">
            <p className="eyebrow fade-up">B.Arch Graduate · Available 2026</p>
            <h1
              className="fade-up mt-6 text-6xl leading-[0.95] md:text-8xl lg:text-[9rem]"
              style={{ animationDelay: "30ms" }}
            >
              Kedir Hussien
            </h1>
            <p
              className="fade-up mt-8 max-w-xl text-lg text-muted-foreground md:text-xl"
              style={{ animationDelay: "60ms" }}
            >
              Designing spatial experiences bridging form, context, and sustainability.
            </p>
            <div className="fade-up mt-10 flex flex-wrap gap-4" style={{ animationDelay: "90ms" }}>
              <Button
                asChild
                size="lg"
                className="rounded-none px-8 tracking-widest uppercase text-xs h-12"
              >
                <Link to="/projects">View Projects</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-none bg-transparent px-8 tracking-widest uppercase text-xs h-12"
              >
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
          <div className="hidden md:col-span-3 md:flex md:flex-col md:justify-end md:gap-6 md:border-l md:pl-6">
            {[
              ["07", "Selected projects"],
              ["07", "Design tools"],
              ["2026", "Graduated"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-4xl">{n}</p>
                <p className="eyebrow">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-24 md:px-10">
        <div className="mb-14 flex items-end justify-between">
          <h2 className="text-4xl md:text-6xl">Selected work</h2>
          <Link to="/projects" className="eyebrow hover:text-foreground">
            All projects →
          </Link>
        </div>
        <div className="grid gap-16 md:grid-cols-12 md:gap-x-10">
          <ProjectCard project={a} index={0} className="md:col-span-7" />
          <ProjectCard project={b} index={1} className="md:col-span-4 md:col-start-9 md:mt-40" />
          <ProjectCard project={d} index={2} className="md:col-span-4 md:col-start-2" />
          <ProjectCard project={c} index={3} className="md:col-span-6 md:col-start-7 md:mt-24" />
        </div>
      </section>
    </>
  );
}
