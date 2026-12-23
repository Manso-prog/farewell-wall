import { HANDS } from "@/lib/signature";

// Three buttons, one for each signature style, written with the student's first name
export default function HandPicker({ sample, hand, onPick }) {
  const word = sample || "Name";

  return (
    <div className="field">
      <span id="style-label" className="field-label">
        Signature style
      </span>
      <div className="hands" role="group" aria-labelledby="style-label">
        {HANDS.map((style, i) => (
          <button
            key={style.font}
            type="button"
            className={`hand hand-${i + 1}`}
            style={{ fontFamily: style.font }}
            aria-label={`Signature style ${i + 1}`}
            aria-pressed={hand === i}
            onClick={() => onPick(i)}
          >
            {word.slice(0, 9)}
          </button>
        ))}
      </div>
    </div>
  );
}
