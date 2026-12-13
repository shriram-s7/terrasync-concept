import { useState, useEffect, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Map as MapIcon,
  ScanEye,
  RadioTower,
  Route,
  FlaskConical,
  ChartNoAxesCombined,
  PanelLeft,
  Play,
  Pause,
  RotateCcw,
  Users,
  Clock,
  Layers,
  Eye,
  Waypoints,
  Compass,
  Info,
  Check,
  ChevronRight,
  ChevronLeft,
  Camera,
  Signal,
  ShieldCheck,
} from "lucide-react";
import { scenario, conditions, detect, letter, names, times } from "./scenario";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/inter/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";
import youtube from "./youtube.svg";
import github from "./github.svg";
const MapView = lazy(() =>
  import("./Map").then((m) => ({ default: m.MapView })),
);
const pages = [
  "Command Centre",
  "Incident Intelligence",
  "Sensor Network",
  "Response Planner",
  "Scenario Lab",
  "Evaluation",
  "How It Works",
];
const icons = [
  MapIcon,
  ScanEye,
  RadioTower,
  Route,
  FlaskConical,
  ChartNoAxesCombined,
  BookOpen,
];
const notice =
  "This is a concept demo only. We’ll build the app from scratch during the on-site finals.";
const disclosure =
  "Interactive concept preview · Simulated data · Proposed functionality";
