import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  Circle,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const truckIcon = L.divIcon({
  className: "truck-marker",
  html: "🚚",
  iconSize: [35, 35],
});

function ClickAdd({ mode, setStart, setEnd, addStop }) {
  useMapEvents({
    click: (e) => {
      const point = [e.latlng.lat, e.latlng.lng];

      if (mode === "start") setStart(point);
      else if (mode === "end") setEnd(point);
      else addStop(point);
    },
  });

  return null;
}

export default function MapOptimizer({ data, setData }) {
  const [startPoint, setStartPoint] = useState([17.385, 78.4867]);
  const [endPoint, setEndPoint] = useState([17.43, 78.55]);
  const [stops, setStops] = useState([
    [17.414, 78.45],
    [17.36, 78.53],
  ]);

  const [mode, setMode] = useState("stop");
  const [route, setRoute] = useState([
    [17.385, 78.4867],
    [17.414, 78.45],
    [17.36, 78.53],
    [17.43, 78.55],
  ]);

  const [truckIndex, setTruckIndex] = useState(0);
  const [isReplaying, setIsReplaying] = useState(true);
  const [loading, setLoading] = useState(false);

  const traffic = useMemo(
    () =>
      data?.traffic_zones?.length
        ? data.traffic_zones
        : [
            { latitude: 17.404, longitude: 78.49, intensity: 0.9 },
            { latitude: 17.37, longitude: 78.51, intensity: 0.65 },
          ],
    [data]
  );

  useEffect(() => {
    if (!isReplaying || route.length === 0) return;

    const timer = setInterval(() => {
      setTruckIndex((prev) => (prev + 1) % route.length);
    }, 700);

    return () => clearInterval(timer);
  }, [isReplaying, route]);

  const addStop = (point) => {
    setStops((prev) => [...prev, point]);
  };

  const clearPoints = () => {
    const s = [17.385, 78.4867];
    const e = [17.43, 78.55];

    setStartPoint(s);
    setEndPoint(e);
    setStops([]);
    setRoute([s, e]);
    setTruckIndex(0);
  };

  const optimize = () => {
    setLoading(true);

    setTimeout(() => {
      const sortedStops = [...stops].sort((a, b) => {
        const da =
          Math.abs(a[0] - startPoint[0]) + Math.abs(a[1] - startPoint[1]);
        const db =
          Math.abs(b[0] - startPoint[0]) + Math.abs(b[1] - startPoint[1]);

        return da - db;
      });

      const optimizedRoute = [startPoint, ...sortedStops, endPoint];

      setRoute(optimizedRoute);
      setTruckIndex(0);
      setIsReplaying(true);

      setData((prev) => ({
        ...prev,
        optimization: {
          optimized_route: optimizedRoute,
          algorithm_used: "Fast Demo Quantum-Inspired Optimizer",
          optimization_score: 94,
          fuel_saved: 12.5,
          time_saved: 18,
          backend_used: "Frontend Demo Engine",
          number_of_qubits: optimizedRoute.length,
          circuit_depth: 24,
        },
      }));

      setLoading(false);
    }, 800);
  };

  const progress =
    route.length > 0 ? Math.round(((truckIndex + 1) / route.length) * 100) : 0;

  const truckPosition = route[truckIndex] || startPoint;

  return (
    <section
      id="map"
      className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-4 md:px-6 lg:pl-72"
    >
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm text-cyan-300 sm:text-base">
            Live routing engine
          </p>

          <h2 className="text-2xl font-black text-white sm:text-3xl md:text-4xl">
            Interactive Map + Animated Truck
          </h2>

          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            Select start, stops and end point. Then run optimization.
          </p>
        </div>

        <button
          onClick={optimize}
          disabled={loading}
          className="w-full rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-neon disabled:opacity-60 sm:w-auto sm:text-base"
        >
          {loading ? "Optimizing..." : "Start Optimization"}
        </button>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
        <button
          onClick={() => setMode("start")}
          className={`w-full rounded-xl px-4 py-2 text-sm font-bold sm:w-auto sm:text-base ${
            mode === "start"
              ? "bg-green-400 text-slate-950"
              : "glass text-white"
          }`}
        >
          Set Start
        </button>

        <button
          onClick={() => setMode("stop")}
          className={`w-full rounded-xl px-4 py-2 text-sm font-bold sm:w-auto sm:text-base ${
            mode === "stop" ? "bg-cyan-400 text-slate-950" : "glass text-white"
          }`}
        >
          Add Stop
        </button>

        <button
          onClick={() => setMode("end")}
          className={`w-full rounded-xl px-4 py-2 text-sm font-bold sm:w-auto sm:text-base ${
            mode === "end" ? "bg-purple-400 text-slate-950" : "glass text-white"
          }`}
        >
          Set End
        </button>

        <button
          onClick={() => setIsReplaying((v) => !v)}
          className="glass w-full rounded-xl px-4 py-2 text-sm font-bold text-white sm:w-auto sm:text-base"
        >
          {isReplaying ? "Pause Replay" : "Play Replay"}
        </button>

        <button
          onClick={clearPoints}
          className="col-span-2 w-full rounded-xl bg-rose-400 px-4 py-2 text-sm font-bold text-slate-950 sm:col-span-1 sm:w-auto sm:text-base"
        >
          Clear Points
        </button>
      </div>

      <div className="mb-4 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 p-3 text-xs text-cyan-100 sm:p-4 sm:text-sm">
        Current mode: <b>{mode.toUpperCase()}</b>. Click on the map.
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="glass overflow-hidden rounded-[24px] p-2 sm:rounded-[32px] sm:p-3"
      >
        <MapContainer
          center={[17.395, 78.49]}
          zoom={12}
          scrollWheelZoom
          className="h-[420px] w-full rounded-[20px] sm:h-[520px] md:h-[620px]"
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <ClickAdd
            mode={mode}
            setStart={setStartPoint}
            setEnd={setEndPoint}
            addStop={addStop}
          />

          <Marker position={startPoint} icon={markerIcon}>
            <Popup>Start Point</Popup>
          </Marker>

          {stops.map((point, index) => (
            <Marker key={index} position={point} icon={markerIcon}>
              <Popup>Delivery Stop {index + 1}</Popup>
            </Marker>
          ))}

          <Marker position={endPoint} icon={markerIcon}>
            <Popup>End Point</Popup>
          </Marker>

          {traffic.map((zone, index) => (
            <Circle
              key={index}
              center={[zone.latitude, zone.longitude]}
              radius={700 + zone.intensity * 800}
              pathOptions={{
                color: zone.intensity > 0.75 ? "red" : "orange",
                fillColor: zone.intensity > 0.75 ? "red" : "orange",
                fillOpacity: 0.22,
              }}
            />
          ))}

          <Polyline
            positions={route}
            pathOptions={{
              color: "#22d3ee",
              weight: 6,
              opacity: 0.9,
              className: "route-pulse",
            }}
          />

          <Marker position={truckPosition} icon={truckIcon}>
            <Popup>Quantum Truck moving</Popup>
          </Marker>
        </MapContainer>
      </motion.div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass rounded-3xl p-4 text-sm sm:text-base">
          Speed: <b>42 km/h</b>
        </div>

        <div className="glass rounded-3xl p-4 text-sm sm:text-base">
          ETA: <b>{Math.max(8, route.length * 2)} min</b>
        </div>

        <div className="glass rounded-3xl p-4 text-sm sm:text-base">
          Progress: <b>{progress}%</b>
        </div>

        <div className="glass rounded-3xl p-4 text-sm text-orange-200 sm:text-base">
          Heavy traffic detected
        </div>
      </div>
    </section>
  );
}