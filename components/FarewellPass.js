import Signature from "./Signature";
import { shortName } from "@/lib/sample-data";

// The farewell pass: signature on top, the sign-out details below.
// Used on the sign-out success screen and on the My pass tab.
// Times always in Freetown time, whatever the phone's clock is set to.
const TZ = "Africa/Freetown";

export default function FarewellPass({ entry }) {
  const d = new Date(entry.time);
  const rows = [
    ["Name", entry.name],
    ["Registration ID", entry.regId],
    [
      "Date",
      d.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: TZ,
      }),
    ],
    [
      "Time",
      d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TZ }),
    ],
  ];

  return (
    <div className="pass-card">
      <p className="pass-line">
        <span>Farewell pass</span>
        <span>No. {entry.no || "…"}</span>
      </p>
      <div className="pass-sign">
        <Signature name={shortName(entry.name)} hand={entry.hand} max={26} room={84} />
      </div>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
