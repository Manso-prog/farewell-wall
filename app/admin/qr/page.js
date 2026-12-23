"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "@/components/Icon";
import AdminTop from "@/components/admin/AdminTop";
import QrCode from "@/components/admin/QrCode";
import { EVENT } from "@/lib/sample-data";

export default function QrPage() {
  // The QR code points to wherever this site is running:
  // localhost while we build, the Vercel link after deploy. Nothing to redo later.
  const [url, setUrl] = useState("");
  const [host, setHost] = useState("");
  const [fullOpen, setFullOpen] = useState(false);
  const fullRef = useRef(null);

  useEffect(() => {
    setUrl(window.location.origin);
    setHost(window.location.host);
  }, []);

  // Full screen: show the overlay, and ask the browser for real full screen too
  function openFull() {
    setFullOpen(true);
    requestAnimationFrame(() => fullRef.current?.requestFullscreen?.().catch(() => {}));
  }
  function closeFull() {
    if (document.fullscreenElement) document.exitFullscreen();
    setFullOpen(false);
  }

  // Esc closes it (the browser exits real full screen on Esc by itself)
  useEffect(() => {
    if (!fullOpen) return;
    const onKey = (e) => e.key === "Escape" && setFullOpen(false);
    const onChange = () => !document.fullscreenElement && setFullOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onChange);
    };
  }, [fullOpen]);

  return (
    <>
      <AdminTop title="QR code" />

      <section className="panel qr-panel">
        <div className="qr-box">
          <QrCode value={url} />
          <p className="qr-url">{host}</p>
          <p className="qr-cap">Point a phone camera here</p>
        </div>

        <div className="qr-steps">
          <h2 className="panel-title">How to use it</h2>
          <ol className="numbered">
            <li>
              <strong>Show it full screen</strong> on the laptop at the sign-out station.
            </li>
            <li>
              <strong>Print it</strong> for the door or the desk.
            </li>
            <li>
              Students scan it with their <strong>phone camera</strong>. No app needed.
            </li>
          </ol>
          <div className="qr-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={openFull}>
              <Icon name="Maximize" size={16} /> Show full screen
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => window.print()}
            >
              <Icon name="Printer" size={16} /> Print
            </button>
          </div>
          <p className="qr-note">
            The code always points to the address this site is running on.
          </p>
        </div>
      </section>

      {/* Full-screen view for the sign-out station */}
      {fullOpen && (
        <div
          className="qr-full"
          ref={fullRef}
          role="dialog"
          aria-modal="true"
          aria-label="QR code, full screen"
        >
          <button type="button" className="qr-full-close" onClick={closeFull}>
            <Icon name="X" size={16} /> Close <kbd>Esc</kbd>
          </button>
          <p className="qr-full-title">Scan to sign out</p>
          <QrCode value={url} className="qr-code-lg" />
          <p className="qr-url">{host}</p>
        </div>
      )}

      {/* Only visible when printing: a clean page with the code.
          Placed straight inside <body> so no layout or animation can hide it. */}
      {url &&
        createPortal(
          <div className="qr-print" aria-hidden="true">
            <p className="qr-print-title">Scan to sign out</p>
            <QrCode value={url} />
            <p className="qr-print-sub">{EVENT.title}</p>
            <p className="qr-print-sub">{host}</p>
          </div>,
          document.body,
        )}
    </>
  );
}
