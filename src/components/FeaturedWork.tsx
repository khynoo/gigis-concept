"use client";

import { useState } from "react";
import { GalleryGrid } from "./GalleryGrid";
import { photoBoothPhotos, contentReels } from "@/lib/site-media";

const tabs = [
  { key: "booth", label: "Photo Booth", items: photoBoothPhotos },
  { key: "reels", label: "Content Creation", items: contentReels },
] as const;

/** Gallery page: Genay's featured photo booth pictures and content reels. */
export function FeaturedWork() {
  const [active, setActive] = useState<(typeof tabs)[number]["key"]>("booth");
  const shown = tabs.find((t) => t.key === active)!.items;

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={active === t.key}
            onClick={() => setActive(t.key)}
            className={`px-5 py-2 text-[11px] tracking-[0.15em] uppercase transition-colors ${
              active === t.key ? "bg-brand-900 text-white" : "bg-brand-200 text-brand-900 hover:bg-brand-300"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {/* key resets the grid (and any open video) when switching tabs */}
      <GalleryGrid key={active} photos={shown} />
    </div>
  );
}
