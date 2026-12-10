import AdminGate from "@/components/admin/AdminGate";

export const metadata = { title: "Admin · Farewell Wall" };

// ADMIN frame (organiser): password screen first, then the dashboard.
export default function AdminLayout({ children }) {
  return <AdminGate>{children}</AdminGate>;
}
