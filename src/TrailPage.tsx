import { Link, useNavigate, useParams } from "react-router-dom";
import { mapsUrl, TRAILS } from "./data";
import { TrailMap } from "./TrailMap";

export default function TrailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const trail = TRAILS.find((t) => t.id === id);

  if (!trail) {
    return (
      <main className="stage">
        <p>That line isn’t on the board.</p>
        <Link to="/">Back to tonight</Link>
      </main>
    );
  }

  return (
    <main className="stage">
      <p className="crumb">
        <Link to="/">Tonight</Link> / {trail.network}
      </p>
      {trail.closed && <div className="badge stay">{trail.closed}</div>}
      <h1 className="page-title">{trail.name}</h1>
      <p className="lede">{trail.modify ?? trail.why}</p>

      <div className="hero-actions">
        <a className="btn" href={mapsUrl(trail)} target="_blank" rel="noreferrer">
          Drive to parking
        </a>
        <Link className="btn ghost" to="/">
          Change tonight’s call
        </Link>
      </div>

      <div className="map tall">
        <TrailMap trails={[trail]} focusId={trail.id} onSelect={(tid) => navigate(`/trail/${tid}`)} />
      </div>

      <div className="facts">
        <div>
          <b>Parking</b>
          {trail.parking}
        </div>
        <div>
          <b>Drive</b>
          {trail.driveMin} min from downtown
        </div>
        <div>
          <b>On dirt</b>
          {trail.minutes} min · {trail.km} km · {trail.difficulty}
        </div>
        <div>
          <b>Soil</b>
          {trail.soil}
        </div>
        <div>
          <b>Crowd</b>
          {trail.crowd}
        </div>
        <div>
          <b>Daylight</b>
          {trail.daylight}
        </div>
      </div>

      <h2 className="h2">Field notes</h2>
      {trail.reports.map((r) => (
        <div className="report" key={r.who + r.when}>
          <strong>
            {r.who} · {r.when}
          </strong>
          <span>{r.text}</span>
        </div>
      ))}
    </main>
  );
}
