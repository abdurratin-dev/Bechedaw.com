import type { Metadata } from "next";
import AdminDashboardClient from "./admin-dashboard-client";

export const metadata: Metadata = {
  title: "Bechedaw Admin",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminDashboardClient>{children}</AdminDashboardClient>;
}
