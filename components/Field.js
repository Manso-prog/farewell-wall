import Icon from "./Icon";
import ErrorText from "./ErrorText";

// One form field: label, box, input, and a message underneath.
//   prefix    text shown inside the box before the input ("F-")
//   isOk      shows the tick
//   isWrong   makes the border red
//   error     red message under the box (also makes the border red)
//   note      grey help text, shown when there is no error
// Everything else (placeholder, onBlur, …) goes straight to the <input>.
export default function Field({
  id,
  label,
  value,
  onChange,
  prefix,
  isOk,
  isWrong,
  error,
  note,
  ...inputProps
}) {
  const hasError = Boolean(error || isWrong);
  const messageId = `${id}-msg`;

  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
      </label>

      <div className={hasError ? "box bad" : "box"}>
        {prefix && (
          <span className="box-prefix" aria-hidden="true">
            {prefix}
          </span>
        )}
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={hasError}
          aria-describedby={error || note ? messageId : undefined}
          {...inputProps}
        />
        {isOk && <Icon name="Check" size={18} className="box-ok" />}
      </div>

      <ErrorText id={messageId}>{error}</ErrorText>
      {note && !error && (
        <p id={messageId} className="note">
          {note}
        </p>
      )}
    </div>
  );
}
