// The thin line at the top of every page: the site's name + one short fact
export default function TopBar({ children }) {
  return (
    <div className="topbar">
      <span className="brand">Farewell Wall</span>
      <span className="topbar-note">{children}</span>
    </div>
  );
}
