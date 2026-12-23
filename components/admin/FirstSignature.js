"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QrCode from "./QrCode";

// Shown until the first student signs out
export default function FirstSignature() {
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.origin);
  }, []);

  return (
    <section className="first">
      <QrCode value={url} />
      <div>
        <h2>Waiting for the first name.</h2>
        <p>Students scan this code with their phone to sign out.</p>
        <Link href="/admin/qr" className="btn btn-primary">
          Open the QR page
        </Link>
      </div>
    </section>
  );
}
