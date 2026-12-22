"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Popover, toast } from "@heroui/react";
import {
  FiArrowLeft,
  FiChevronDown,
  FiLoader,
  FiLogOut,
  FiUser,
} from "react-icons/fi";
import type { DashboardRole } from "@/components/dashboard/DashboardSidebar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import ProfileAvatar from "@/components/profile-avatar";
import { authClient } from "@/lib/auth-client";
import { clearJwtTokenCookie } from "@/lib/jwt-cookie";

type DashboardTopbarProps = {
  name?: string | null;
  image?: string | null;
  role: DashboardRole;
};

const rolePanelLabel: Record<DashboardRole, string> = {
  user: "User Panel",
  operator: "Operator Panel",
  admin: "Admin Panel",
};

const roleLabel: Record<DashboardRole, string> = {
  user: "User",
  operator: "Operator",
  admin: "Admin",
};

export default function DashboardTopbar({
  name,
  image,
  role,
}: DashboardTopbarProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const displayName = name?.trim() || "KrishiHaat user";

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        setLoggingOut(false);
        toast.danger(error.message || "Could not log out. Please try again.");
        return;
      }

      clearJwtTokenCookie();
      setMenuOpen(false);
      toast.success("Logged out successfully.");
      router.push("/");
      router.refresh();
    } catch {
      setLoggingOut(false);
      toast.danger("Could not log out. Please try again.");
    }
  }

  return (
    <header
      data-slot="dashboard-topbar"
      className="sticky top-0 z-30 border-b border-green-900/10 bg-[#f7f3e8]/95 backdrop-blur"
    >
      <div className="flex min-h-16 w-full items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-2">
          <SidebarTrigger className="size-9 shrink-0 rounded-xl border border-green-900/10 bg-white text-green-800 shadow-sm hover:bg-green-50 hover:text-green-900" />
          <div className="shrink-0">
            <h1 className="text-lg font-bold tracking-tight text-green-950 sm:text-xl">
              Dashboard
            </h1>
            <p className="mt-0.5 w-fit rounded-full bg-green-100 px-2 py-0.5 text-[11px] leading-4 font-semibold text-green-800">
              {rolePanelLabel[role]}
            </p>
          </div>
        </div>

        <Popover isOpen={menuOpen} onOpenChange={setMenuOpen}>
          {/* HeroUI wraps the trigger in a div; min-w-0 lets that wrapper
              shrink on narrow screens so the profile button can truncate. */}
          <Popover.Trigger className="min-w-0">
            <button
              type="button"
              aria-label="Open profile menu"
              className="flex w-full max-w-[12rem] min-w-0 items-center gap-2 rounded-full border border-green-900/10 bg-white py-1 pr-2 pl-1 text-left shadow-sm transition hover:border-green-300 hover:bg-green-50 sm:max-w-xs sm:gap-2.5 sm:pr-3"
            >
              <ProfileAvatar image={image} name={name} size="sm" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-green-950">
                  {displayName}
                </span>
                <span className="block truncate text-[11px] leading-4 font-medium text-green-700">
                  {roleLabel[role]}
                </span>
              </span>
              <FiChevronDown
                className={`size-4 shrink-0 text-green-700 transition-transform ${
                  menuOpen ? "rotate-180" : ""
                }`}
                aria-hidden
              />
            </button>
          </Popover.Trigger>

          <Popover.Content
            placement="bottom end"
            offset={8}
            className="z-50 w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-green-200 bg-white p-0 text-green-950 shadow-xl"
          >
            <div className="border-b border-green-900/10 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <ProfileAvatar image={image} name={name} size="md" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-green-950">
                    {displayName}
                  </p>
                  <p className="mt-0.5 truncate text-xs font-medium text-green-700">
                    {rolePanelLabel[role]}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-1.5">
              <Link href="/dashboard/profile" onClick={() => setMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-green-950 hover:bg-green-50">
                <FiUser className="size-4 shrink-0" aria-hidden /> My Profile
              </Link>

              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-green-950 transition hover:bg-green-50"
              >
                <FiArrowLeft
                  className="size-4 shrink-0 text-green-700"
                  aria-hidden
                />
                Back to Home
              </Link>

              <div className="my-1.5 h-px bg-green-900/10" />

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loggingOut ? (
                  <FiLoader
                    className="size-4 shrink-0 animate-spin"
                    aria-hidden
                  />
                ) : (
                  <FiLogOut className="size-4 shrink-0" aria-hidden />
                )}
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          </Popover.Content>
        </Popover>
      </div>
    </header>
  );
}