function Brand({ home }: { home: () => void }) {
  return (
    <button className="brand" onClick={home} aria-label="TerraSync home">
      <svg
        width="42"
        height="46"
        viewBox="0 0 44 46"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      >
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            transform={
              "translate(" +
              i * 6 +
              " " +
              i * 7 +
              ") scale(" +
              (1 - i * 0.28) +
              ")"
            }
            d="M17 41C5 38 0 27 5 17C9 9 24 9 36 3C35 14 44 24 36 35Q31 42 23 42C17 36 23 26 29 20"
          />
        ))}
      </svg>
      <span>
        TerraSync<small>Conservation intelligence</small>
      </span>
    </button>
  );
}
const options = [
  [
    "Precautionary advisory",
    "Immediate · No field team",
    "Ask authorised staff to review community precautions. An unnecessary warning can erode trust.",
  ],
  [
    "Remote verification",
    "5 min · No field team",
    "Request another monitoring source. It may clarify the evidence without using the team, but coverage could be limited.",
  ],
  [
    "Field verification request",
    "20 min · 1 team",
    "Seek a trained team’s assessment under safety procedures. This leaves no capacity for another zone.",
  ],
];
function App() {
  const [page, setPage] = useState(-1),
    [step, setStep] = useState(0),
    [mode, setMode] = useState(2);
  const [guided, guide] = useState(true),
    [playing, play] = useState(false),
    [wide, expand] = useState(false);
  const [zone, focus] = useState(1),
    [sensor, pick] = useState(-1),
    [choice, choose] = useState(1),
    [record, save] = useState(-1);
  const [trial, test] = useState(0);
  const s = scenario(step, mode);
  function go(p: number) {
    play(false);
    setPage(p);
    pick(-1);
    expand(false);
    window.scrollTo(0, 0);
  }
  function advance(n: number, m = mode) {
    setStep(n);
    setMode(m);
    save(-1);
    focus(1);
    choose(n >= 2 && m === 2 ? 2 : 1);
    go(0);
  }
  function reset() {
    advance(0, 2);
    test(0);
    guide(true);
  }
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (step === 2) play(false);
      setStep(step + 1);
      if (step === 1 && mode === 2) choose(2);
    }, 4500);
    return () => clearTimeout(timer);
  }, [playing, step, mode]);
  function inspect(i: number) {
    focus(i);
    go(1);
  }
  function select(i: number) {
    play(false);
    pick(i);
  }
  const brand = <Brand home={() => go(-1)} />;
  if (page === -1)
    return (
      <main className="landing">
        <section className="hero">
          <header>
            {brand}
            <div className="project-links">
              <a href="https://youtu.be/_vEPYGkd4hw" target="_blank" rel="noopener noreferrer"
                aria-label="Watch the project demo on YouTube" title="Watch the project demo on YouTube">
                <img src={youtube} width="24" height="18" alt="" />
                <span>Watch demo</span>
              </a>
              <a href="https://github.com/shriram-s7/terrasync-concept" target="_blank" rel="noopener noreferrer"
                aria-label="View source on GitHub" title="View source on GitHub">
                <img src={github} width="19" height="19" alt="" />
                <span>GitHub</span>
              </a>
              <button className="about" onClick={() => go(6)}>
                How it works <ArrowUpRight />
              </button>
            </div>
          </header>
          <article>
            <div className="overline">
              <i /> Intelligence beyond observation
            </div>
            <h1>
              Silence is
              <br />
              <em>not safety.</em>
            </h1>
            <p>
              A camera goes offline near a village. Can we still estimate where
              an elephant might be and decide how to respond?
            </p>
            <button className="primary launch" onClick={reset}>
              Launch interactive demo <ArrowRight />
            </button>
            <div className="hint">
              Concept demo · No login <b>·</b> 75-second walkthrough
            </div>
          </article>
          <div className="capture">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="caption">
            <Camera /> C-02 &nbsp; / &nbsp; 18:00 &nbsp; · &nbsp; Simulated
            sighting
          </div>
        </section>
        <section className="journey">
          {[Eye, Waypoints, Compass].map((Icon, i) => (
            <div key={i}>
              <Icon />
              <div>
                <h3>{["Observe", "Infer", "Act"][i]}</h3>
                <p>
                  {
                    [
                      "Check what the cameras saw.",
                      "Estimate risk across blind spots.",
                      "Compare preventive actions.",
                    ][i]
                  }
                </p>
              </div>
              {i < 2 && <ChevronRight />}
            </div>
          ))}
        </section>
        <footer>
          <span>{disclosure}</span>
          <span>{notice}</span>
        </footer>
      </main>
    );
  const elevated = s.assessed && mode === 2;
  const eventNotes = [
    "C-02 recorded an elephant at the forest edge. C-07 covers the approach to Village B.",
    [
      "C-07 was working and saw nothing. This lowers the estimate, but an elephant could still be present.",
      "C-07 returned a weak negative observation. A missed detection is more plausible with reduced sensitivity.",
      "C-07 stopped transmitting. We learned nothing about whether an elephant passed the camera.",
    ][mode],
    "The possible movement area reaches the village road. Current location remains unknown.",
    "One team is available. Compare what an extra observation could change in each zone.",
  ];
  const advice = !s.assessed
    ? "Review the evidence as the scenario unfolds."
    : elevated
      ? "Prioritise verification in B. Its busy road and missing evidence make a check more valuable here than at the quieter ridge. Review an advisory in parallel."
      : mode === 1
        ? "Request a second view of the road before committing the only team."
        : "Continue remote monitoring. A reliable negative observation lowers the need for field verification.";
  const zoneTable = (
    <div className="tableWrap">
      <table>
        <thead>
          <tr>
            {["Zone", "Presence", "Exposure", "Evidence"].map((a) => (
              <th key={a}>{a}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {names.map((n, i) => (
            <tr key={n} className={i === 1 && elevated ? "hot" : ""}>
              <td>
                <button onClick={() => inspect(i)}>
                  {letter(i)} · {n} <ArrowUpRight />
                </button>
              </td>
              <td>
                {s.presence[i] === null ? "Pending" : s.presence[i] + "%"}
              </td>
              <td>{s.exposure[i]}</td>
              <td>{s.quality[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  const next = (
    <button
      className="primary"
      onClick={() =>
        step < 2 ? advance(step + 1) : step === 2 ? advance(3) : go(3)
      }
    >
      {
        [
          mode === 2 ? "Simulate camera outage" : "Run camera check",
          "Reveal risk assessment",
          "Review priority",
          "Compare responses",
        ][step]
      }{" "}
      <ArrowRight />
    </button>
  );
  const selected = s.sensors[sensor];
  const history = (
    <div className="history">
      {s.events.slice(0, step + 1).map((e, i) => (
        <p key={e}>
          <code>{times[i]}</code>
          {e}
          {i === 1 ? " · C-07 (C-09 offline since 18:06)" : ""}
        </p>
      ))}
    </div>
  );
  const math = (
    <>
      <h3>One camera, three kinds of silence</h3>
      <p>
        Start with a 60% chance of presence in one zone. Change how reliably the
        camera detects an elephant when one is there.
      </p>
      <div className="tabs">
        {conditions.map((c, i) => (
          <button aria-pressed={trial === i} key={c} onClick={() => test(i)}>
            {c}
          </button>
        ))}
      </div>
      <div className="pair">
        <div>
          Detection-only alert<strong>None</strong>
          {trial === 2 ? "No observation" : "No detection"}
        </div>
        <div>
          Updated presence<strong>{[13, 43, 60][trial]}%</strong>
          {trial === 2 ? "Prior retained" : detect[trial] + "% sensitivity"}
        </div>
      </div>
      <p>
        {
          [
            "Reliable silence reduces the estimate most. A missed detection is still possible.",
            "Reduced sensitivity makes silence weaker evidence.",
            "An offline camera provides no evidence. The estimate stays at 60%.",
          ][trial]
        }
      </p>
      <code>P(present | no detection) = p(1 − d) / (1 − p × d)</code>
      <p>
        Here p is the prior and d is sensitivity. This separate illustration
        assumes a fixed state and negligible false positives. The corridor
        forecasts use scripted values.
      </p>
    </>
  );
  return (
    <div className={"app " + (wide ? "wide" : "")}>
      <header>
        {brand}
        <span className="status">{disclosure}</span>
        <select
          aria-label="Scenario mode"
          value={guided ? "guide" : "free"}
          onChange={(e) => {
            if (e.target.value === "guide") reset();
            else guide(false);
          }}
        >
          <option value="guide">The Silent Camera · Guided</option>
          <option value="free">The Silent Camera · Explore</option>
        </select>
      </header>
      <nav>
        <button title="Toggle navigation" onClick={() => expand(!wide)}>
          <PanelLeft />
        </button>
        {pages.map((p, i) => {
          const Icon = icons[i];
          return (
            <button
              key={p}
              title={p}
              aria-label={p}
              aria-pressed={page === i}
              onClick={() => go(i)}
            >
              <Icon />
              <span>{p}</span>
            </button>
          );
        })}
      </nav>
      <main className="workspace" key={page}>
        {page <= 1 ? (
          <>
            <div className="summary">
              {[RadioTower, Layers, Users, Clock].map((Icon, i) => (
                <div key={i}>
                  <Icon />
                  <div>
                    {
                      [
                        "Sensors online",
                        "Zones to review",
                        "Teams available",
                        "Forecast horizon",
                      ][i]
                    }
                    <strong>
                      {
                        [
                          12 - s.counts[2] + " / 12",
                          s.assessed ? "03" : "01",
                          "1 / 3",
                          "30 min",
                        ][i]
                      }
                    </strong>
                  </div>
                </div>
              ))}
            </div>
            <div className="split">
              <Suspense fallback={<div>Loading map…</div>}>
                <MapView
                  s={s}
                  inspect={inspect}
                  select={select}
                  selected={sensor}
                />
              </Suspense>
              <aside key={sensor + "-" + step + "-" + zone}>
                <div className="eyebrow">
                  {selected ? "Sensor detail" : pages[page]}{" "}
                  <code>{s.time}</code>
                </div>
                {selected ? (
                  <>
                    <h2>
                      {selected.id} · {conditions[selected.status]}
                    </h2>
                    <p>
                      {names[selected.zone]} · Zone {letter(selected.zone)}
                    </p>
                    <p>
                      Last update {selected.last} · {selected.lag} min ago
                    </p>
                    <p>
                      {selected.status === 2
                        ? "Evidence unavailable. No conclusion can be drawn from silence."
                        : "Assumed detection sensitivity " +
                          detect[selected.status] +
                          "% when an elephant is present."}
                    </p>
                    <p>
                      {selected.zone === 1
                        ? advice
                        : "Supports local verification and comparison with the village corridor."}
                    </p>
                    <button
                      className="primary"
                      onClick={() => inspect(selected.zone)}
                    >
                      Inspect zone <ArrowRight />
                    </button>
                    <button onClick={() => pick(-1)}>Close sensor</button>
                  </>
                ) : page === 1 ? (
                  <>
                    <h2>{names[zone]}</h2>
                    <code>TS-01{zone + 3} · SIMULATED</code>
                    <div className="pair">
                      <div>
                        Presence
                        <strong>
                          {s.presence[zone] === null
                            ? "Pending"
                            : s.presence[zone] + "%"}
                        </strong>
                      </div>
                      <div>
                        Exposure<strong>{s.exposure[zone]}</strong>
                      </div>
                    </div>
                    <h3>Observed events</h3>
                    {history}
                    <h3>Evidence · {s.quality[zone]}</h3>
                    <p>
                      {
                        [
                          "The 18:00 sighting confirms past presence only.",
                          step ? eventNotes[1] : "C-07 is awaiting a check.",
                          step
                            ? "C-09 is offline. The crossing is unobserved."
                            : "The crossing is monitored.",
                        ][zone]
                      }
                    </p>
                    <h3>Suggested response</h3>
                    <p>
                      {zone === 1
                        ? advice
                        : zone === 0
                          ? "Monitor the ridge remotely. Human exposure is low."
                          : "Review coverage at the crossing alongside the busier village road."}
                    </p>
                    {s.assessed ? (
                      <button className="primary" onClick={() => go(3)}>
                        Review preventive options <ArrowRight />
                      </button>
                    ) : (
                      next
                    )}
                    <button onClick={() => go(0)}>
                      <ChevronLeft /> Command Centre
                    </button>
                  </>
                ) : (
                  <>
                    <div className="step">
                      {guided
                        ? "Guided demo · " + (step + 1) + " / 4"
                        : "Free exploration"}
                    </div>
                    <h2>
                      {
                        [
                          "Elephant sighted",
                          [
                            "No detection",
                            "Signal degraded",
                            "Camera C-07 is offline",
                          ][mode],
                          "Settlement B corridor",
                          "Where should one team go?",
                        ][step]
                      }
                    </h2>
                    {!step && (
                      <div className="photo">
                        <code>CAM 02 &nbsp; · &nbsp; 18:00</code>
                      </div>
                    )}
                    <p>{eventNotes[step]}</p>
                    {step === 1 && (
                      <div className="note">
                        <Signal />
                        C-09 also went offline at 18:06. Its blind spot covers
                        the south crossing.
                      </div>
                    )}
                    {s.assessed && (
                      <>
                        <div className="pair">
                          <div>
                            B presence<strong>{s.presence[1]}%</strong>
                          </div>
                          <div>
                            Conflict risk
                            <strong className={elevated ? "red" : ""}>
                              {s.risk}
                            </strong>
                          </div>
                        </div>
                        <p>{advice}</p>
                      </>
                    )}
                    {next}
                    <button onClick={() => inspect(step ? 1 : 0)}>
                      Inspect incident <ArrowUpRight />
                    </button>
                    {guided && (
                      <button className="muted" onClick={() => guide(false)}>
                        Skip guide
                      </button>
                    )}
                  </>
                )}
              </aside>
            </div>
          </>
        ) : (
          <section className="content">
            <div className="eyebrow">
              The Silent Camera · {s.time}{" "}
              <button onClick={() => go(0)}>
                <ChevronLeft /> Map
              </button>
            </div>
            <h2>{pages[page]}</h2>
            {page === 2 && (
              <>
                <p>
                  {s.counts[0]} available · {s.counts[1]} degraded ·{" "}
                  {s.counts[2]} offline. Sensitivity is the assumed chance of
                  detecting an elephant if present. Select a camera to locate
                  it.
                </p>
                <div className="tableWrap">
                  <table>
                    <thead>
                      <tr>
                        {[
                          "Camera",
                          "Status",
                          "Sensitivity",
                          "Coverage",
                          "Last update",
                          "Evidence",
                        ].map((a) => (
                          <th key={a}>{a}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.sensors.map(({ id, status, last, lag, zone }, i) => (
                        <tr key={id}>
                          <td>
                            <button
                              onClick={() => {
                                go(0);
                                select(i);
                              }}
                            >
                              {id} <ArrowUpRight />
                            </button>
                          </td>
                          <td className={status ? "gold" : ""}>
                            {conditions[status]}
                          </td>
                          <td>{status === 2 ? "—" : detect[status] + "%"}</td>
                          <td>{names[zone]}</td>
                          <td>
                            {last} · {lag} min ago
                          </td>
                          <td>{["Usable", "Reduced", "Missing"][status]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {history}
              </>
            )}
            {page === 3 && (
              <>
                <p>{advice}</p>
                {zoneTable}
                {!s.assessed ? (
                  next
                ) : (
                  <>
                    <h3>Compare options for Village B</h3>
                    <div className="options">
                      {options.map(([name, cost, desc], i) => (
                        <button
                          key={name}
                          aria-pressed={choice === i}
                          onClick={() => {
                            choose(i);
                            save(-1);
                          }}
                        >
                          <b>
                            {choice === i && <Check />} {name}
                          </b>
                          <small>{cost}</small>
                          {desc}
                        </button>
                      ))}
                    </div>
                    <p>
                      Illustrative trade-offs for authorised review. No alerts
                      or dispatches will be sent.
                    </p>
                    {record < 0 ? (
                      <button className="primary" onClick={() => save(choice)}>
                        Record simulated decision <Check />
                      </button>
                    ) : (
                      <div role="status" className="note">
                        Recorded locally · {options[record][0]}
                      </div>
                    )}
                    <button onClick={() => go(6)}>
                      See the reasoning <ArrowRight />
                    </button>
                  </>
                )}
              </>
            )}
            {page === 4 && (
              <>
                <h3>Change the C-07 check at 18:10</h3>
                <p>
                  Each run starts with the same elephant sighting. Choose a
                  condition to update the network and return to the map.
                </p>
                <div className="options">
                  {conditions.map((c, i) => (
                    <button
                      key={c}
                      onClick={() => {
                        test(i);
                        advance(1, i);
                      }}
                    >
                      <b>
                        {c} <ArrowRight />
                      </b>
                      {
                        [
                          "Reliable negative observation",
                          "Reduced detection sensitivity",
                          "Simulate camera outage",
                        ][i]
                      }
                    </button>
                  ))}
                </div>
                <button onClick={reset}>
                  <RotateCcw /> Reset scenario
                </button>
                <hr />
                {math}
              </>
            )}
            {page === 5 && (
              <>
                <h3>Planned validation</h3>
                <p>
                  Compare identical synthetic trajectories and staffing budgets
                  on a 20 × 20 grid with 12 sensors, 1–3 teams and outage rates
                  of 0%, 10%, 30% and 50% across 500–1,000 randomised runs.
                </p>
                <div className="tableWrap">
                  <table>
                    <tbody>
                      {[
                        "Detection only",
                        "Outage aware",
                        "Predictive risk",
                        "TerraSync",
                      ].map((n, i) => (
                        <tr key={n}>
                          <th>{n}</th>
                          <td>
                            {
                              [
                                "Act on positive sightings",
                                "Apply fixed rules to outages",
                                "Forecast exposure with fixed allocation",
                                "Weigh reliability and the value of new evidence",
                              ][i]
                            }
                          </td>
                          <td>Not evaluated</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <h3>Results pending implementation</h3>
                <p>
                  Track missed risks, false alerts, warning lead time, Brier
                  score, expected loss and resource use. Remove one module at a
                  time to measure its contribution. Synthetic tests cannot
                  establish real-world performance.
                </p>
                <button onClick={() => go(6)}>
                  How it works <ArrowRight />
                </button>
              </>
            )}
            {page === 6 && (
              <>
                <p>
                  {notice} All locations and events are fictional. This preview
                  cannot support real safety decisions.
                </p>
                {math}
                <hr />
                <h3>From movement to a decision</h3>
                <p>
                  The proposed spatial Hidden Markov Model would spread
                  probability across reachable terrain, then update it using
                  camera reliability. Missing observations leave that prediction
                  unchanged.
                </p>
                <p>
                  Relative risk combines presence, human exposure and
                  consequence severity. Zone estimates describe separate local
                  events over a time window, so they needn’t add to 100%.
                </p>
                <h3>What is another observation worth?</h3>
                <p>
                  Compare expected loss with and without new evidence, then
                  subtract cost and delay. A trained reviewer could prioritise a
                  busy road even when a quiet ridge has higher presence.
                  Staffing, travel and safety constrain every option.
                </p>
                <button className="primary" onClick={() => go(5)}>
                  Evaluation plan <ArrowRight />
                </button>
                <button onClick={reset}>
                  <RotateCcw /> Start guided demo
                </button>
              </>
            )}
          </section>
        )}
      </main>
      <div className="timeline">
        <button
          title={playing ? "Pause" : step === 3 ? "Replay" : "Play"}
          onClick={() => {
            if (step === 3) advance(0);
            else if (page > 1) go(0);
            play(!playing);
          }}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <button title="Reset scenario" onClick={reset}>
          <RotateCcw />
        </button>
        {s.events.map((e, i) => (
          <button
            key={e}
            aria-current={i === step ? "step" : undefined}
            onClick={() => advance(i)}
          >
            <code>{times[i]}</code>
            {e}
          </button>
        ))}
      </div>
      <footer>
        <Info />
        {notice}
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
