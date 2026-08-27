import type { Verdict } from "./score";

export function WhyList({
  verdict,
  compact,
}: {
  verdict: Verdict;
  compact?: boolean;
}) {
  const showFor = verdict.call !== "stay" || verdict.forReasons.length > 0;
  const showAgainst = verdict.againstReasons.length > 0;

  return (
    <div className={`why ${verdict.call} ${compact ? "compact" : ""}`}>
      {showFor && verdict.forReasons.length > 0 && (
        <div className="why-col for">
          <span className="why-kicker">Why tonight</span>
          <ul>
            {(compact ? verdict.forReasons.slice(0, 2) : verdict.forReasons).map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}
      {showAgainst && (
        <div className="why-col against">
          <span className="why-kicker">Why not tonight</span>
          <ul>
            {(compact ? verdict.againstReasons.slice(0, 2) : verdict.againstReasons).map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
