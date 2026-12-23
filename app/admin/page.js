"use client";

import CountUp from "@/components/CountUp";
import ErrorText from "@/components/ErrorText";
import AdminTop from "@/components/admin/AdminTop";
import EventDate from "@/components/admin/EventDate";
import FirstSignature from "@/components/admin/FirstSignature";
import LatestNames from "@/components/admin/LatestNames";
import { useAdminData } from "@/lib/use-admin-data";

// "1 message", "2 messages"
function count(number, word) {
  return number === 1 ? `1 ${word}` : `${number} ${word}s`;
}

export default function AdminOverview() {
  const data = useAdminData();
  if (!data.ready) return null;

  const { signouts, notes, hidden } = data;
  const onTheWall = notes.length - hidden.length;

  return (
    <>
      <AdminTop title="Overview" isOpen={data.isOpen} onToggle={data.toggleOpen} />
      <ErrorText role="alert">{data.error}</ErrorText>

      <section className="total">
        <p className="total-number">
          <CountUp to={signouts.length} />
        </p>
        <div>
          <p className="total-label">signed out</p>
          <p className="total-note">{count(onTheWall, "message")} on the wall</p>
        </div>
        <EventDate savedDate={data.eventDate} onSave={data.saveEventDate} />
      </section>

      {signouts.length > 0 ? <LatestNames signouts={signouts} /> : <FirstSignature />}
    </>
  );
}
