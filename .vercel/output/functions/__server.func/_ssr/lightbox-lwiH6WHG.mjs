import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lightbox-lwiH6WHG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Lightbox({ images, index, onClose, onIndex }) {
	const [zoom, setZoom] = (0, import_react.useState)(false);
	const [origin, setOrigin] = (0, import_react.useState)("50% 50%");
	const img = images[index];
	(0, import_react.useEffect)(() => {
		setZoom(false);
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
			if (e.key === "ArrowRight") onIndex((index + 1) % images.length);
			if (e.key === "ArrowLeft") onIndex((index - 1 + images.length) % images.length);
		};
		window.addEventListener("keydown", onKey);
		document.body.style.overflow = "hidden";
		return () => {
			window.removeEventListener("keydown", onKey);
			document.body.style.overflow = "";
		};
	}, [
		index,
		images.length,
		onClose,
		onIndex
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex flex-col bg-overlay text-background animate-in fade-in",
		role: "dialog",
		"aria-modal": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-6 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "eyebrow text-background/70",
					children: [
						index + 1,
						" / ",
						images.length,
						" — ",
						zoom ? "Click to zoom out" : "Click image to zoom"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "eyebrow text-background hover:opacity-70",
					children: "Close ✕"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex flex-1 items-center justify-center overflow-hidden px-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: img.src,
						alt: img.caption,
						onClick: (e) => {
							const r = e.currentTarget.getBoundingClientRect();
							setOrigin(`${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`);
							setZoom(!zoom);
						},
						style: { transformOrigin: origin },
						className: `max-h-[78vh] max-w-full object-contain transition-transform duration-500 ${zoom ? "scale-[2.5] cursor-zoom-out" : "cursor-zoom-in"}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-label": "Previous",
						onClick: () => onIndex((index - 1 + images.length) % images.length),
						className: "absolute left-4 text-3xl text-background/70 hover:text-background",
						children: "←"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-label": "Next",
						onClick: () => onIndex((index + 1) % images.length),
						className: "absolute right-4 text-3xl text-background/70 hover:text-background",
						children: "→"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-6 py-5 text-center font-display text-xl",
				children: img.caption
			})
		]
	});
}
//#endregion
export { Lightbox as t };
