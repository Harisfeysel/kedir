import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { d as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as PROJECTS, r as getProject } from "./projects-DQg38VsN.mjs";
import { t as Route } from "./projects._slug-CG7tCrDZ.mjs";
import { t as Lightbox } from "./lightbox-lwiH6WHG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects._slug-DnHaxEYU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProjectPage() {
	const { slug } = Route.useLoaderData();
	const p = getProject(slug);
	const images = [{
		src: p.cover,
		caption: `${p.title} — Render`
	}, ...p.drawings];
	const [open, setOpen] = (0, import_react.useState)(null);
	const next = PROJECTS[(PROJECTS.findIndex((x) => x.slug === slug) + 1) % PROJECTS.length];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: () => setOpen(0),
			className: "block w-full cursor-zoom-in overflow-hidden bg-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: p.cover,
				alt: p.title,
				className: "fade-up h-[60vh] w-full object-cover md:h-[82vh]"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl gap-12 px-6 pt-16 md:grid-cols-12 md:px-10 md:pt-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "md:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:sticky md:top-28",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/projects",
						className: "eyebrow hover:text-foreground",
						children: "← Projects"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-8 divide-y border-y",
						children: [[
							["Location", p.location],
							["Year", p.year],
							["Typology", p.typology],
							["Category", p.category]
						].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "eyebrow",
								children: k
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1",
								children: v
							})]
						}, k)), p.software.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "eyebrow",
								children: "Software"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-2 flex flex-wrap gap-2",
								children: p.software.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "border px-2 py-1 text-xs",
									children: s
								}, s))
							})]
						})]
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-8 md:col-start-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "fade-up text-5xl leading-none md:text-7xl",
						children: p.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-xl text-muted-foreground",
						children: p.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-12 space-y-6 text-lg leading-relaxed",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Design statement"
						}), p.statement.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: s }, i))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-20 space-y-16",
						children: p.drawings.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							className: i === 1 ? "md:-ml-[20%]" : "",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setOpen(i + 1),
								className: "block w-full cursor-zoom-in border bg-card p-4 md:p-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									"data-drawing": true,
									src: d.src,
									alt: d.caption,
									loading: "lazy",
									width: 1280,
									height: 1024,
									className: "w-full"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
								className: "eyebrow mt-3",
								children: [
									String(i + 1).padStart(2, "0"),
									" — ",
									d.caption
								]
							})]
						}, d.caption))
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/projects/$slug",
			params: { slug: next.slug },
			className: "group mx-auto mt-32 block max-w-7xl border-t px-6 pt-10 md:px-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "Next project"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 font-display text-5xl transition-transform group-hover:translate-x-3 md:text-7xl",
				children: [next.title, " →"]
			})]
		}),
		open !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbox, {
			images,
			index: open,
			onIndex: setOpen,
			onClose: () => setOpen(null)
		})
	] });
}
//#endregion
export { ProjectPage as component };
