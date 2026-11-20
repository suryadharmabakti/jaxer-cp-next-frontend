"use client";

import { useEffect } from "react";
import type { GalleryItem } from "@/lib/gallery";

type Props = {
  items: GalleryItem[];
  index: number | null;
  onChange: (index: number | null) => void;
};

export default function Lightbox({ items, index, onChange }: Props) {
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") onChange((index! + 1) % items.length);
      if (e.key === "ArrowLeft") onChange((index! - 1 + items.length) % items.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, index, items.length, onChange]);

  if (!open) return null;
  const item = items[index];

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col bg-brand-dark/95 text-white"
      onClick={() => onChange(null)}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div className="flex items-center justify-between px-6 py-4 text-sm text-white/70">
        <span className="tabular-nums">
          {index + 1} / {items.length}
        </span>
        <button type="button" onClick={() => onChange(null)} className="hover:text-white">
          Close ✕
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center px-4 md:px-16" onClick={(e) => e.stopPropagation()}>
        <img src={encodeURI(item.src)} alt={item.title} className="max-h-full max-w-full object-contain" />
      </div>

      <div
        className="mx-auto flex w-full max-w-6xl items-end justify-between gap-6 px-6 py-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="font-medium">{item.title}</p>
          <p className="mt-1 text-sm text-white/60">{item.desc}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => onChange((index - 1 + items.length) % items.length)}
            className="h-10 w-10 clip-corner-sm border border-white/20 hover:bg-white/10"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => onChange((index + 1) % items.length)}
            className="h-10 w-10 clip-corner-sm border border-white/20 hover:bg-white/10"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
