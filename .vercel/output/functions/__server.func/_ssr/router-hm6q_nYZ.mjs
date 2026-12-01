import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as Mail, n as Sun, o as House, r as Moon, s as Building2, t as User } from "../_libs/lucide-react.mjs";
import { t as SOCIALS } from "./socials-CJFeHOEM.mjs";
import { c as lazyRouteComponent, d as Link, f as useRouter, i as HeadContent, l as createFileRoute, o as createRouter, r as Scripts, s as Outlet, u as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route$5 } from "./projects._slug-CG7tCrDZ.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-hm6q_nYZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BXDUF4Wj.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function ThemeToggle() {
	const [dark, setDark] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setDark(document.documentElement.classList.contains("dark"));
	}, []);
	const toggle = () => {
		const next = !dark;
		setDark(next);
		document.documentElement.classList.toggle("dark", next);
		localStorage.setItem("theme", next ? "dark" : "light");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		role: "switch",
		"aria-checked": dark,
		onClick: toggle,
		"aria-label": dark ? "Switch to light mode" : "Switch to dark mode",
		title: dark ? "Light mode" : "Dark mode",
		className: "relative inline-flex h-9 w-16 shrink-0 items-center border border-border bg-secondary transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute inset-0 flex items-center justify-between px-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
				size: 13,
				strokeWidth: 1.75,
				className: cn("transition-opacity duration-300", dark ? "opacity-70" : "opacity-0")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
				size: 13,
				strokeWidth: 1.75,
				className: cn("transition-opacity duration-300", dark ? "opacity-0" : "opacity-70")
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: cn("absolute left-1 flex h-7 w-7 items-center justify-center border border-border bg-background text-foreground transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)]", dark ? "translate-x-7" : "translate-x-0"),
			children: dark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
				size: 13,
				strokeWidth: 1.75
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
				size: 13,
				strokeWidth: 1.75
			})
		})]
	});
}
var NAV = [
	{
		to: "/projects",
		label: "Projects",
		icon: Building2
	},
	{
		to: "/about",
		label: "About",
		icon: User
	},
	{
		to: "/contact",
		label: "Contact",
		icon: Mail
	}
];
var TABS = [
	{
		to: "/",
		label: "Home",
		icon: House
	},
	{
		to: "/projects",
		label: "Projects",
		icon: Building2
	},
	{
		to: "/about",
		label: "About",
		icon: User
	},
	{
		to: "/contact",
		label: "Contact",
		icon: Mail
	}
];
function SiteHeader() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					preload: "render",
					className: "font-display text-2xl leading-none",
					children: "Kedir Hussien"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden gap-10 md:flex",
					children: [NAV.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: n.to,
						preload: "render",
						className: "eyebrow transition-colors hover:text-foreground",
						activeProps: { className: "text-foreground" },
						children: n.label
					}, n.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-5 md:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})
				})
			]
		})
	});
}
function MobileTabBar() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "Mobile navigation",
		className: "fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t bg-background/97 backdrop-blur-sm md:hidden",
		children: TABS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: t.to,
			preload: "render",
			className: "flex flex-col items-center gap-1 px-2 py-2.5 text-muted-foreground transition-colors active:bg-muted",
			activeProps: { className: "!text-foreground" },
			activeOptions: { exact: t.to === "/" },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(t.icon, {
				size: 20,
				strokeWidth: 1.5
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[10px] uppercase tracking-widest",
				children: t.label
			})]
		}, t.to))
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "mt-32 border-t",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "© 2026 Kedir Hussien — Architectural Designer"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "inline-flex h-9 items-center border border-border px-4 eyebrow text-muted-foreground transition-colors hover:border-foreground hover:text-foreground",
					href: "mailto:hello@kedirhussien.com",
					children: "Email"
				}), SOCIALS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "inline-flex h-9 w-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground",
					href: s.href,
					target: "_blank",
					rel: "noreferrer",
					"aria-label": s.label,
					title: s.label,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { size: 16 })
				}, s.label))]
			})]
		})
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$4 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Kedir Hussien — Architectural Designer" },
			{
				name: "description",
				content: "Architecture portfolio of Kedir Hussien, M.Arch graduate based in Addis Ababa."
			},
			{
				name: "author",
				content: "Kedir Hussien"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}` } }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$4.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pb-16 md:pb-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "min-h-screen",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileTabBar, {})]
	});
}
var $$splitComponentImporter$3 = () => import("./routes-DGFSYgJO.mjs");
var Route$3 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Kedir Hussien — Architectural Designer, B.Arch" },
		{
			name: "description",
			content: "Portfolio of Kedir Hussien, B.Arch graduate designing spatial experiences bridging form, context and sustainability."
		},
		{
			property: "og:title",
			content: "Kedir Hussien — Architectural Designer"
		},
		{
			property: "og:description",
			content: "Selected dairy, community, high-rise, hospital, and mesjid design work."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./about-_xb-sU7_.mjs");
var Route$2 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "About — Kedir Hussien, Architectural Designer" },
		{
			name: "description",
			content: "Bio, design philosophy and software proficiency of B.Arch graduate Kedir Hussien."
		},
		{
			property: "og:title",
			content: "About — Kedir Hussien"
		},
		{
			property: "og:description",
			content: "Design philosophy and skills of an emerging architectural designer."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./contact-Bttlo3zq.mjs");
var Route$1 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Contact — Kedir Hussien, Architectural Designer" },
		{
			name: "description",
			content: "Hiring, studio roles and project commissions — message architectural designer Kedir Hussien."
		},
		{
			property: "og:title",
			content: "Contact — Kedir Hussien"
		},
		{
			property: "og:description",
			content: "Available for studio roles, commissions and collaborations."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./projects.index-CZXp3oU7.mjs");
var Route = createFileRoute("/projects/")({
	head: () => ({ meta: [
		{ title: "Projects — Kedir Hussien" },
		{
			name: "description",
			content: "Diary and farm, community center, high-rise, hospital, mesjid, aparent, and graphic design work by Kedir Hussien."
		},
		{
			property: "og:title",
			content: "Projects — Kedir Hussien"
		},
		{
			property: "og:description",
			content: "Browse apartment, graphic design, and architectural work."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$3.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$4
});
var AboutRoute = Route$2.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$4
});
var ContactRoute = Route$1.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$4
});
var ProjectsIndexRoute = Route.update({
	id: "/projects/",
	path: "/projects/",
	getParentRoute: () => Route$4
});
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	ContactRoute,
	ProjectsSlugRoute: Route$5.update({
		id: "/projects/$slug",
		path: "/projects/$slug",
		getParentRoute: () => Route$4
	}),
	ProjectsIndexRoute
};
var routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		scrollRestorationBehavior: "instant",
		defaultPreload: "intent",
		defaultPreloadDelay: 50,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
