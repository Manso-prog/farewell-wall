import { Outfit } from "next/font/google";
import "./globals.css";

// One bold, geometric font for everything (similar to BringAm's)
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"], // 300 = the light titles
  variable: "--font-sans",
});

export const metadata = {
  title: "Farewell Wall",
  description: "Sign out at the end of the course and leave a farewell message.",
};

export const viewport = {
  themeColor: "#ffffff", // colours the phone's browser bar to match
};

// ROOT layout: only fonts and <html>/<body>.
// Each area adds its own frame:
//   app/(public)/layout.js -> event card + tabs (students)
//   app/admin/layout.js    -> login + dashboard (organiser)
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>{children}</body>
    </html>
  );
}
