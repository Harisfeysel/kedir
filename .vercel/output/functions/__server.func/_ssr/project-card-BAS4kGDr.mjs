import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { d as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/project-card-BAS4kGDr.js
var import_jsx_runtime = require_jsx_runtime();
function ProjectCard({ project, index, className = "" }) {
	const tall = project.coverOrientation === "portrait";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/projects/$slug",
		params: { slug: project.slug },
		preload: "viewport",
		className: `group block fade-up ${className}`,
		style: { animationDelay: `${Math.min(index * 30, 90)}ms` },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `overflow-hidden bg-muted ${tall ? "aspect-[4/5]" : "aspect-[3/2]"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: project.cover,
					alt: project.title,
					loading: "lazy",
					decoding: "async",
					className: "h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-baseline justify-between gap-4 border-t pt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-2xl md:text-3xl",
					children: project.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "eyebrow shrink-0",
					children: [
						project.category,
						" · ",
						project.year
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-md text-sm text-muted-foreground",
				children: project.summary
			})
		]
	});
}
//#endregion
export { ProjectCard as t };
