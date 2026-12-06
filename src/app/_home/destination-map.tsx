"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import styles from "../landing.module.css";
import { indiaOutline } from "./india-outline";

export type MapDestination = {
  destination: string;
  place: string;
  region: string;
  photo: { src: string; alt: string };
  trips: { slug: string; title: string }[];
};

// Linear fit of the outline's projection (550 × 590 canvas).
const project = (lon: number, lat: number): [number, number] => [191.56 + (lon - 78.27) * 16.98, 143.11 + (30.09 - lat) * 18.09];

/** Lon/lat, plus where the photo bubble floats relative to the pin. */
const places: Record<string, { at: [number, number]; bubble?: [number, number] }> = {
  "Rishikesh, Uttarakhand": { at: [78.27, 30.09], bubble: [5, -61] },
  "Udaipur, Rajasthan": { at: [73.71, 24.58], bubble: [0, -39] },
  "Harishchandragad, Maharashtra": { at: [73.78, 19.39], bubble: [58, -30] },
  "Vagamon, Kerala": { at: [76.9, 9.69], bubble: [0, -37] },
};

const R = 29;
const trees = [[139, 174], [250, 192], [217, 268], [272, 320], [130, 385], [148, 429], [201, 484], [301, 347]];
const rivers = [
  "M192 143 C207 161 206 175 228 181 S256 205 272 207 S300 212 304 229 S333 242 339 255 S357 272 372 283",
  "M517 185 Q494 187 480 198 T452 214 Q440 220 421 219 T385 236",
  "M108 302 Q127 298 142 307 T175 320 T200 315 T226 322 T258 312 T282 309 T304 289 T337 275",
  "M112 370 Q125 354 145 366 T172 385 T204 382 T236 373 T260 362 T285 357",
  "M150 465 Q172 457 184 465 T205 450 T227 435",
];

/** Smooth curve through points (Catmull-Rom as cubic Béziers). */
function smooth(pts: [number, number][]) {
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]];
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

export function DestinationMap({ items }: { items: MapDestination[] }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const placed = items.filter((d) => places[d.destination]).map((d) => {
    const { at, bubble } = places[d.destination];
    const [x, y] = project(...at);
    return { ...d, at: [x, y] as [number, number], b: bubble ? ([x + bubble[0], y + bubble[1]] as [number, number]) : null };
  });
  // Start at the northern end, where the trail begins.
  const [active, setActive] = useState(() => placed.reduce((n, d, i) => (d.at[1] < placed[n].at[1] ? i : n), 0));
  const current = placed[active];
  if (!current) return null;

  const chain = placed.map((d, i) => ({ at: d.at, i })).sort((a, b) => a.at[1] - b.at[1]);
  const panelId = `${uid}-panel`;

  return (
    <div className={styles.mapLayout}>
      <div className={styles.mapCanvas}>
        <svg className={styles.mapSvg} viewBox="0 0 550 590" role="group" aria-label="Illustrated map of India">
          <defs>
            <path id={`${uid}-india`} d={indiaOutline} />
            <clipPath id={`${uid}-land`}><use href={`#${uid}-india`} /></clipPath>
            <pattern id={`${uid}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
              <path d="M0 0V6" stroke="#879664" strokeOpacity=".22" strokeWidth=".7" />
            </pattern>
            <filter id={`${uid}-shadow`} x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.3" floodColor="#544328" floodOpacity=".28" />
            </filter>
            {placed.map((d, i) => d.b && (
              <clipPath key={i} id={`${uid}-c${i}`}><circle cx={d.b[0]} cy={d.b[1]} r={R} /></clipPath>
            ))}
          </defs>

          <g aria-hidden="true">
            <use href={`#${uid}-india`} className={styles.mapLand} />
            <use href={`#${uid}-india`} fill={`url(#${uid}-hatch)`} />
            <g clipPath={`url(#${uid}-land)`} className={styles.mapRiver}>{rivers.map((d) => <path key={d} d={d} />)}</g>
            <g clipPath={`url(#${uid}-land)`}>
              {trees.map(([x, y]) => (
                <g key={x + "-" + y} transform={`translate(${x} ${y})`} className={styles.mapTree}><path d="M0 3V10" /><circle r="5" /></g>
              ))}
            </g>
            <g className={styles.mapWaves}><path d="M16 414q12-9 24 0t24 0M39 434q12-9 24 0t24 0M357 385q12-9 24 0t24 0t24 0M382 405q12-9 24 0t24 0" /></g>
            {/* One trail through every place, north to south; it redraws when a place is picked. */}
            <path key={current.destination} d={smooth(chain.map((c) => c.at))} className={styles.mapRoute} pathLength={1} />
          </g>

          {placed.map((d, i) => {
            const [x, y] = d.at;
            const on = i === active;
            return (
              <g
                key={d.destination}
                className={styles.mapMarker}
                data-active={on || undefined}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-controls={panelId}
                aria-label={`${d.place}, ${d.region}`}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(i); }
                }}
              >
                {d.b && <>
                  <path className={styles.mapLeader} d={`M${x} ${y} Q${d.b[0]} ${(y + d.b[1]) / 2} ${d.b[0]} ${d.b[1]}`} />
                  <circle className={styles.mapCheckpoint} cx={x} cy={y} r="4.8" />
                  <g className={styles.mapBubble} style={{ transformOrigin: `${d.b[0]}px ${d.b[1]}px` }}>
                    <circle cx={d.b[0]} cy={d.b[1]} r={R + 1} fill="#fffdf5" filter={`url(#${uid}-shadow)`} />
                    <image href={d.photo.src} x={d.b[0] - R} y={d.b[1] - R} width={R * 2} height={R * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${uid}-c${i})`} />
                    <circle className={styles.mapRing} cx={d.b[0]} cy={d.b[1]} r={R} />
                  </g>
                </>}
                <g className={styles.mapPinG} data-solo={!d.b || undefined} transform={`translate(${x} ${y})${d.b ? "" : " scale(.8)"}`}>
                  <ellipse className={styles.mapHalo} cy="1" rx="13" ry="4" />
                  <path className={styles.mapPinShape} filter={`url(#${uid}-shadow)`} d="M0 0 C-5 -7 -10 -13 -10 -19 A10 10 0 0 1 10 -19 C10 -13 5 -7 0 0Z" />
                  <circle className={styles.mapPinDot} cy="-19" r="3.4" />
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      <article id={panelId} className={styles.mapCard} aria-live="polite">
        <figure key={current.photo.src} className={styles.mapCardPhoto}>
          <Image src={current.photo.src} alt={current.photo.alt} fill sizes="(min-width: 900px) 600px, 90vw" />
        </figure>
        <div key={current.destination} className={styles.mapCardBody}>
          <Link className={styles.mapCardTitle} href={"/explore?destination=" + encodeURIComponent(current.destination)}>
            <small>{current.region}</small>
            <strong>{current.place}</strong>
            <ArrowRight size={26} strokeWidth={1.8} aria-hidden="true" />
          </Link>
          <ul className={styles.mapTrips}>
            {current.trips.map((t) => (
              <li key={t.slug}><Link href={`/trips/${t.slug}`}>{t.title}<ArrowRight size={22} strokeWidth={1.8} aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}
