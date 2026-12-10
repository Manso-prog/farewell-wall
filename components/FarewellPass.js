import Icon from "./Icon";

// The farewell pass (ticket) with the "Signed out" stamp.
// Used on the sign-out success screen and on the My pass tab.
// Times always in Freetown time, whatever the phone's clock is set to.
const TZ = "Africa/Freetown";

export default function FarewellPass({ entry }) {
  const d = new Date(entry.time);
  return (
    <div className="pass">
      <div className="pass-top">
        <div>
          <p className="label">Farewell pass · No. {entry.no || "—"}</p>
          <p className="pass-name">{entry.name}</p>
        </div>
        <div className="stamp" aria-label="Signed out">
          <Icon name="Check" weight="bold" size={16} />
          <span>Signed<br />out</span>
        </div>
      </div>
      <div className="pass-cut" aria-hidden="true" />
      <dl className="pass-bottom">
        <div><dt className="label">ID</dt><dd>{entry.regId}</dd></div>
        <div><dt className="label">Date</dt><dd>{d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: TZ })}</dd></div>
        <div><dt className="label">Time</dt><dd>{d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TZ })}</dd></div>
      </dl>
    </div>
  );
}
