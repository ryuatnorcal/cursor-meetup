import { Link } from "react-router-dom";
import { TRAILS } from "./data";

export default function TrailsPage() {
  return (
    <main className="stage">
      <h1 className="page-title">The list, if you still want one</h1>
      <p className="lede">
        Same North Shore to Squamish lines. Status and distance without the tonight call — the
        old format.
      </p>
      <div className="classic">
        <table>
          <thead>
            <tr>
              <th>Trail</th>
              <th>Region</th>
              <th>Status</th>
              <th>Feel</th>
              <th>Distance</th>
            </tr>
          </thead>
          <tbody>
            {TRAILS.map((t) => (
              <tr key={t.id}>
                <td>
                  <Link to={`/trail/${t.id}`}>{t.name}</Link>
                </td>
                <td>{t.network}</td>
                <td>{t.closed ? "Closed" : "Open"}</td>
                <td>{t.feel}</td>
                <td>{t.km} km</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
