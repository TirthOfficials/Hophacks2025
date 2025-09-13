"use client";
import { useState, useMemo } from "react";
import Map, {
  Marker,
  NavigationControl,
  FullscreenControl,
  ScaleControl,
  Source,
  Layer,
} from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";
import { useGame } from "../context/ GameContext.js";

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

// pulsing dot style
const dotBase = "w-3 h-3 rounded-full shadow ring-2 ring-white/70";
const dotPulse =
  "before:content-[''] before:absolute before:-inset-2 before:rounded-full before:animate-ping before:bg-current/30";

export default function Map3D() {
  const [expanded, setExpanded] = useState(false);
  const { locations, foundSet } = useGame();

  const initialViewState = useMemo(
    () => ({
      latitude: 39.3296,
      longitude: -76.6210,
      zoom: 16,
      pitch: 60,   // tilt for 3D view
      bearing: -20,
    }),
    []
  );

  const buildingsLayer = useMemo(
    () => ({
      id: "3d-buildings",
      source: "composite",
      "source-layer": "building",
      filter: ["==", ["get", "extrude"], "true"],
      type: "fill-extrusion",
      minzoom: 15,
      paint: {
        "fill-extrusion-color": "#aaa",
        "fill-extrusion-height": [
          "interpolate",
          ["linear"],
          ["zoom"],
          15,
          0,
          16,
          ["get", "height"],
        ],
        "fill-extrusion-base": [
          "interpolate",
          ["linear"],
          ["zoom"],
          15,
          0,
          16,
          ["get", "min_height"],
        ],
        "fill-extrusion-opacity": 0.8,
      },
    }),
    []
  );

  return (
    <div
      className={`relative mx-auto mt-6 transition-all duration-500 rounded-2xl shadow-xl overflow-hidden ring-1 ring-white/20 ${
        expanded ? "w-full h-[80vh]" : "w-full h-[55vh] max-w-5xl"
      }`}
    >
      <Map
        mapboxAccessToken={TOKEN}
        initialViewState={initialViewState}
        mapStyle="mapbox://styles/mapbox/satellite-streets-v12"
        style={{ width: "100%", height: "100%" }}
        attributionControl={false}
        dragRotate={true}          // ✅ allow drag rotation
        touchPitch={true}          // ✅ allow two-finger pitch
        pitchWithRotate={true}     // ✅ allow tilt via rotate gesture
        doubleClickZoom={true}
      >
        {/* Controls */}
        <NavigationControl position="bottom-right" visualizePitch={true} />
        <FullscreenControl position="bottom-right" />
        <ScaleControl position="bottom-left" />

        {/* Terrain source */}
        <Source
          id="mapbox-dem"
          type="raster-dem"
          url="mapbox://mapbox.terrain-rgb"
          tileSize={512}
          maxzoom={14}
        />
        <Layer {...buildingsLayer} />

        {/* Custom game markers */}
        {locations.map((loc) => {
          const found = foundSet.has(loc.id);
          return (
            <Marker
              key={loc.id}
              latitude={loc.lat}
              longitude={loc.lng}
              anchor="bottom"
            >
              <div className="relative flex items-center gap-2 -translate-y-2">
                <div
                  className={`relative ${dotBase} ${
                    found ? "bg-green-500" : "bg-rose-500"
                  } ${dotPulse}`}
                />
                <span className="px-2 py-1 rounded-lg bg-black/70 text-white text-sm font-bold shadow-lg">
                  {loc.name}
                </span>
              </div>
            </Marker>
          );
        })}
      </Map>

      {/* Expand / Minimize */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="absolute bottom-3 right-3 px-3 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white text-sm shadow-md"
      >
        {expanded ? "Minimize Map" : "Expand Map"}
      </button>
    </div>
  );
}
