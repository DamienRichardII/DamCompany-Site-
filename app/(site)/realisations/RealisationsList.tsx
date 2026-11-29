"use client";

import { useState } from "react";
import Image from "next/image";
import type { ShowcaseItem } from "@/content/showcase";

const FILTERS = [
  "Site internet",
  "Portfolio",
  "Application mobile",
  "Agent IA",
  "IA",
  "Carte de fidélité",
  "Flyer",
  "Carte de visite",
] as const;

const category = (type: string) => type;

export function RealisationsList({ projects }: { projects: ShowcaseItem[] }) {
  const [active, setActive] = useState<string>("Tous");
  const shown = active === "Tous" ? projects : projects.filter((p) => category(p.type) === active);

  return (
    <>
      <style>{`
        .v-rea-filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 24px;padding:0;list-style:none}
        .v-rea-filter{font:inherit;font-size:14px;font-weight:600;padding:9px 16px;border-radius:999px;border:1px solid rgba(0,0,0,.18);background:transparent;color:inherit;cursor:pointer;transition:background .15s,color .15s,border-color .15s}
        .v-rea-filter:hover{border-color:currentColor}
        .v-rea-filter[aria-pressed="true"]{background:#111;color:#fff;border-color:#111}
        .v-rea-select{display:none;width:100%;margin:0 0 20px;font:inherit;font-size:15px;font-weight:600;padding:12px 44px 12px 16px;border-radius:12px;border:1px solid rgba(0,0,0,.18);color:inherit;cursor:pointer;appearance:none;-webkit-appearance:none;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23111' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat right 16px center}
        @media (max-width:720px){.v-rea-filters{display:none}.v-rea-select{display:block}}
        .v-rea-empty{padding:48px 0;text-align:center;opacity:.65}
      `}</style>
      <select
        className="v-rea-select"
        aria-label="Filtrer les réalisations"
        value={active}
        onChange={(e) => setActive(e.target.value)}
      >
        {["Tous", ...FILTERS].map((f) => (
          <option key={f} value={f}>
            {f}
          </option>
        ))}
      </select>
      <ul className="v-rea-filters" aria-label="Filtrer les réalisations">
        {["Tous", ...FILTERS].map((f) => (
          <li key={f}>
            <button
              type="button"
              className="v-rea-filter"
              aria-pressed={active === f}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          </li>
        ))}
      </ul>

      {shown.length === 0 ? (
        <p className="v-rea-empty">Bientôt de nouvelles réalisations dans cette catégorie.</p>
      ) : (
        <ul className="v-rea-list">
          {shown.map((p, i) => (
            <li key={p.file}>
              <article className="v-rea-card">
                <Image
                  src={`/images/projets/${p.file}.webp`}
                  alt={`${p.name} — ${p.type}`}
                  fill
                  sizes="(min-width: 1400px) 1280px, 94vw"
                  priority={i < 2}
                  style={{ objectFit: "cover", objectPosition: "top" }}
                />
                <div className="v-rea-info">
                  <h2>{p.name}</h2>
                  <span className="v-rea-type">{p.type}</span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
