import type { Call, Feel, Trail, Wet } from "./data";
import type { WeatherBrief } from "./weather";

export type TimeBudget = 70 | 100 | 180;

export type Verdict = {
  trail: Trail;
  call: Call;
  why: string;
  score: number;
  forReasons: string[];
  againstReasons: string[];
};

export function callLabel(c: Call) {
  if (c === "go") return "Go";
  if (c === "modify") return "Modify";
  return "Not tonight";
}

export function scoreTrail(
  t: Trail,
  time: TimeBudget,
  feel: Feel,
  wet: Wet,
  weather: WeatherBrief,
  now = new Date(),
): Verdict {
  const forReasons: string[] = [];
  const againstReasons: string[] = [];
  let s = 40;
  let call: Call = "go";

  if (t.closed) {
    return {
      trail: t,
      call: "stay",
      why: t.closed,
      score: -80,
      forReasons: [],
      againstReasons: [t.closed],
    };
  }

  const rideWindow = t.driveMin + t.minutes;
  const lightMin = Math.max(0, (weather.sunset.getTime() - now.getTime()) / 60000);
  const timeLabel = time === 70 ? "one hour" : time === 100 ? "after work" : "the whole evening";

  if (t.minutes <= time) {
    s += 22;
    forReasons.push(`Fits ${timeLabel} — ${t.minutes} min on dirt`);
  } else {
    s -= Math.min(40, (t.minutes - time) / 4);
    againstReasons.push(`${t.minutes} min on dirt is more than ${timeLabel}`);
  }

  if (t.driveMin > 40 && time <= 100) {
    s -= 24;
    againstReasons.push(`${t.driveMin} min drive eats the evening`);
  } else if (t.driveMin <= 28) {
    forReasons.push(`${t.driveMin} min to parking`);
  }

  if (t.feel === feel) {
    s += 16;
    forReasons.push(`You asked for ${feel} — this is ${feel}`);
  } else {
    againstReasons.push(`This rides ${t.feel}, you asked for ${feel}`);
  }

  const wetNow: Wet =
    weather.hoursSinceRain != null && weather.hoursSinceRain < 8
      ? t.wet === "dry"
        ? "some"
        : "soup"
      : t.wet;

  if (wetNow === "dry") forReasons.push("Dirt is dry / tacky");
  if (wetNow === "some") againstReasons.push("North-facing roots still wet");
  if (wetNow === "soup") againstReasons.push("Holding water — ruts opening");

  if (wet === "dry" && wetNow !== "dry") s -= 22;
  if (wet === "some" && wetNow === "soup") s -= 18;
  if (wet === "soup") s += 4;

  if (rideWindow > lightMin + 15) {
    s -= 20;
    call = "modify";
    againstReasons.push(
      `Needs ~${rideWindow} min door to dirt. ${Math.round(lightMin)}m of light left`,
    );
  } else {
    forReasons.push(`Beats sunset — ${Math.round(lightMin)}m of light left`);
  }

  if (t.driveMin + 20 > time) {
    call = "stay";
    s -= 25;
    againstReasons.push("The drive is the ride. Save it for a longer day");
  }

  if (wet === "dry" && wetNow === "soup") {
    call = "stay";
    s -= 20;
    againstReasons.push("You asked to stay dry. This will not");
  } else if (wetNow === "some" && call === "go") {
    call = "modify";
  }

  if (weather.precipProbMax >= 55 && time >= 100) {
    if (call === "go") call = "modify";
    againstReasons.push(`${weather.precipProbMax}% rain in the next few hours`);
    s -= 8;
  } else if (weather.precipProbMax < 25) {
    forReasons.push("Storm risk is low");
  }

  if (s < 20) call = call === "go" ? "modify" : call;
  if (s < 0) call = "stay";

  if (call === "stay" && againstReasons.length === 0) {
    againstReasons.push(t.why);
  }

  const why =
    call === "go"
      ? forReasons[0] ?? t.why
      : againstReasons[0] ?? t.modify ?? t.why;

  return { trail: t, call, why, score: s, forReasons, againstReasons };
}

export function rankTrails(
  trails: Trail[],
  time: TimeBudget,
  feel: Feel,
  wet: Wet,
  weather: WeatherBrief,
  now = new Date(),
) {
  return trails
    .map((t) => scoreTrail(t, time, feel, wet, weather, now))
    .sort((a, b) => b.score - a.score);
}
