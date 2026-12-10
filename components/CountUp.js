"use client";

import { useEffect, useState } from "react";

// Counts from 0 up to `to` in about 0.9 s (eases out, so it slows down at the end).
// Shows the final number straight away for people who turned on "reduce motion".
export default function CountUp({ to, duration = 900 }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    let frame;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out
      setValue(Math.round(to * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame); // stop if the page changes
  }, [to, duration]);

  return <span className="count">{value}</span>;
}
