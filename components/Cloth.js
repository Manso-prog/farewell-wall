import Signature from "./Signature";

// A close-up of the shirt. The name appears on the cotton while they type (sign-out form).
export default function Cloth({ name, hand }) {
  return (
    <div className="cloth" aria-live="polite">
      <Signature
        name={name || "Your name"}
        hand={hand}
        max={24}
        room={74}
        className={name ? "" : "is-empty"}
      />
    </div>
  );
}
