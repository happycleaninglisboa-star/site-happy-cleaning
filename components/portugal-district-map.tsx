"use client"

import { useMemo } from "react"

export type District = { id: string; name: string; d: string }

export type PortugalDistrictMapProps = {
  /** Full SVG text to parse (Paclopes Public Domain SVG). */
  rawSvg: string
  /** Slugs of the districts to highlight (lowercase, no accents). */
  highlightIds?: string[] // e.g., ["lisboa","setubal","evora","faro"]
  width?: number
  height?: number
  className?: string
}

function slugify(name: string) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}

/** Parse <path> from an external SVG, inferring id/name/d */
function parseDistrictsFromRawSvg(svgText: string): District[] {
  try {
    const parser = new DOMParser()
    const doc = parser.parseFromString(svgText, "image/svg+xml")
    const paths = Array.from(doc.querySelectorAll("path"))
    const out: District[] = []
    for (const p of paths) {
      const d = p.getAttribute("d")
      if (!d) continue
      let name =
        p.getAttribute("data-name") ||
        p.getAttribute("aria-label") ||
        p.getAttribute("inkscape:label") ||
        p.getAttribute("id") ||
        "Distrito"
      name = name
        .replace(/_/g, " ")
        .replace(/\b(distrito|district|dist|pt)\b/gi, "")
        .replace(/\s+/g, " ")
        .trim()
      const id = slugify(name || "distrito")
      out.push({ id, name: name || id, d })
    }
    return out
  } catch {
    return []
  }
}

/** Mainland (18) whitelist to exclude Madeira/Açores and any noise */
const MAINLAND = [
  "Aveiro",
  "Beja",
  "Braga",
  "Bragança",
  "Castelo Branco",
  "Coimbra",
  "Évora",
  "Faro",
  "Guarda",
  "Leiria",
  "Lisboa",
  "Portalegre",
  "Porto",
  "Santarém",
  "Setúbal",
  "Viana do Castelo",
  "Vila Real",
  "Viseu",
]
const MAINLAND_SLUGS = new Set(MAINLAND.map((n) => slugify(n)))

function filterMainland(districts: District[]): District[] {
  const seen = new Set<string>()
  return districts.filter((d) => {
    const ok = MAINLAND_SLUGS.has(slugify(d.name))
    if (!ok) return false
    if (seen.has(d.id)) return false
    seen.add(d.id)
    return true
  })
}

export function PortugalDistrictMap({
  rawSvg,
  highlightIds = ["lisboa", "setubal", "evora", "faro"],
  width = 600,
  height = 900,
  className = "",
}: PortugalDistrictMapProps) {
  const parsed = useMemo(() => parseDistrictsFromRawSvg(rawSvg), [rawSvg])
  const list = useMemo(() => filterMainland(parsed), [parsed])
  const highlightSet = useMemo(() => new Set(highlightIds), [highlightIds])

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height="auto"
      role="img"
      aria-label="Mapa de Portugal por distritos (continente)"
      className={`w-full h-auto ${className}`}
    >
      <style>{`
        .district { fill: #e5e7eb; stroke: #9ca3af; stroke-width: 1; transition: transform .18s ease, fill .18s ease; }
        .district--active { fill: #35D0C4; stroke: #0f766e; }
        .district--active:hover { transform: scale(1.05); transform-origin: center; }
        .label { font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Inter, "Helvetica Neue", Arial;
                 font-size: 12px; fill: #0f172a; text-anchor: middle; pointer-events: none; font-weight: 600; }
      `}</style>

      <rect x={0} y={0} width={width} height={height} fill="#f8fafc" />

      <g>
        {list.map((dist) => {
          const isActive = highlightSet.has(dist.id)
          return (
            <g key={dist.id}>
              <path
                id={dist.id}
                data-district={dist.name}
                d={dist.d}
                className={`district ${isActive ? "district--active" : ""}`}
              >
                <title>{isActive ? dist.name : ""}</title>
              </path>
            </g>
          )
        })}

        {/* Centered labels for the four highlighted districts only (computed via bbox on client render) */}
        {typeof document !== "undefined" &&
          list.map((dist) => {
            if (!highlightSet.has(dist.id)) return null
            const el = document.getElementById(dist.id) as SVGGraphicsElement | null
            if (!el) return null
            const b = el.getBBox()
            const cx = b.x + b.width / 2
            const cy = b.y + b.height / 2
            return (
              <text key={`label-${dist.id}`} className="label" x={cx} y={cy}>
                {dist.name}
              </text>
            )
          })}
      </g>
    </svg>
  )
}
