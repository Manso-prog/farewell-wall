"use client";

import { useEffect, useState } from "react";
import QrCode from "./admin/QrCode";

// Laptops only: a QR code to this site, so classmates can scan it from the screen
export default function ScanToSign() {
  // Points to wherever the site is running (the Vercel link when live)
  const [site, setSite] = useState({ url: "", host: "" });
  useEffect(() => {
    setSite({ url: window.location.origin, host: window.location.host });
  }, []);

  return (
    <div className="scan">
      <QrCode value={site.url} className="scan-code" />
      <div>
        <p className="scan-title">Scan to sign on your phone</p>
        <p className="scan-url">{site.host}</p>
      </div>
    </div>
  );
}
