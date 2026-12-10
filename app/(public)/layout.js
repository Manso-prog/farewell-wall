import EventCard from "@/components/EventCard";
import TabNav from "@/components/TabNav";

// PUBLIC frame (students): event card + main card with tabs.
// The (public) folder name is in brackets, so it does NOT appear in the web address.
export default function PublicLayout({ children }) {
  return (
    <div className="app">
      <EventCard />
      <main className="main-card">
        <TabNav />
        {children}
      </main>
    </div>
  );
}
