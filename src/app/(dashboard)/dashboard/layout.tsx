import type { ReactNode } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { requireUser } from "@/lib/auth-server";

// Dashboard pages read the login session at request time, so they cannot be
// prerendered at build time.
export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  // This is a second check after proxy.ts. It also protects against expired
  // sessions while the user is already inside the dashboard.
  await requireUser("/dashboard");

  return (
    <SidebarProvider className="min-h-screen w-full bg-[#f7f3e8]">
      <DashboardSidebar />
      <SidebarInset className="min-w-0 bg-[#f7f3e8]">
        <div className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
