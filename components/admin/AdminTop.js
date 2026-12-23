// Title of an admin page. onToggle adds the "Register open" switch.
export default function AdminTop({ title, isOpen, onToggle }) {
  return (
    <header className="admin-top">
      <h1 className="admin-title">{title}</h1>

      {onToggle && (
        <button
          type="button"
          role="switch"
          aria-checked={isOpen}
          className="switch"
          onClick={onToggle}
        >
          {isOpen ? "Register open" : "Register closed"}
          <span className="switch-track" aria-hidden="true" />
        </button>
      )}
    </header>
  );
}
