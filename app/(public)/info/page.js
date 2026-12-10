import Link from "next/link";
import Icon from "@/components/Icon";
import FaqTabs from "@/components/FaqTabs";

const RECORDED = [
  { icon: "Signature", title: "Your name", text: "Shown on the wall with your messages." },
  { icon: "Lock", title: "Your Registration ID", text: "Only the organiser can see it. Never shown on the wall." },
  { icon: "Clock", title: "Date and time", text: "Recorded automatically when you sign out." },
  { icon: "EnvelopeSimpleOpen", title: "Your message", text: "Public on the wall, for everyone in the class." },
];

const FAQ = [
  { q: "I don't have a phone with me.", a: "Use the laptop at the sign-out station, or ask the organiser to open this page for you." },
  { q: "I made a mistake in my details.", a: "Tell the organiser. They can correct the register." },
  { q: "Can I leave more than one message?", a: "Yes. Leave one for everyone and others for individual classmates." },
];

export default function InfoPage() {
  return (
    <article className="page">
      <header className="page-head">
        <h2 className="page-title">About<span className="text-gradient">.</span></h2>
      </header>

      <p className="lede">
        The Farewell Wall is the sign-out register for the end of the course.
        It records who left and when, and collects farewell messages in one place.
      </p>

      <section className="section">
        <h3 className="section-title">What we <span className="accent">record.</span></h3>
        <ul className="steps-grid">
          {RECORDED.map((r) => (
            <li key={r.title} className="step-card">
              <span className="icon-circle"><Icon name={r.icon} size={20} /></span>
              <p className="step-title">{r.title}</p>
              <p className="step-text">{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <p className="kicker">FAQ</p>
        <h3 className="section-title">Questions, <span className="accent">answered.</span></h3>
        <FaqTabs items={FAQ} />
      </section>

      <Link href="/signout" className="btn btn-primary btn-cta">
        <Icon name="Signature" size={18} /> Sign out now
      </Link>

    </article>
  );
}
