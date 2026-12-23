"use client";

import { useState } from "react";
import Icon from "./Icon";

// Questions that open one at a time
export default function FaqTabs({ items }) {
  const [active, setActive] = useState(0); // which one is open (-1 = none)

  return (
    <div className="faq">
      {items.map((item, i) => {
        const open = i === active;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={open}
              aria-controls={`faq-${i}`}
              onClick={() => setActive(open ? -1 : i)}
            >
              <span>{item.q}</span>
              <Icon name={open ? "Minus" : "Plus"} size={18} />
            </button>
            <p id={`faq-${i}`} className="faq-a" hidden={!open}>
              {item.a}
            </p>
          </div>
        );
      })}
    </div>
  );
}
