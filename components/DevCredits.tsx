"use client";

import { useEffect } from "react";

type Developer = { name: string; label: string; url: string };

/**
 * Reads the team from NEXT_PUBLIC_DEVELOPERS, formatted as
 * "Name|Label|URL;Name|Label|URL". Label and URL are optional.
 */
export function getDevelopers(): Developer[] {
  const raw = process.env.NEXT_PUBLIC_DEVELOPERS ?? "";
  return raw
    .split(";")
    .map((entry) => entry.split("|").map((part) => part.trim()))
    .filter(([name]) => name)
    .map(([name, label = "", url = ""]) => ({ name, label, url }));
}

export default function DevCredits({ onClose }: { onClose: () => void }) {
  const developers = getDevelopers();
  const company = process.env.NEXT_PUBLIC_DEVELOPER_COMPANY;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dev-credits-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex font-sans items-center justify-center bg-ink/50 px-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="word-in relative w-full max-w-md rounded-3xl bg-white px-8 pb-6 pt-10 text-ink shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-6 top-6 text-2xl leading-none text-muted transition-colors hover:text-ink"
        >
          ×
        </button>

        <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-muted">Created by</p>
        <h2 id="dev-credits-title" className="mt-2 text-center text-2xl font-semibold">
          Development Team
        </h2>

        <ul className="mt-8 border-t border-line">
          {developers.map((d) => (
            <li key={d.name} className="flex items-center justify-between gap-4 border-b border-line py-4">
              <span className="text-[15px]">{d.name}</span>
              {d.url && (
                <a
                  href={d.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-sm text-muted transition-colors hover:text-brand"
                >
                  {d.label || "Profile"} →
                </a>
              )}
            </li>
          ))}
        </ul>

        {company && <p className="mt-6 text-center text-sm text-muted">{company}</p>}
      </div>
    </div>
  );
}
