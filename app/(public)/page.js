import Link from "next/link";
import Icon from "@/components/Icon";

const STEPS = [
  { icon: "QrCode", title: "Scan", text: "The QR code opens this page on any phone. No app to install." },
  { icon: "Signature", title: "Sign out", text: "Your name and Registration ID. The date and time are recorded for you." },
  { icon: "EnvelopeSimpleOpen", title: "Leave a message", text: "Write to the whole class, or to one classmate." },
  { icon: "Cards", title: "Read the wall", text: "Every message appears on the wall, newest first." },
];

export default function HomePage() {
  return (
    <article className="page">
      <header className="page-head">
        <p className="kicker">Course farewell 2026</p>
        <h2 className="page-title hero-title">Sign out and <span className="accent">say goodbye.</span></h2>
      </header>

      <p className="lede">
        Scan the QR code, sign out with your Registration ID, and leave a message
        for the people you spent the course with. Every entry is time-stamped.
      </p>

      <div className="hero-actions">
        <Link href="/signout" className="btn btn-primary">
          <Icon name="Signature" size={18} /> Sign out now
        </Link>
        <Link href="/wall" className="btn btn-ghost">
          <Icon name="Cards" size={18} /> Read the wall
        </Link>
      </div>

      {/* ----- How it works ----- */}
      <section className="section">
        <p className="kicker">How it works</p>
        <h3 className="section-title">Four steps, <span className="accent">under a minute.</span></h3>
        <ul className="steps-grid">
          {STEPS.map((s, i) => (
            <li key={s.title} className="step-card">
              <div className="step-top">
                <span className="icon-circle"><Icon name={s.icon} size={20} /></span>
                <span className="step-num">0{i + 1}</span>
              </div>
              <p className="step-title">{s.title}</p>
              <p className="step-text">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

    </article>
  );
}
