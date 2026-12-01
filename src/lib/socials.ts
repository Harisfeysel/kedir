import { Instagram } from "lucide-react";
import { createElement } from "react";

function TelegramIcon({ size = 16 }: { size?: number }) {
  return createElement(
    "svg",
    { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true },
    createElement("path", {
      d: "M21.7 3.3 18.5 20c-.2 1.2-.9 1.5-1.8.9l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.3L6.1 13.7l-4.8-1.5c-1-.3-1-1 .2-1.5L20.3 3c.9-.3 1.6.2 1.4 1.3Z",
    }),
  );
}

export const SOCIALS = [
  {
    label: "Instagram",
    handle: "@kedirhussien",
    href: "https://www.instagram.com/kediva_kh",
    icon: Instagram,
  },
  // Replace both values below with your real Telegram username and profile link.
  {
    label: "Telegram",
    handle: "@kediva",
    href: "https://t.me/kediva",
    icon: TelegramIcon,
  },
] as const;
