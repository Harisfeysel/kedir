import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-_xb-sU7_.js
var import_jsx_runtime = require_jsx_runtime();
var profile_default = "/assets/profile-SA7XrD9w.jpg";
var SKILLS = [
	["Revit", 90],
	["AutoCAD", 70],
	["SketchUp", 60],
	["Adobe Photoshop", 85],
	["Lumion", 80],
	["Adobe Illustrater", 70],
	["D5", 50]
];
var PRINCIPLES = [
	["Context first", "Every project begins with the ground it stands on — climate, history and the people around it."],
	["Honest material", "Few materials, used well, allowed to age with dignity."],
	["Light as structure", "Daylight is the most generous element a building can offer; I design around it."]
];
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-6 pt-20 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-12 md:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:col-span-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: profile_default,
						alt: "Portrait of Kedir Hussien",
						width: 1024,
						height: 1280,
						loading: "eager",
						decoding: "async",
						className: "fade-up aspect-[4/5] w-full object-cover"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-6 md:col-start-7 md:pt-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "About"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 text-5xl leading-none md:text-7xl",
							children: "Architecture as quiet infrastructure."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 space-y-5 text-lg leading-relaxed text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I'm Kedir, an architectural designer who recently completed my Bachelor's of Architecture. My work spans civic buildings, housing and public landscapes, with a focus on low-carbon construction and spaces shaped by light." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I've contributed to competition entries, planning packages and detailed design, and I'm now looking to join a practice — or collaborate with clients — on thoughtful, well-made projects." })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-32",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-4xl md:text-6xl",
					children: "Philosophy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid border-t md:grid-cols-3",
					children: PRINCIPLES.map(([t, d], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "eyebrow",
								children: ["0", i + 1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-3xl",
								children: t
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-muted-foreground",
								children: d
							})
						]
					}, t))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-32",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-4xl md:text-6xl",
					children: "Software"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid grid-cols-1 border-l border-t sm:grid-cols-2 lg:grid-cols-3",
					children: SKILLS.map(([name, lvl]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b border-r p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl",
								children: name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "eyebrow",
								children: [lvl, "%"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 h-px bg-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-px bg-foreground",
								style: { width: `${lvl}%` }
							})
						})]
					}, name))
				})]
			})
		]
	});
}
//#endregion
export { About as component };
