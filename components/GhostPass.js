// Laptops only: an empty pass, shown until this person has a real one
export default function GhostPass() {
  return (
    <div className="ghost-pass" aria-hidden="true">
      <p className="pass-line">
        <span>Farewell pass</span>
        <span>No. 000</span>
      </p>
      <div className="ghost-sign" />
      {["Name", "Registration ID", "Date", "Time"].map((label) => (
        <p key={label} className="ghost-row">
          <span>{label}</span>
          <i />
        </p>
      ))}
    </div>
  );
}
