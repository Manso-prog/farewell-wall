import Link from "next/link";
import FaqTabs from "@/components/FaqTabs";
import Signature from "@/components/Signature";
import TopBar from "@/components/TopBar";

const STEPS = [
  {
    title: "Sign your name",
    text: "Your name and Registration ID. The time is added for you.",
  },
  {
    title: "Leave a message",
    text: "To the whole class, or to one classmate. Up to five.",
  },
  {
    title: "Keep your pass",
    text: "It shows that you signed out, and it stays on your phone.",
  },
];

// An example student, to show what is public and what is private
const EXAMPLE = [
  ["Full name", "Aminata Kamara"],
  ["Registration ID", "F-22-10234"],
  ["Signed out", "10:24, on the day"],
];

const FAQ = [
  {
    q: "I don't have a phone with me.",
    a: "Use the laptop at the sign-out station, or ask the organiser to open this page for you.",
  },
  {
    q: "I made a mistake in my details.",
    a: "Tell the organiser. They can remove the entry so you can sign out again.",
  },
  {
    q: "I lost my pass.",
    a: "Open My pass and enter the same name and Registration ID. It comes back.",
  },
];

export default function InfoPage() {
  return (
    <div className="duo info">
      <TopBar>Info</TopBar>
      <section className="duo-left">
        <div className="stack">
          <h1 className="title">One shirt, signed by the whole class.</h1>
          <p className="lead">
            This is the sign-out register for the end of the course. It takes under a
            minute.
          </p>
        </div>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h2 className="step-title">{s.title}</h2>
              <p className="note">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="actions">
          <Link href="/signout" className="btn btn-primary">
            Sign out
          </Link>
        </div>
      </section>

      <div className="duo-right">
        <section className="seen">
          <h2 className="subtitle">What everyone sees</h2>
          <div className="cloth">
            <Signature name="Aminata K." hand={0} max={24} room={74} />
          </div>
          <p className="note">
            Your short name on the shirt, and your messages on the wall.
          </p>

          <h2 className="subtitle">What only the organiser sees</h2>
          <dl className="seen-card">
            {EXAMPLE.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="ask">
          <h2 className="subtitle">Questions</h2>
          <FaqTabs items={FAQ} />
        </section>
      </div>
    </div>
  );
}
