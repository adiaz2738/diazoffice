"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import Link from "next/link";
import type { NeighborhoodWithHistory } from "@/lib/neighborhoods-data";

// Custom marker: a simple ink-ringed dot in the KW red, styled with plain CSS
// so we don't need to bundle Leaflet's default marker image assets.
const markerIcon = L.divIcon({
  className: "",
  html: `<span style="
    display:block;
    width:16px;
    height:16px;
    border-radius:9999px;
    background:#ce011f;
    border:3px solid #fafaf8;
    box-shadow:0 0 0 1.5px #0a0a0a;
  "></span>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -10],
});

export function NeighborhoodMap({
  neighborhoods,
  lang = "en",
}: {
  neighborhoods: NeighborhoodWithHistory[];
  lang?: "en" | "es";
}) {
  const homesLabel = lang === "es" ? "Casas y precios →" : "Homes and prices →";
  const historyLabel = lang === "es" ? "Leer la historia →" : "Read the history →";
  // Rough centroid over Monterey County / the coast.
  const center: [number, number] = [36.68, -121.85];

  return (
    <MapContainer
      center={center}
      zoom={10}
      scrollWheelZoom={false}
      style={{ width: "100%", height: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      {neighborhoods.map((n) => (
        <Marker key={n.slug} position={[n.lat, n.lng]} icon={markerIcon}>
          <Popup>
            <p className="font-semibold mb-1">{n.name}</p>
            <p className="text-sm mb-2">{n.blurb}</p>
            {(n.townHref || n.hasTownPage) && (
              <p className="mb-1">
                <Link href={n.townHref ?? `/neighborhoods/${n.slug}`}>{homesLabel}</Link>
              </p>
            )}
            {(n.historyHref || n.historySlug) && (
              <Link href={n.historyHref ?? `/blog/${n.historySlug}`}>{historyLabel}</Link>
            )}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
