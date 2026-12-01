import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { a as Instagram } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/socials-CJFeHOEM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function TelegramIcon({ size = 16 }) {
	return (0, import_react.createElement)("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "currentColor",
		"aria-hidden": true
	}, (0, import_react.createElement)("path", { d: "M21.7 3.3 18.5 20c-.2 1.2-.9 1.5-1.8.9l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.3L6.1 13.7l-4.8-1.5c-1-.3-1-1 .2-1.5L20.3 3c.9-.3 1.6.2 1.4 1.3Z" }));
}
var SOCIALS = [{
	label: "Instagram",
	handle: "@kedirhussien",
	href: "https://www.instagram.com/kediva_kh",
	icon: Instagram
}, {
	label: "Telegram",
	handle: "@kediva",
	href: "https://t.me/kediva",
	icon: TelegramIcon
}];
//#endregion
export { SOCIALS as t };
