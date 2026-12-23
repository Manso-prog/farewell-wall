import Link from "next/link";
import Signature from "@/components/Signature";
import { formatTime, shortName } from "@/lib/sample-data";

// The newest sign-outs. The full table is on the Register page.
export default function LatestNames({ signouts }) {
  const newest = signouts.slice(0, 6);

  return (
    <section className="latest">
      <div className="latest-head">
        <h2>Latest</h2>
        <Link href="/admin/register">See all</Link>
      </div>

      <ul>
        {newest.map((person) => (
          <li key={person.id}>
            <span className="latest-name">{person.name}</span>
            <span className="latest-id">{person.regId}</span>
            <span className="latest-time">{formatTime(person.time)}</span>
            <Signature name={shortName(person.name)} hand={person.hand} />
          </li>
        ))}
      </ul>
    </section>
  );
}
