import { createFileRoute } from "@tanstack/react-router";
import { SOCIALS } from "@/lib/socials";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Kedir Hussien, Architectural Designer" },
      {
        name: "description",
        content:
          "Hiring, studio roles and project commissions — message architectural designer Kedir Hussien.",
      },
      { property: "og:title", content: "Contact — Kedir Hussien" },
      {
        property: "og:description",
        content: "Available for studio roles, commissions and collaborations.",
      },
    ],
  }),
  component: Contact,
});

const EMAIL = "Kedivahussa74@gmail.com";

function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-20 md:px-10">
      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="eyebrow">Studios & Clients</p>
          <h1 className="mt-4 text-5xl leading-none md:text-7xl">
            Let's build something considered.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">
            Hiring for a studio role, planning a home, or looking for a collaborator on a
            competition? Reach out directly by email or socials.
          </p>
          <div className="mt-12 divide-y border-y">
            <a href={`mailto:${EMAIL}`} className="flex justify-between py-5 hover:opacity-70">
              <span className="eyebrow">Email</span>
              <span>{EMAIL}</span>
            </a>
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex items-center justify-between py-5 hover:opacity-70"
              >
                <span className="flex items-center gap-3 eyebrow">
                  <s.icon size={16} />
                  {s.label}
                </span>
                <span>{s.handle} ↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
