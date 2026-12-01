import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { d as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as PROJECTS } from "./projects-DQg38VsN.mjs";
import { t as ProjectCard } from "./project-card-BAS4kGDr.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DGFSYgJO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var diagram_default = "/assets/diagram-DtvyNibI.jpg";
function Home() {
	const [a, b, c, d] = PROJECTS;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "blueprint-grid relative overflow-hidden border-b",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": true,
			className: "pointer-events-none absolute inset-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: diagram_default,
				"data-drawing": true,
				alt: "",
				loading: "eager",
				decoding: "async",
				fetchPriority: "low",
				className: "absolute left-[48%] top-1/2 h-[140%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.38] mix-blend-multiply [mask-image:radial-gradient(ellipse_46%_46%_at_50%_50%,#000_6%,transparent_66%)] dark:opacity-[0.30] dark:mix-blend-screen md:left-[52%]"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-24 md:grid-cols-12 md:px-10 md:pb-32 md:pt-36",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-9",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow fade-up",
						children: "B.Arch Graduate · Available 2026"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "fade-up mt-6 text-6xl leading-[0.95] md:text-8xl lg:text-[9rem]",
						style: { animationDelay: "30ms" },
						children: "Kedir Hussien"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "fade-up mt-8 max-w-xl text-lg text-muted-foreground md:text-xl",
						style: { animationDelay: "60ms" },
						children: "Designing spatial experiences bridging form, context, and sustainability."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fade-up mt-10 flex flex-wrap gap-4",
						style: { animationDelay: "90ms" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							className: "rounded-none px-8 tracking-widest uppercase text-xs h-12",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/projects",
								children: "View Projects"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							variant: "outline",
							className: "rounded-none bg-transparent px-8 tracking-widest uppercase text-xs h-12",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								children: "Get in Touch"
							})
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden md:col-span-3 md:flex md:flex-col md:justify-end md:gap-6 md:border-l md:pl-6",
				children: [
					["07", "Selected projects"],
					["07", "Design tools"],
					["2026", "Graduated"]
				].map(([n, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-4xl",
					children: n
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: l
				})] }, l))
			})]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-7xl px-6 pt-24 md:px-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-14 flex items-end justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-4xl md:text-6xl",
				children: "Selected work"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/projects",
				className: "eyebrow hover:text-foreground",
				children: "All projects →"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-16 md:grid-cols-12 md:gap-x-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
					project: a,
					index: 0,
					className: "md:col-span-7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
					project: b,
					index: 1,
					className: "md:col-span-4 md:col-start-9 md:mt-40"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
					project: d,
					index: 2,
					className: "md:col-span-4 md:col-start-2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
					project: c,
					index: 3,
					className: "md:col-span-6 md:col-start-7 md:mt-24"
				})
			]
		})]
	})] });
}
//#endregion
export { Home as component };
