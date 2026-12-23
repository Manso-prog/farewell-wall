import Link from "next/link";
import FarewellPass from "./FarewellPass";
import MessageButton from "./MessageButton";
import TopBar from "./TopBar";

// Title + pass + buttons. Shown after signing out, and on the My pass tab.
export default function PassScreen({ entry, title, text, children }) {
  return (
    <div className="pass-screen">
      <TopBar>Signed out</TopBar>
      <header className="pass-head">
        <h1 className="title title-xl">{title}</h1>
        <p className="lead" role="status">
          {text}
        </p>
      </header>
      <FarewellPass entry={entry} />
      <div className="pass-actions">
        <MessageButton signoutId={entry.id} />
        <Link href="/" className="btn btn-plain">
          Back to home
        </Link>
        {children}
      </div>
    </div>
  );
}
