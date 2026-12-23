import Icon from "./Icon";

// A red message with a small warning icon. Shows nothing when there is no error.
export default function ErrorText({ id, role, children }) {
  if (!children) return null;

  return (
    <p id={id} className="field-error" role={role}>
      <Icon name="WarningCircle" size={14} /> {children}
    </p>
  );
}
