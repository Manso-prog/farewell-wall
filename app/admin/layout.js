import AdminGate from "@/components/admin/AdminGate";
import { pens } from "@/lib/pens";
import "../(public)/public.css"; // the login page uses the same look as the student pages
import "./admin.css";

export const metadata = { title: "Admin · Farewell Wall" };
export const viewport = { themeColor: "#0c1a3f" };

// ADMIN frame (organiser): password screen first, then the dashboard.
export default function AdminLayout({ children }) {
  return (
    <div className={pens}>
      <AdminGate>{children}</AdminGate>
    </div>
  );
}
