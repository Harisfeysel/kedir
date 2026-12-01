import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Lightbox } from "@/components/lightbox";
import { getProject, PROJECTS } from "@/lib/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? getProject(loaderData.slug) : undefined;
    const title = p ? `${p.title} — Kedir Hussien` : "Project not found — Kedir Hussien";
    const desc = p?.summary ?? "This project could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-7xl px-6 py-32 md:px-10">
      <h1 className="text-5xl">Project not found</h1>
      <Link to="/projects" className="eyebrow mt-6 inline-block">
        ← All projects
      </Link>
    </div>
  ),
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useLoaderData();
  const p = getProject(slug)!;
  const images = [{ src: p.cover, caption: `${p.title} — Render` }, ...p.drawings];
  const [open, setOpen] = useState<number | null>(null);
  const idx = PROJECTS.findIndex((x) => x.slug === slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length]!;

  return (
    <article>
      <button
        onClick={() => setOpen(0)}
        className="block w-full cursor-zoom-in overflow-hidden bg-muted"
      >
        <img
          src={p.cover}
          alt={p.title}
          className="fade-up h-[60vh] w-full object-cover md:h-[82vh]"
        />
      </button>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-16 md:grid-cols-12 md:px-10 md:pt-24">
        <aside className="md:col-span-3">
          <div className="md:sticky md:top-28">
            <Link to="/projects" className="eyebrow hover:text-foreground">
              ← Projects
            </Link>
            <dl className="mt-8 divide-y border-y">
              {[
                ["Location", p.location],
                ["Year", p.year],
                ["Typology", p.typology],
                ["Category", p.category],
              ].map(([k, v]) => (
                <div key={k} className="py-4">
                  <dt className="eyebrow">{k}</dt>
                  <dd className="mt-1">{v}</dd>
                </div>
              ))}
              {p.software.length > 0 && (
                <div className="py-4">
                  <dt className="eyebrow">Software</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {p.software.map((s) => (
                      <span key={s} className="border px-2 py-1 text-xs">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </aside>

        <div className="md:col-span-8 md:col-start-5">
          <h1 className="fade-up text-5xl leading-none md:text-7xl">{p.title}</h1>
          <p className="mt-6 text-xl text-muted-foreground">{p.summary}</p>
          <div className="mt-12 space-y-6 text-lg leading-relaxed">
            <p className="eyebrow">Design statement</p>
            {p.statement.map((s, i) => (
              <p key={i}>{s}</p>
            ))}
          </div>

          <div className="mt-20 space-y-16">
            {p.drawings.map((d, i) => (
              <figure key={d.caption} className={i === 1 ? "md:-ml-[20%]" : ""}>
                <button
                  onClick={() => setOpen(i + 1)}
                  className="block w-full cursor-zoom-in border bg-card p-4 md:p-8"
                >
                  <img
                    data-drawing
                    src={d.src}
                    alt={d.caption}
                    loading="lazy"
                    width={1280}
                    height={1024}
                    className="w-full"
                  />
                </button>
                <figcaption className="eyebrow mt-3">
                  {String(i + 1).padStart(2, "0")} — {d.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <Link
        to="/projects/$slug"
        params={{ slug: next.slug }}
        className="group mx-auto mt-32 block max-w-7xl border-t px-6 pt-10 md:px-10"
      >
        <p className="eyebrow">Next project</p>
        <p className="mt-3 font-display text-5xl transition-transform group-hover:translate-x-3 md:text-7xl">
          {next.title} →
        </p>
      </Link>

      {open !== null && (
        <Lightbox images={images} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </article>
  );
}
