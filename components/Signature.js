import { HANDS, fitSize } from "@/lib/signature";

// A name written in one of the pen styles.
// max/room: see fitSize. The box around it needs the CSS "container-type: inline-size".
export default function Signature({ name, hand = 0, max, room, className = "" }) {
  const style = { fontFamily: (HANDS[hand] ?? HANDS[0]).font };
  if (max) style.fontSize = `${fitSize(name, hand, max, room).toFixed(2)}cqw`;
  return (
    <span className={`signature ${className}`} style={style}>
      {name}
    </span>
  );
}
