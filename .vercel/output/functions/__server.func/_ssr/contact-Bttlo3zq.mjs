import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as SOCIALS } from "./socials-CJFeHOEM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-Bttlo3zq.js
var import_jsx_runtime = require_jsx_runtime();
var EMAIL = "Kedivahussa74@gmail.com";
function Contact() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-7xl px-6 pt-20 md:px-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-16 md:grid-cols-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Studios & Clients"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 text-5xl leading-none md:text-7xl",
						children: "Let's build something considered."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-8 max-w-xl text-lg text-muted-foreground",
						children: "Hiring for a studio role, planning a home, or looking for a collaborator on a competition? Reach out directly by email or socials."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-12 divide-y border-y",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `mailto:${EMAIL}`,
							className: "flex justify-between py-5 hover:opacity-70",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: EMAIL })]
						}), SOCIALS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: s.href,
							target: "_blank",
							rel: "noreferrer",
							"aria-label": s.label,
							className: "flex items-center justify-between py-5 hover:opacity-70",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3 eyebrow",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { size: 16 }), s.label]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [s.handle, " ↗"] })]
						}, s.label))]
					})
				]
			})
		})
	});
}
//#endregion
export { Contact as component };
