import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as PROJECTS, t as CATEGORIES } from "./projects-DQg38VsN.mjs";
import { t as Lightbox } from "./lightbox-lwiH6WHG.mjs";
import { t as ProjectCard } from "./project-card-BAS4kGDr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects.index-CZXp3oU7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function GalleryPiece({ work, index, onOpen, className = "" }) {
	const tall = work.orientation === "portrait";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => onOpen(index),
		className: `group block w-full cursor-zoom-in text-left fade-up ${className}`,
		style: { animationDelay: `${Math.min(index * 30, 90)}ms` },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `overflow-hidden bg-muted ${tall ? "aspect-[4/5]" : "aspect-[3/2]"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: work.src,
				alt: work.title,
				loading: "lazy",
				decoding: "async",
				className: "h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 border-t pt-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: work.kind
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-2 text-2xl md:text-3xl",
					children: work.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-md text-sm text-muted-foreground",
					children: work.description
				})
			]
		})]
	});
}
var GALLERY_IMAGES = {
	"apartment-terrace-render": "/assets/mixedfloor-B3wUsMpi.jpg",
	"apartment-terrace-plan": "/assets/mixed%20use%20apa-BhUa9WqI.jpg",
	"apartment-terrace-section": "/assets/g_2floor-B1aw5oh5.jpg",
	"apartment-courtyard-study": "/assets/G_2%20aa-GMKl_6RH.jpg",
	"brand-mark-study": "/assets/kara_osam_banner-BM0ygKnr.png",
	"poster-series": "/assets/burger-1TFKH2bg.png",
	"editorial-layout": "/assets/derfw-CBQCMH-0.png",
	"type-study": "/assets/kitch%20dw-DmM2emsl.png",
	"packaging-concept": "/assets/shawarma-ByAImej-.png"
};
var GALLERY_WORKS = [
	{
		id: "apartment-terrace-render",
		title: "Mixed Use Apartment — floor plan",
		description: "A Mixed use floor plan project done for a client located in Addis Abeba city, Ethiopia..",
		kind: "Apartment",
		src: GALLERY_IMAGES["apartment-terrace-render"],
		orientation: "landscape"
	},
	{
		id: "apartment-terrace-plan",
		title: "Mixed Use Apartment — Rendered View",
		description: "A project done for a client located in Addis Abeba city, Ethiopia.",
		kind: "Apartment",
		src: GALLERY_IMAGES["apartment-terrace-plan"],
		orientation: "landscape"
	},
	{
		id: "apartment-terrace-section",
		title: "Ground + 2 Floor Plan",
		description: "A project done for a client located in Addis Abeba city, Ethiopia. ",
		kind: "Apartment",
		src: GALLERY_IMAGES["apartment-terrace-section"],
		orientation: "landscape"
	},
	{
		id: "apartment-courtyard-study",
		title: "Ground+2+Terrace view",
		description: "A project done for a client located in Addis Abeba city, Ethiopia, Around Alem bank ",
		kind: "Apartment",
		src: GALLERY_IMAGES["apartment-courtyard-study"],
		orientation: "landscape"
	},
	{
		id: "brand-mark-study",
		title: "Kara Osam – Your Favorite Fast Food Destination",
		description: "A modern advertising banner created to promote Kara Osam Fast Food and its delicious menu. It combines attractive food images, bold typography, and green-and-black colors to create a strong brand identity.",
		kind: "Graphic Design",
		src: GALLERY_IMAGES["brand-mark-study"],
		orientation: "landscape"
	},
	{
		id: "poster-series",
		title: "Double Cheese Burger – Double the Taste",
		description: "A creative promotional poster featuring a delicious double cheeseburger with juicy beef, melted cheese, and fresh vegetables. The rich colors and bold layout give the design a premium and appetizing look.",
		kind: "Graphic Design",
		src: GALLERY_IMAGES["poster-series"],
		orientation: "portrait"
	},
	{
		id: "editorial-layout",
		title: "Welcome to Kara Osam",
		description: "A welcoming promotional poster introducing Kara Osam Fast Food and its variety of delicious products. The combination of attractive food photography and green-and-white colors creates a fresh and inviting design",
		kind: "Graphic Design",
		src: GALLERY_IMAGES["editorial-layout"],
		orientation: "portrait"
	},
	{
		id: "type-study",
		title: "Chocolate Milkshake – Sweet Indulgence",
		description: "A delicious promotional poster designed to highlight a rich and creamy chocolate milkshake topped with whipped cream and cookies. The chocolate-themed background and visual effects create an attractive and irresistible design.",
		kind: "Graphic Design",
		src: GALLERY_IMAGES["type-study"],
		orientation: "portrait"
	},
	{
		id: "packaging-concept",
		title: "Shawarma – A Taste of PerfectionPackaging concept",
		description: "A mouthwatering promotional design showcasing delicious shawarma wraps filled with juicy grilled meat, fresh vegetables, and tasty sauces. The vibrant colors and attractive food presentation make the poster eye-catching and appetizing.",
		kind: "Graphic Design",
		src: GALLERY_IMAGES["packaging-concept"],
		orientation: "landscape"
	}
];
var apartmentWorks = GALLERY_WORKS.filter((w) => w.kind === "Apartment");
var graphicDesignWorks = GALLERY_WORKS.filter((w) => w.kind === "Graphic Design");
var LAYOUT = [
	"md:col-span-7",
	"md:col-span-4 md:col-start-9 md:mt-32",
	"md:col-span-5 md:col-start-2",
	"md:col-span-6 md:col-start-7 md:mt-20"
];
var GALLERY_LAYOUT = [
	"md:col-span-6",
	"md:col-span-5 md:col-start-8 md:mt-16",
	"md:col-span-5 md:col-start-2",
	"md:col-span-6 md:col-start-7 md:mt-12"
];
function Projects() {
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [lightbox, setLightbox] = (0, import_react.useState)(null);
	const showArchitecture = filter === "All" || CATEGORIES.includes(filter);
	const showApartmentGallery = filter === "All" || filter === "Aparent gallery";
	const showGraphicDesign = filter === "All" || filter === "Graphic Design";
	const architectureList = filter === "All" || filter === "Aparent gallery" || filter === "Graphic Design" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
	const filters = [
		"All",
		...CATEGORIES,
		"Aparent gallery",
		"Graphic Design"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-7xl px-6 pt-20 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "Index"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 text-6xl md:text-8xl",
				children: "Projects"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 flex flex-wrap gap-x-8 gap-y-3 border-y py-5",
				children: filters.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setFilter(c),
					className: `eyebrow transition-colors hover:text-foreground ${filter === c ? "text-foreground underline underline-offset-8" : ""}`,
					children: c
				}, c))
			}),
			showArchitecture && filter !== "Aparent gallery" && filter !== "Graphic Design" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 grid gap-16 md:grid-cols-12 md:gap-x-10",
				children: architectureList.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
					project: p,
					index: i,
					className: architectureList.length > 1 ? LAYOUT[i % 4] ?? "" : "md:col-span-8"
				}, p.slug))
			}, `arch-${filter}`),
			showApartmentGallery && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: filter === "All" ? "mt-28 border-t pt-20" : "mt-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-12 max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Gallery"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 text-4xl md:text-6xl",
							children: "Aparent gallery"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-muted-foreground",
							children: "Selected apartment images — renders, plans, and studies with a short note for each."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-16 md:grid-cols-12 md:gap-x-10",
					children: apartmentWorks.map((work, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryPiece, {
						work,
						index: i,
						onOpen: (index) => setLightbox({
							works: apartmentWorks,
							index
						}),
						className: GALLERY_LAYOUT[i % 4] ?? "md:col-span-6"
					}, work.id))
				})]
			}),
			showGraphicDesign && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: filter === "All" || showApartmentGallery ? "mt-28 border-t pt-20" : "mt-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-12 max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Gallery"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 text-4xl md:text-6xl",
							children: "Graphic design"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-muted-foreground",
							children: "Brand, poster, editorial, and packaging work — each piece with a brief description."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-16 md:grid-cols-12 md:gap-x-10",
					children: graphicDesignWorks.map((work, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryPiece, {
						work,
						index: i,
						onOpen: (index) => setLightbox({
							works: graphicDesignWorks,
							index
						}),
						className: GALLERY_LAYOUT[i % 4] ?? "md:col-span-6"
					}, work.id))
				})]
			}),
			lightbox && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbox, {
				images: lightbox.works.map((w) => ({
					src: w.src,
					caption: `${w.title} — ${w.description}`
				})),
				index: lightbox.index,
				onIndex: (index) => setLightbox({
					...lightbox,
					index
				}),
				onClose: () => setLightbox(null)
			})
		]
	});
}
//#endregion
export { Projects as component };
