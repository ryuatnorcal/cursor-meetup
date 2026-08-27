export type WeatherBrief = {
  tempC: number;
  sunset: Date;
  sunrise: Date;
  hoursSinceRain: number | null;
  rainLast48mm: number;
  precipProbMax: number;
  offsetSeconds: number;
  source: "live" | "fallback";
};

function withOffset(iso: string, offsetSeconds: number) {
  const sign = offsetSeconds <= 0 ? "-" : "+";
  const abs = Math.abs(offsetSeconds);
  const hh = String(Math.floor(abs / 3600)).padStart(2, "0");
  const mm = String((abs % 3600) / 60).padStart(2, "0");
  const stamp = iso.length === 16 ? `${iso}:00` : iso;
  return new Date(`${stamp}${sign}${hh}:${mm}`);
}

export function afterWorkClock(weather: WeatherBrief) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Vancouver",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(weather.sunset);
  const g = (type: string) => parts.find((p) => p.type === type)?.value ?? "01";
  return withOffset(`${g("year")}-${g("month")}-${g("day")}T17:40`, weather.offsetSeconds);
}

const FALLBACK: WeatherBrief = {
  tempC: 19,
  sunset: new Date(),
  sunrise: new Date(),
  hoursSinceRain: 36,
  rainLast48mm: 0.4,
  precipProbMax: 20,
  offsetSeconds: -25200,
  source: "fallback",
};

export function formatClock(date: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Vancouver",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function lightLeftLabel(sunset: Date, now = new Date()) {
  const h = (sunset.getTime() - now.getTime()) / 36e5;
  if (h <= 0) return "Past sunset";
  const hr = Math.floor(h);
  const min = Math.round((h - hr) * 60);
  return `${hr}h ${min}m`;
}

export function soilLabel(w: WeatherBrief) {
  if (w.hoursSinceRain == null) return "Unknown";
  if (w.hoursSinceRain < 6) return `${w.hoursSinceRain.toFixed(0)}h since rain`;
  if (w.hoursSinceRain < 48) return `${Math.round(w.hoursSinceRain)}h since rain`;
  return "48h+ since rain";
}

export function stormLabel(w: WeatherBrief) {
  if (w.precipProbMax >= 50) return `${w.precipProbMax}% rain later`;
  if (w.precipProbMax >= 25) return `Cell possible · ${w.precipProbMax}%`;
  return "Storm risk low";
}

export async function fetchNorthShoreWeather(): Promise<WeatherBrief> {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=49.336&longitude=-123.04&current=temperature_2m,precipitation&hourly=precipitation,precipitation_probability&daily=sunrise,sunset,precipitation_sum&past_days=2&forecast_days=1&timezone=America/Vancouver";
  const res = await fetch(url);
  if (!res.ok) throw new Error("weather");
  const data = await res.json();

  const times: string[] = data.hourly.time;
  const precip: number[] = data.hourly.precipitation;
  const probs: number[] = data.hourly.precipitation_probability;
  const offsetSeconds: number = data.utc_offset_seconds;
  const now = Date.now();

  let lastRain: number | null = null;
  let rainLast48 = 0;
  times.forEach((t, i) => {
    const ms = withOffset(t, offsetSeconds).getTime();
    if (ms > now) return;
    if (ms > now - 48 * 36e5) rainLast48 += precip[i] ?? 0;
    if ((precip[i] ?? 0) >= 0.2) lastRain = ms;
  });

  const upcoming = times
    .map((t, i) => ({ ms: withOffset(t, offsetSeconds).getTime(), p: probs[i] ?? 0 }))
    .filter((x) => x.ms >= now && x.ms <= now + 8 * 36e5);
  const precipProbMax = upcoming.reduce((m, x) => Math.max(m, x.p), 0);

  const sunsets = data.daily.sunset.map((s: string) => withOffset(s, offsetSeconds));
  const sunrises = data.daily.sunrise.map((s: string) => withOffset(s, offsetSeconds));
  const sunset = sunsets.find((s: Date) => s.getTime() > now) ?? sunsets[sunsets.length - 1];
  const sunrise = sunrises[sunsets.indexOf(sunset)] ?? sunrises[sunrises.length - 1];

  return {
    tempC: Math.round(data.current.temperature_2m),
    sunset,
    sunrise,
    hoursSinceRain: lastRain == null ? 72 : (now - lastRain) / 36e5,
    rainLast48mm: Math.round(rainLast48 * 10) / 10,
    precipProbMax,
    offsetSeconds,
    source: "live",
  };
}

export function fallbackWeather(): WeatherBrief {
  const sunset = withOffset(
    `${new Date().toISOString().slice(0, 10)}T20:07`,
    -25200,
  );
  const sunrise = withOffset(
    `${new Date().toISOString().slice(0, 10)}T06:22`,
    -25200,
  );
  return { ...FALLBACK, sunset, sunrise };
}
