import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SidebarProvider } from "@/components/ui/sidebar";

export default async function SellerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });
  const role = session?.user.role || "user";
  const mainRole = role === "seller" && session?.user.sellerStatus === "approved" ? "seller" : role === "admin" ? "admin" : "user";
  const headersList = await headers();
  const pathname = headersList.get("x-pathname")?.split("/");
  if (!pathname?.includes(mainRole)) redirect(`/dashboard/${mainRole}`);
  return (
    <div className="flex h-screen bg-muted">
      <SidebarProvider>
        <DashboardSidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <DashboardHeader />
          <main className="flex-1 overflow-y-auto p-6 lg:p-8">{children}</main>
        </div>
      </SidebarProvider>
    </div>
  );
}
