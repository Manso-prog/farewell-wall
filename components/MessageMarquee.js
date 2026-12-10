"use client";

import { useEffect, useRef } from "react";
import Icon from "./Icon";
import { initials, shortName, formatTime } from "@/lib/sample-data";

const SPEED = 28;          // pixels per second
const RESUME_AFTER = 5000; // ms after the last touch before it slides again

// Latest messages that slide on their own.
// Touch or hover pauses them; you can swipe yourself; they resume 5 s after you let go.
export default function MessageMarquee({ notes }) {
  const boxRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    // People who turned on "reduce motion" get a normal swipeable row, no auto-slide
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let hovering = false;      // mouse over it (laptops)
    let pausedUntil = 0;       // time until which a touch keeps it paused
    let pos = box.scrollLeft;  // exact position (scrollLeft rounds to whole pixels)
    let last = performance.now();
    let frame;

    // The list is drawn twice. When we reach the copy, jump back by one copy: looks seamless.
    const half = () => box.scrollWidth / 2;

    function tick(now) {
      const dt = (now - last) / 1000;
      last = now;
      const paused = hovering || now < pausedUntil;
      if (!paused) {
        pos += SPEED * dt;
        if (pos >= half()) pos -= half();
        box.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);

    // Any touch, swipe, wheel or keyboard focus pauses for a while
    function holdPause() {
      pausedUntil = performance.now() + RESUME_AFTER;
    }
    // When the user swipes, continue from where they left it
    function onScroll() {
      if (hovering || performance.now() < pausedUntil) {
        if (box.scrollLeft >= half()) box.scrollLeft -= half();
        pos = box.scrollLeft;
      }
    }
    const enter = () => { hovering = true; };
    const leave = () => { hovering = false; pos = box.scrollLeft; };

    box.addEventListener("pointerdown", holdPause);
    box.addEventListener("touchmove", holdPause, { passive: true });
    box.addEventListener("wheel", holdPause, { passive: true });
    box.addEventListener("focusin", holdPause);
    box.addEventListener("scroll", onScroll, { passive: true });
    box.addEventListener("mouseenter", enter);
    box.addEventListener("mouseleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      box.removeEventListener("pointerdown", holdPause);
      box.removeEventListener("touchmove", holdPause);
      box.removeEventListener("wheel", holdPause);
      box.removeEventListener("focusin", holdPause);
      box.removeEventListener("scroll", onScroll);
      box.removeEventListener("mouseenter", enter);
      box.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div
      className="marquee"
      ref={boxRef}
      tabIndex={0}
      aria-label="Latest messages. Touch or hover to pause, swipe to browse."
    >
      <ul className="marquee-track">
        {[...notes, ...notes].map((n, i) => (
          <li key={`${n.id}-${i}`} className="msg-card gb" aria-hidden={i >= notes.length}>
            <span className="msg-avatar gb">{initials(n.from)}</span>
            <Icon name="Quotes" weight="fill" size={26} className="msg-quote" />
            <p className="msg-text">{n.text}</p>
            <p className="msg-meta">
              <span className="rose">{shortName(n.from)}{n.to && ` → ${n.to}`}</span> · {formatTime(n.time)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
