import { useEffect, useState } from "react";

export type LightboxImage = { src: string; caption: string };

export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const img = images[index]!;

  useEffect(() => {
    setZoom(false);
    const onKey = (e: KeyboardEvent) => {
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
  }, [index, images.length, onClose, onIndex]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-overlay text-background animate-in fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex items-center justify-between px-6 py-4">
        <span className="eyebrow text-background/70">
          {index + 1} / {images.length} — {zoom ? "Click to zoom out" : "Click image to zoom"}
        </span>
        <button onClick={onClose} className="eyebrow text-background hover:opacity-70">
          Close ✕
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4">
        <img
          src={img.src}
          alt={img.caption}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setOrigin(
              `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`,
            );
            setZoom(!zoom);
          }}
          style={{ transformOrigin: origin }}
          className={`max-h-[78vh] max-w-full object-contain transition-transform duration-500 ${zoom ? "scale-[2.5] cursor-zoom-out" : "cursor-zoom-in"}`}
        />
        <button
          aria-label="Previous"
          onClick={() => onIndex((index - 1 + images.length) % images.length)}
          className="absolute left-4 text-3xl text-background/70 hover:text-background"
        >
          ←
        </button>
        <button
          aria-label="Next"
          onClick={() => onIndex((index + 1) % images.length)}
          className="absolute right-4 text-3xl text-background/70 hover:text-background"
        >
          →
        </button>
      </div>
      <p className="px-6 py-5 text-center font-display text-xl">{img.caption}</p>
    </div>
  );
}
