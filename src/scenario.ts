export const conditions = ["Healthy", "Degraded", "Offline"];
export const detect = [90, 50, 0];
export const times = ["18:00", "18:10", "18:20", "18:30"];
export const names = [
  "Forest ridge",
  "Settlement B corridor",
  "South crossing",
];
export const positions = [
  [16, 27],
  [32, 38],
  [42, 19],
  [18, 56],
  [50, 71],
  [57, 26],
  [55, 46],
  [84, 29],
  [31, 73],
  [67, 79],
  [76, 68],
  [40, 58],
];
export const id = (i: number) => "C-" + String(i + 1).padStart(2, "0");
export const letter = (i: number) => "ABC"[i];
export function scenario(step: number, mode: number) {
  const condition = step ? mode : 0;
  const assessed = step >= 2;
  const sensors = positions.map(([x, y], i) => {
    const status =
      i === 6 ? condition : i === 8 && step ? 2 : [2, 10].includes(i) ? 1 : 0;
    const lag = status === 2 ? step * 10 - (i === 8 ? 6 : 10) : status;
    return {
      x,
      y,
      id: id(i),
      zone: [0, 0, 0, 0, 2, 1, 1, 1, 2, 2, 1, 0][i],
      status,
      lag,
      last:
        lag > step * 10
          ? "17:59"
          : "18:" + String(step * 10 - lag).padStart(2, "0"),
    };
  });
  const counts = conditions.map(
    (_, i) => sensors.filter((s) => s.status === i).length,
  );
  const presence = [
    85,
    assessed ? [12, 38, 55][condition] : null,
    assessed ? 10 : null,
  ];
  const quality = [
    "Reliable",
    ["Reliable", "Reduced", "Missing"][condition],
    step ? "Missing" : "Reliable",
  ];
  const exposure = ["Low", "Very high", "Medium"];
  const risk = assessed
    ? ["Watch", "Raised", "Elevated"][condition]
    : "Pending";
  const events = [
    "Elephant sighted",
    ["No detection", "Weak signal", "Camera outage"][mode],
    "Risk assessed",
    "Response review",
  ];
  return {
    step,
    condition,
    mode,
    assessed,
    sensors,
    counts,
    presence,
    quality,
    exposure,
    risk,
    events,
    time: times[step],
  };
}
export type State = ReturnType<typeof scenario>;
