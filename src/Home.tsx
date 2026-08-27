import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TRAILS, mapsUrl, type Feel, type Wet } from "./data";
import { rankTrails, callLabel, type TimeBudget } from "./score";
import {
  fetchNorthShoreWeather,
  fallbackWeather,
  formatClock,
  lightLeftLabel,
  soilLabel,
  stormLabel,
  afterWorkClock,
  type WeatherBrief,
} from "./weather";
import { TrailMap } from "./TrailMap";
import { WhyList } from "./WhyList";

export default function Home() {
  const [time, setTime] = useState<TimeBudget>(100);
  const [feel, setFeel] = useState<Feel>("flow");
  const [wet, setWet] = useState<Wet>("dry");
  const [weather, setWeather] = useState<WeatherBrief>(fallbackWeather());
  const [clock, setClock] = useState<"now" | "afterwork">("afterwork");
  const navigate = useNavigate();

  useEffect(() => {
    let gone = false;
    fetchNorthShoreWeather()
      .then((w) => {
        if (!gone) setWeather(w);
      })
      .catch(() => undefined);
    return () => {
      gone = true;
    };
  }, []);

  const now = clock === "afterwork" ? afterWorkClock(weather) : new Date();

  const ranked = useMemo(
    () => rankTrails(TRAILS, time, feel, wet, weather, now),
    [time, feel, wet, weather, now],
  );
  const pick = ranked[0];
  const tonight = ranked.filter((v) => v.call !== "stay");
  const notTonight = ranked.filter((v) => v.call === "stay");

  return (
    <main className="stage">
      <div className="weather">
        <span>
          North Shore → Squamish
          <b>Tonight</b>
        </span>
        <span>
          Air<b>{weather.tempC}°C</b>
        </span>
        <span>
          Soil<b>{soilLabel(weather)}</b>
        </span>
        <span>
          Light left<b>{lightLeftLabel(weather.sunset, now)}</b>
        </span>
        <span>
          Risk<b>{stormLabel(weather)}</b>
        </span>
        <span className="src">
          {weather.source === "live" ? "Live Open-Meteo" : "Cached brief"}
        </span>
      </div>
      <div className="clock">
        <button className={clock === "afterwork" ? "on" : ""} onClick={() => setClock("afterwork")}>
          Plan as 5:40pm
        </button>
        <button className={clock === "now" ? "on" : ""} onClick={() => setClock("now")}>
          Use actual time
        </button>
      </div>

      <div className="dials">
        <div className="dial">
          <span>Time you have</span>
          <div>
            <button className={time === 70 ? "on" : ""} onClick={() => setTime(70)}>
              1 hour
            </button>
            <button className={time === 100 ? "on" : ""} onClick={() => setTime(100)}>
              After work
            </button>
            <button className={time === 180 ? "on" : ""} onClick={() => setTime(180)}>
              All evening
            </button>
          </div>
        </div>
        <div className="dial">
          <span>How it should feel</span>
          <div>
            <button className={feel === "chill" ? "on" : ""} onClick={() => setFeel("chill")}>
              Chill
            </button>
            <button className={feel === "flow" ? "on" : ""} onClick={() => setFeel("flow")}>
              Flow
            </button>
            <button className={feel === "chunk" ? "on" : ""} onClick={() => setFeel("chunk")}>
              Chunk
            </button>
          </div>
        </div>
        <div className="dial">
          <span>Wet tolerance</span>
          <div>
            <button className={wet === "dry" ? "on" : ""} onClick={() => setWet("dry")}>
              Keep me dry
            </button>
            <button className={wet === "some" ? "on" : ""} onClick={() => setWet("some")}>
              Some roots
            </button>
            <button className={wet === "soup" ? "on" : ""} onClick={() => setWet("soup")}>
              I’ll ride mud
            </button>
          </div>
        </div>
      </div>

      <section className="hero">
        <div>
          <div className={`call ${pick.call}`}>{callLabel(pick.call)} · tonight’s line</div>
          <h1>{pick.trail.name}</h1>
          <WhyList verdict={pick} />
          <div className="meta">
            <span>{pick.trail.network}</span>
            <span>{pick.trail.driveMin} min drive</span>
            <span>{pick.trail.minutes} min on dirt</span>
            <span>Sunset {formatClock(weather.sunset)}</span>
          </div>
          <div className="hero-actions">
            <Link className="btn" to={`/trail/${pick.trail.id}`}>
              Open this ride
            </Link>
            <a className="btn ghost" href={mapsUrl(pick.trail)} target="_blank" rel="noreferrer">
              Directions
            </a>
          </div>
        </div>
        <div className="map">
          <TrailMap
            trails={TRAILS}
            focusId={pick.trail.id}
            onSelect={(id) => navigate(`/trail/${id}`)}
          />
        </div>
      </section>

      <div className="split">
        <section className="board-col go">
          <h2>Why tonight</h2>
          <p className="board-lede">Fits the light, the dirt, and the time you said you have.</p>
          {tonight.map((v) => (
            <Link key={v.trail.id} className={`card ${v.call}`} to={`/trail/${v.trail.id}`}>
              <div className={`badge ${v.call}`}>{callLabel(v.call)}</div>
              <div className="net">{v.trail.network}</div>
              <h3>{v.trail.name}</h3>
              <WhyList verdict={v} compact />
            </Link>
          ))}
        </section>
        <section className="board-col stay">
          <h2>Why not tonight</h2>
          <p className="board-lede">Leave these. The call is the point — not another map to parse.</p>
          {notTonight.map((v) => (
            <Link key={v.trail.id} className={`card ${v.call}`} to={`/trail/${v.trail.id}`}>
              <div className={`badge ${v.call}`}>{callLabel(v.call)}</div>
              <div className="net">{v.trail.network}</div>
              <h3>{v.trail.name}</h3>
              <WhyList verdict={v} compact />
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
