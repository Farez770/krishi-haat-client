import type { Metadata } from "next";
import AdminUsers from "@/components/dashboard/admin-users";
import { requireRole } from "@/lib/auth-server";

export const instant = false;

export const metadata: Metadata = {
  title: "Manage Users | KrishiHaat",
  description:
    "View registered KrishiHaat users and operator verification status.",
};

export default async function AdminUsersPage() {
  // Only admins can open this page. Other roles are sent to their own dashboard.
  await requireRole("admin", "/dashboard/admin/users");

  return <AdminUsers />;
}
