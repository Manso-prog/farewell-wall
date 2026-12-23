"use client";

import Signature from "./Signature";
import { useShirt } from "@/lib/use-shirt";

// The class shirt. Every sign-out adds a signature: two columns of five,
// left and right of the buttons. The names are real text on top of a photo of
// the shirt, and CSS blends them into the cotton like ink.
export default function Shirt() {
  const { names } = useShirt();

  return (
    <div className="shirt">
      {/* A photo with a see-through background. Phones download a smaller one. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="shirt-photo"
        src="/shirt-900.webp"
        srcSet="/shirt-900.webp 900w, /shirt-1400.webp 1400w, /shirt-2200.webp 2200w"
        sizes="(min-width: 1024px) 51vw, (min-width: 640px) 690px, 105vw"
        width="900"
        height="848"
        alt=""
        fetchPriority="high"
      />

      <ul className="shirt-names" aria-label="Latest classmates to sign out">
        {(names ?? []).map((n, i) => (
          <li key={n.id} style={{ "--n": i }}>
            <Signature name={n.name} hand={n.hand} max={8.2} room={28.5} />
          </li>
        ))}
      </ul>
    </div>
  );
}
