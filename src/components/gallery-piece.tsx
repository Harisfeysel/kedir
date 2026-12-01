import type { GalleryWork } from "@/lib/gallery-works";

export function GalleryPiece({
  work,
  index,
  onOpen,
  className = "",
}: {
  work: GalleryWork;
  index: number;
  onOpen: (index: number) => void;
  className?: string;
}) {
  const tall = work.orientation === "portrait";
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className={`group block w-full cursor-zoom-in text-left fade-up ${className}`}
      style={{ animationDelay: `${Math.min(index * 30, 90)}ms` }}
    >
      <div className={`overflow-hidden bg-muted ${tall ? "aspect-[4/5]" : "aspect-[3/2]"}`}>
        <img
          src={work.src}
          alt={work.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 border-t pt-3">
        <p className="eyebrow">{work.kind}</p>
        <h3 className="mt-2 text-2xl md:text-3xl">{work.title}</h3>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">{work.description}</p>
      </div>
    </button>
  );
}
