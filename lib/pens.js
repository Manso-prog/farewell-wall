import localFont from "next/font/local";

// The three pen fonts for signatures (free to use: see app/fonts/LICENSE.txt).
// Used by the student pages and by the admin, so they live in one place.
const pen1 = localFont({
  src: "../app/fonts/mr-de-haviland.woff2",
  variable: "--pen-1",
  display: "swap",
});
const pen2 = localFont({
  src: "../app/fonts/mrs-saint-delafield.woff2",
  variable: "--pen-2",
  display: "swap",
  preload: false,
});
const pen3 = localFont({
  src: "../app/fonts/whisper.woff2",
  variable: "--pen-3",
  display: "swap",
  preload: false,
});

export const pens = `${pen1.variable} ${pen2.variable} ${pen3.variable}`;
