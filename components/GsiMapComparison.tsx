import type { LatLngLiteral } from "leaflet";
import Router from "next/router";
import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import styles from "@/styles/GsiMapComparison.module.css";

type MapView = LatLngLiteral & { zoom: number };

const defaultView = { lat: 35.68294, lng: 139.76778, zoom: 14 };
const minZoom = 0;
const maxZoom = 18;
const crosshairStorageKey = "gsi:showCrosshair";

const fields = [
  { name: "lat", label: "緯度", min: -90, max: 90, step: "any" },
  { name: "lng", label: "経度", min: -180, max: 180, step: "any" },
  { name: "zoom", label: "ズーム", min: minZoom, max: maxZoom, step: 1 },
] as const;

const layers = [
  { id: "std", label: "標準地図" },
  {
    id: "lum200k",
    label: "20万分1土地利用図（1982～1983年）",
    legend: "https://cyberjapandata.gsi.go.jp/legend/lum200k_legend.jpg",
  },
  {
    id: "lcm25k_2012",
    label: "数値地図25000（土地条件）",
    legend: "https://cyberjapandata.gsi.go.jp/legend/lcm25k_2012/lc_legend.pdf",
  },
  { id: "relief", label: "色別標高図" },
];

const cities = [
  { name: "札幌", lat: 43.068611, lng: 141.350778 },
  { name: "仙台", lat: 38.260278, lng: 140.882222 },
  { name: "新潟", lat: 37.912028, lng: 139.061889 },
  { name: "東京", lat: defaultView.lat, lng: defaultView.lng },
  { name: "名古屋", lat: 35.170694, lng: 136.881637 },
  { name: "大阪", lat: 34.701889, lng: 135.494972 },
  { name: "広島", lat: 34.39775, lng: 132.475472 },
  { name: "博多", lat: 33.59, lng: 130.420611 },
  { name: "那覇", lat: 26.206472, lng: 127.65225 },
];

function readInitialView(): MapView {
  const params = new URLSearchParams(window.location.search);
  const view = { ...defaultView };
  for (const { name, min, max, step } of fields) {
    const raw = params.get(name);
    if (!raw?.trim()) continue;

    const value = Number(raw);
    if (
      value >= min &&
      value <= max &&
      (step === "any" || Number.isInteger(value))
    ) {
      view[name] = value;
    }
  }
  return view;
}

function SyncMapView({
  view,
  onViewChange,
}: {
  view: MapView;
  onViewChange: (view: MapView) => void;
}) {
  const map = useMap();
  const syncingZoom = useRef(false);

  useEffect(() => {
    const { lat, lng, zoom } = view;
    const target = map.project([lat, lng], zoom);

    function isAtView(center: LatLngLiteral) {
      // Leaflet rounds animated pans to whole pixels.
      return (
        map.getZoom() === zoom &&
        map.project(center, zoom).distanceTo(target) < 1.5
      );
    }

    function syncView() {
      if (syncingZoom.current || isAtView(map.getCenter())) return;

      syncingZoom.current = map.getZoom() !== zoom;
      map.setView([lat, lng], zoom);
      if (isAtView(map.getCenter())) syncingZoom.current = false;
    }

    syncView();

    function handleMoveEnd() {
      if (syncingZoom.current) {
        // A newer shared view can arrive while Leaflet is still zooming.
        syncingZoom.current = false;
        syncView();
        return;
      }

      const center = map.getCenter();
      if (!isAtView(center)) {
        const { lat, lng } = map.wrapLatLng(center);
        onViewChange({ lat, lng, zoom: map.getZoom() });
      }
    }

    map.on("moveend", handleMoveEnd);
    return () => {
      map.off("moveend", handleMoveEnd);
    };
  }, [map, view, onViewChange]);

  return null;
}

export default function GsiMapComparison() {
  const [view, setView] = useState(readInitialView);
  const [coordinateInput, setCoordinateInput] = useState<{
    name: keyof MapView;
    value: string;
  } | null>(null);
  const [showCrosshair, setShowCrosshair] = useState(() => {
    try {
      return window.localStorage.getItem(crosshairStorageKey) === "true";
    } catch {
      return false;
    }
  });

  function updateCrosshair(checked: boolean) {
    setShowCrosshair(checked);
    try {
      window.localStorage.setItem(crosshairStorageKey, String(checked));
    } catch {
      // Keep the checkbox usable when browser storage is unavailable.
    }
  }

  useEffect(() => {
    const url = new URL(window.location.href);
    for (const { name } of fields) {
      url.searchParams.set(name, String(view[name]));
    }
    if (url.href !== window.location.href) {
      void Router.replace(url.pathname + url.search + url.hash, undefined, {
        shallow: true,
        scroll: false,
      });
    }
  }, [view]);

  return (
    <div className={styles.comparison}>
      <header className={styles.controls}>
        <div className={styles.coordinates}>
          {fields.map(({ name, label, min, max, step }) => (
            <label key={name}>
              {label}
              <input
                name={name}
                type="number"
                min={min}
                max={max}
                step={step}
                value={
                  coordinateInput?.name === name
                    ? coordinateInput.value
                    : view[name]
                }
                onChange={(event) => {
                  const { value, valueAsNumber, validity } =
                    event.currentTarget;
                  setCoordinateInput({ name, value });
                  if (validity.valid && Number.isFinite(valueAsNumber)) {
                    setView((current) => ({
                      ...current,
                      [name]: valueAsNumber,
                    }));
                  }
                }}
                onBlur={() => setCoordinateInput(null)}
              />
            </label>
          ))}
        </div>
        <label>
          <input
            type="checkbox"
            checked={showCrosshair}
            onChange={(event) => updateCrosshair(event.target.checked)}
          />
          十字線
        </label>
      </header>
      <section
        aria-label="複数地図同時閲覧ツール"
        className={
          showCrosshair ? `${styles.maps} ${styles.crosshair}` : styles.maps
        }
      >
        {layers.map(({ id, label, legend }) => (
          <MapContainer
            key={id}
            className={styles.map}
            center={[view.lat, view.lng]}
            zoom={view.zoom}
            minZoom={minZoom}
            maxZoom={maxZoom}
          >
            <SyncMapView view={view} onViewChange={setView} />
            <TileLayer
              url={`https://cyberjapandata.gsi.go.jp/xyz/${id}/{z}/{x}/{y}.png`}
              attribution={
                `<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener noreferrer">地理院タイル</a> ${label}` +
                (legend
                  ? ` <a href="${legend}" target="_blank" rel="noopener noreferrer">凡例</a>`
                  : "")
              }
            />
          </MapContainer>
        ))}
      </section>
      <footer className={styles.controls}>
        {cities.map(({ name, lat, lng }) => (
          <button
            key={name}
            type="button"
            onClick={() =>
              setView((current) => ({ lat, lng, zoom: current.zoom }))
            }
          >
            {name}
          </button>
        ))}
      </footer>
    </div>
  );
}
