import Link from "next/link";
import Icon from "@/components/Icon";
import HomeIntro from "@/components/HomeIntro";

const STEPS = [
  { icon: "QrCode", title: "Scan", text: "The QR code opens this page on any phone. No app to install." },
  { icon: "Signature", title: "Sign out", text: "Your name and Registration ID. The date and time are recorded for you." },
  { icon: "EnvelopeSimpleOpen", title: "Leave a message", text: "Write to the whole class, or to one classmate." },
  { icon: "Cards", title: "Read the wall", text: "Every message appears on the wall, newest first." },
];

export default function HomePage() {
  return (
    <article className="page">
      {/* Live greeting, title, live counts and stat cards */}
      <HomeIntro />

      <div className="hero-actions">
        <Link href="/signout" className="btn btn-primary">
          <Icon name="Signature" size={18} /> Sign out now
        </Link>
        <Link href="/wall" className="btn btn-ghost">
          <Icon name="Cards" size={18} /> Read the wall
        </Link>
      </div>

      {/* ----- How it works: one card, numbered steps joined by a line ----- */}
      <section className="section">
        <h3 className="section-title">Four steps, <span className="accent">under a minute.</span></h3>
        <ol className="step-list">
          {STEPS.map((s, i) => (
            <li key={s.title} className="step-row">
              <span className="step-dot" aria-hidden="true">{i + 1}</span>
              <div>
                <p className="step-title">{s.title}</p>
                <p className="step-text">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
