import { useState, useRef, useEffect } from "react";
import {
  Layers,
  Plus,
  Minus,
  LocateFixed,
  Video,
  VideoOff,
  Radio,
  House,
  Users,
  ScanEye,
  TriangleAlert,
} from "lucide-react";
import { State, conditions, names, letter } from "./scenario";
import "maplibre-gl/dist/maplibre-gl.css";

const layers = [
  "Conflict risk",
  "Presence estimates",
  "Observation quality",
  "Sensor network",
  "Human exposure",
  "Response teams",
];
const point = (x: number, y: number) => ({ left: x + "%", top: y + "%" });
export function MapView({
  s,
  inspect,
  select,
  selected,
}: {
  s: State;
  inspect: (i: number) => void;
  select: (i: number) => void;
  selected: number;
}) {
  const [visible, set] = useState([true, false, false, true, false, false]);
  const [menu, toggle] = useState(false);
  const [risk, prob, quality, network, human, teams] = visible;
  const base = useRef<HTMLDivElement>(null),
    plane = useRef<HTMLDivElement>(null);
  const [zoom, scale] = useState(1);
  useEffect(() => {
    const el = base.current!,
      overlay = plane.current!;
    let disposed = false,
      cleanup = () => {};
    // A local image plane keeps the geographic overlays usable without WebGL.
    if (document.createElement("canvas").getContext("webgl2")) {
      import("maplibre-gl").then(({ Map }) => {
        if (disposed) return;
        const map = new Map({
          container: el,
          style: { version: 8, sources: {}, layers: [] },
          center: [0, 0],
          zoom: 4,
          dragRotate: false,
          touchPitch: false,
          attributionControl: false,
          renderWorldCopies: false,
        });
        map.touchZoomRotate.disableRotation();
        map.keyboard.disableRotation();
        function draw() {
          const a = map.project([-1.5, 1]),
            b = map.project([1.5, -1]);
          Object.assign(overlay.style, {
            left: a.x + "px",
            top: a.y + "px",
            width: b.x - a.x + "px",
            height: b.y - a.y + "px",
          });
        }
        function fit() {
          if (window.matchMedia("(max-width: 800px)").matches) {
            map.scrollZoom.disable();
            map.cooperativeGestures.enable();
          } else {
            map.cooperativeGestures.disable();
            map.scrollZoom.enable();
          }
          map.resize();
          map.setMaxBounds(null);
          map.setMinZoom(0);
          map.fitBounds(
            [
              [-1.5, -1],
              [1.5, 1],
            ],
            { duration: 0 },
          );
          map.setMinZoom(map.getZoom());
          map.setMaxZoom(map.getZoom() + 1.6);
          map.setMaxBounds([
            [-1.5, -1],
            [1.5, 1],
          ]);
          draw();
        }
        map.on("move", draw);
        const ro = new ResizeObserver(fit);
        ro.observe(el);
        el.onchange = (e) => {
          const change = (e as CustomEvent).detail;
          if (!change) fit();
          else map.zoomTo(map.getZoom() + change, { duration: 200 });
        };
        cleanup = () => {
          ro.disconnect();
          el.onchange = null;
          map.remove();
        };
      });
    }
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  function adjust(n: number) {
    if (base.current?.onchange)
      base.current.dispatchEvent(new CustomEvent("change", { detail: n }));
    else scale(n ? Math.max(1, Math.min(2, zoom + n)) : 1);
  }
  return (
    <div className="map">
      <div ref={base} className="base" />
      <div
        className="plane"
        ref={plane}
        style={{ transform: "scale(" + zoom + ")" }}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="geo">
          <defs>
            <pattern
              id="stripe"
              width="1.4"
              height="2"
              patternUnits="userSpaceOnUse"
            >
              <path d="M0 2L1.4 0" stroke="#ffd189" strokeWidth=".22" />
            </pattern>
          </defs>
          <path
            d="M70 0L67 18 61 33 62 52 55 63 54 77 49 83 45 100"
            fill="none"
            stroke="#dae9ce"
            strokeDasharray="1 .7"
            strokeWidth=".16"
          />
          {human && (
            <path
              d="M81 0Q71 9 72 23C73 38 67 34 67 50S58 71 57 100 M67 52L89 55"
              stroke="#ffe4ae88"
              strokeWidth="5"
              fill="none"
            />
          )}
          {s.sensors.map(
            ({ x, y, status, id }, i) =>
              (quality ||
                i === selected ||
                (status === 2 && (i === 6 || network))) && (
                <ellipse
                  key={id}
                  cx={x}
                  cy={y}
                  rx="9"
                  ry="13"
                  fill={status === 2 ? "url(#stripe)" : "#90bfef27"}
                  stroke={status ? "#efbf74" : "#a5d6ff"}
                  strokeDasharray={status ? ".8 .7" : ""}
                  strokeWidth=".2"
                />
              ),
          )}
          {s.assessed && (
            <path
              d="M34 39Q50 33 64 54"
              stroke="#ffe2a5"
              strokeDasharray="1 .7"
              strokeWidth=".35"
              fill="none"
            />
          )}
          {risk &&
            s.assessed &&
            [13, 10, 7].map((r) => (
              <ellipse
                key={r}
                cx="65"
                cy="55"
                rx={r}
                ry={r * 1.24}
                fill={["#efc36433", "#ec913e50", "#ff462768"][s.condition]}
                stroke={["#ffde99", "#ffa766", "#ff8974"][s.condition]}
                strokeWidth=".18"
              />
            ))}
          {prob &&
            [
              [32, 38],
              [61, 52],
              [31, 73],
            ].map(
              ([x, y], i) =>
                s.presence[i] !== null && (
                  <ellipse
                    key={i}
                    cx={x}
                    cy={y}
                    rx="12"
                    ry="16"
                    fill="#abcaef30"
                    stroke="#b4dcff"
                    strokeWidth=".25"
                    strokeDasharray="1 .4"
                  />
                ),
            )}
        </svg>
        <span className="place" style={point(30, 19)}>
          RIDGE FOREST
        </span>
        <span className="place" style={point(82, 50)}>
          <House size={15} /> Village B
        </span>
        {teams && (
          <span className="tag" style={point(80, 77)}>
            <Users /> 1 team
          </span>
        )}
        {network &&
          s.sensors.map(
            ({ x, y, id, status }, i) =>
              i !== 1 && (
                <button
                  key={id}
                  className={
                    "marker st" + status + (selected === i ? " chosen" : "")
                  }
                  style={point(x, y)}
                  title={id + " · " + conditions[status]}
                  onClick={() => select(i)}
                >
                  {status === 2 ? <VideoOff /> : status ? <Radio /> : <Video />}
                  {(i === 6 || selected === i) && (
                    <span>
                      {id} · {conditions[status]}
                    </span>
                  )}
                </button>
              ),
          )}
        <button
          className={selected === 1 ? "sighting chosen" : "sighting"}
          style={point(32, 38)}
          onClick={() => inspect(0)}
        >
          <ScanEye />
          <span>C-02 · 18:00</span>
        </button>
        {s.assessed && risk && (
          <button
            className="tag"
            style={point(65, 58)}
            onClick={() => inspect(1)}
          >
            <TriangleAlert />
            {s.risk} risk
          </button>
        )}
        {prob &&
          [
            [32, 54],
            [61, 69],
            [31, 85],
          ].map(([x, y], i) => (
            <button
              className="tag"
              key={i}
              style={point(x, y)}
              title={names[i]}
              onClick={() => inspect(i)}
            >
              {letter(i)} ·{" "}
              {s.presence[i] === null ? "Pending" : s.presence[i] + "%"}
            </button>
          ))}
      </div>
      <div className="mapTools">
        <button aria-expanded={menu} onClick={() => toggle(!menu)}>
          <Layers /> Layers
        </button>
        {menu && (
          <div>
            {layers.map((l, i) => (
              <label key={l}>
                <input
                  type="checkbox"
                  checked={visible[i]}
                  onChange={() =>
                    set(visible.map((v, j) => (i === j ? !v : v)))
                  }
                />
                {l}
              </label>
            ))}
          </div>
        )}
      </div>
      <div className="zoom">
        {[Plus, Minus, LocateFixed].map((Icon, i) => (
          <button
            key={i}
            title={["Zoom in", "Zoom out", "Reset map"][i]}
            onClick={() => adjust([0.4, -0.4, 0][i])}
          >
            <Icon />
          </button>
        ))}
      </div>
      <div className="legend">
        <span>◎ Sighting</span>
        {network && <span>▣ Camera</span>}
        {(network || quality || s.condition === 2) && (
          <span className="gold">/// Offline</span>
        )}
        {prob && <span>◌ Estimate</span>}
        {risk && s.assessed && <span>● {s.risk} risk</span>}
        <span>┄ Forest edge</span>
        <span>Fictional map</span>
      </div>
    </div>
  );
}
