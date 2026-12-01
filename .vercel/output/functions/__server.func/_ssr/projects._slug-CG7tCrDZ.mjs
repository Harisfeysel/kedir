import { c as lazyRouteComponent, l as createFileRoute, p as notFound } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as getProject } from "./projects-DQg38VsN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects._slug-CG7tCrDZ.js
var $$splitComponentImporter = () => import("./projects._slug-DnHaxEYU.mjs");
var $$splitNotFoundComponentImporter = () => import("./projects._slug-BafHx9sy.mjs");
var Route = createFileRoute("/projects/$slug")({
	loader: ({ params }) => {
		const project = getProject(params.slug);
		if (!project) throw notFound();
		return { slug: project.slug };
	},
	head: ({ loaderData }) => {
		const p = loaderData ? getProject(loaderData.slug) : void 0;
		const title = p ? `${p.title} — Kedir Hussien` : "Project not found — Kedir Hussien";
		const desc = p?.summary ?? "This project could not be found.";
		return { meta: [
			{ title },
			{
				name: "description",
				content: desc
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: desc
			},
			{
				property: "og:type",
				content: "article"
			}
		] };
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
