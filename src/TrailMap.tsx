import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Trail } from "./data";

const pin = L.divIcon({
  className: "pin",
  html: `<span></span>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const pinOn = L.divIcon({
  className: "pin on",
  html: `<span></span>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

export function TrailMap({
  trails,
  focusId,
  onSelect,
}: {
  trails: Trail[];
  focusId?: string;
  onSelect?: (id: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!ref.current || mapRef.current) return;
    const map = L.map(ref.current, { scrollWheelZoom: false, attributionControl: true });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
    }).addTo(map);
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) map.removeLayer(layer);
    });
    const bounds = L.latLngBounds([]);
    trails.forEach((t) => {
      bounds.extend([t.lat, t.lng]);
      L.marker([t.lat, t.lng], { icon: t.id === focusId ? pinOn : pin })
        .addTo(map)
        .bindTooltip(t.name)
        .on("click", () => onSelect?.(t.id));
    });
    if (trails.length === 1) map.setView([trails[0].lat, trails[0].lng], 13);
    else if (bounds.isValid()) map.fitBounds(bounds.pad(0.18));
    setTimeout(() => map.invalidateSize(), 80);
  }, [trails, focusId, onSelect]);

  return <div className="leaflet-host" ref={ref} />;
}
