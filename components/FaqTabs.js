"use client";

import { useState, useEffect } from "react";
import Icon from "./Icon";

const AUTO_NEXT = 6000; // ms before moving to the next question by itself

// BringAm-style FAQ: numbered questions; the open one is highlighted.
// It moves to the next question on its own until someone clicks one.
export default function FaqTabs({ items }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true); // stops after the first click

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((a) => (a + 1) % items.length), AUTO_NEXT);
    return () => clearTimeout(timer);
  }, [active, auto, items.length]);

  return (
    <div className="faq">
      {items.map((item, i) => {
        const open = i === active;
        return (
          <div key={item.q} className={`faq-item ${open ? "open" : ""}`}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={open}
              onClick={() => { setActive(open ? -1 : i); setAuto(false); }}
            >
              <span className="faq-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="faq-text">{item.q}</span>
              <Icon name={open ? "Minus" : "Plus"} size={18} />
            </button>
            <div className="faq-a" hidden={!open}>
              <p>{item.a}</p>
              {open && auto && (
                // the bar fills while waiting for the next question
                <span className="faq-timer" style={{ animationDuration: `${AUTO_NEXT}ms` }} key={active} />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
