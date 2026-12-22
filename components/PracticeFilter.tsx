"use client";

import { useState } from "react";
import { groupLabel, practices, type PracticeGroup } from "@/lib/content";
import { PracticeCard } from "@/components/ui";

const filters: { key: "all" | PracticeGroup; label: string }[] = [
  { key: "all", label: "All" },
  { key: "litigation", label: groupLabel.litigation },
  { key: "advisory", label: groupLabel.advisory },
];

export default function PracticeFilter() {
  const [active, setActive] = useState<"all" | PracticeGroup>("all");
  const shown = practices.filter((p) => active === "all" || p.groups.includes(active));

  return (
    <>
      <div role="group" aria-label="Filter practice areas" className="mt-8 flex flex-wrap gap-2.5">
        {filters.map((f) => (
          <button key={f.key} aria-pressed={active === f.key} onClick={() => setActive(f.key)}
            className="min-h-11 border border-forest-950 px-5 text-[13px] font-semibold uppercase leading-none tracking-[0.16em] text-forest-950 aria-pressed:bg-forest-950 aria-pressed:text-cream">
            {f.label}
          </button>
        ))}
      </div>
      <div className="mt-11 grid gap-5 md:grid-cols-2">
        {shown.map((p) => <PracticeCard key={p.slug} p={p} index={practices.indexOf(p)} href="/contact" anchor cta="Contact" />)}
      </div>
    </>
  );
}
