import type { ReactNode } from "react";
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
    <section className="bg-[#f7f3e8] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}
