import type { ReactNode } from "react";
import DashboardSidebar, {
  type DashboardRole,
} from "@/components/dashboard/DashboardSidebar";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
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
  const session = await requireUser("/dashboard");

  // Role comes from the fresh database user loaded by requireUser, not the browser.
  const role: DashboardRole =
    session.user.role === "operator" || session.user.role === "admin"
      ? session.user.role
      : "user";

  return (
    <SidebarProvider className="min-h-screen w-full bg-[#f7f3e8]">
      <DashboardSidebar
        role={role}
        isVerified={Boolean(session.user.isVerified)}
      />
      <SidebarInset className="min-w-0 bg-[#f7f3e8]">
        <DashboardTopbar
          name={session.user.name}
          image={session.user.image}
          role={role}
        />
        <div className="w-full min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
