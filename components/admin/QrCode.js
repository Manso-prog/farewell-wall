"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

// Draws a QR code (as SVG) for the given link.
// The SVG comes from the "qrcode" package, not from user input, so it is safe to insert.
export default function QrCode({ value, className = "" }) {
  const [svg, setSvg] = useState("");

  useEffect(() => {
    if (!value) return;
    QRCode.toString(value, {
      type: "svg",
      margin: 0,
      errorCorrectionLevel: "M", // still scans if a little of it is damaged or covered
      color: { dark: "#0f172a", light: "#ffffff" },
    }).then(setSvg);
  }, [value]);

  return (
    <div
      className={`qr-code ${className}`}
      role="img"
      aria-label={value ? `QR code for ${value}` : "QR code loading"}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
