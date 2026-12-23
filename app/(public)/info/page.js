import Link from "next/link";
import FaqTabs from "@/components/FaqTabs";
import TopBar from "@/components/TopBar";

const STEPS = [
  { title: "Scan", text: "The QR code opens this site on any phone. There is no app to install." },
  { title: "Sign your name", text: "Your name and Registration ID. The date and time are recorded for you." },
  { title: "Leave a message", text: "Write to the whole class, or to one classmate." },
  { title: "Read the wall", text: "Every message is there, newest first." },
];

const RECORDED = [
  { title: "Your name", text: "Your first name and last initial show on the shirt and beside your messages. Only the organiser sees your full name." },
  { title: "Your Registration ID", text: "Only the organiser can see it." },
  { title: "Date and time", text: "Recorded automatically when you sign out." },
  { title: "Your messages", text: "Public on the wall, for everyone in the class." },
];

const FAQ = [
  { q: "I don't have a phone with me.", a: "Use the laptop at the sign-out station, or ask the organiser to open this page for you." },
  { q: "I made a mistake in my details.", a: "Tell the organiser. They can remove the entry so you can sign out again." },
  { q: "Can I leave more than one message?", a: "Yes, up to five. Leave one for everyone and others for individual classmates." },
];

export default function InfoPage() {
  return (
    <div className="duo">
      <TopBar>Info</TopBar>
      <section className="duo-left">
        <div className="stack">
        <h1 className="title">How it works.</h1>
        <p className="lead">The Farewell Wall is the sign-out register for the end of the course. It takes under a minute.</p>
        </div>

      <ol className="steps">
        {STEPS.map((s) => <li key={s.title}><h2 className="item-title">{s.title}</h2><p className="note">{s.text}</p></li>)}
      </ol>

        <div className="actions"><Link href="/signout" className="btn btn-primary">Sign out</Link></div>
      </section>

      <div className="duo-right info-right">
        <section>
          <h2 className="subtitle">What we record</h2>
          <dl className="facts">
            {RECORDED.map((r) => <div key={r.title}><dt className="item-title">{r.title}</dt><dd className="note">{r.text}</dd></div>)}
          </dl>
        </section>
        <section>
          <h2 className="subtitle">Questions</h2>
          <FaqTabs items={FAQ} />
        </section>
      </div>
    </div>
  );
}
