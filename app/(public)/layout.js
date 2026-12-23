import { pens } from "@/lib/pens";
import TabNav from "@/components/TabNav";
import "./public.css";

export const viewport = { themeColor: "#0c1a3f" }; // the phone's browser bar matches the navy

// PUBLIC frame (students): the tabs + the page.
// The (public) folder name is in brackets, so it does NOT appear in the web address.
export default function PublicLayout({ children }) {
  return (
    <div className={`fw ${pens}`}>
      <TabNav />
      <main>{children}</main>
    </div>
  );
}
