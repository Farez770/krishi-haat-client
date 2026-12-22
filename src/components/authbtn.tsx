"use client";

import { T, usePublicLanguage } from "@/components/public-language";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Popover, toast } from "@heroui/react";
import { ChevronDown, LayoutDashboard, Loader, LogOut } from "lucide-react";
import ProfileAvatar from "@/components/profile-avatar";
import { authClient } from "@/lib/auth-client";
import { clearJwtTokenCookie } from "@/lib/jwt-cookie";
import { useJwtUser } from "@/lib/use-jwt-user";

type AuthUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: "user" | "operator" | "admin";
};

function roleLabel(role?: AuthUser["role"]) {
  if (role === "operator") return "Operator";
  if (role === "admin") return "Admin";
  return "User";
}

function dashboardPath(role?: AuthUser["role"]) {
  if (role === "operator") return "/dashboard/operator";
  if (role === "admin") return "/dashboard/admin";
  return "/dashboard/user";
}

export default function AuthBtn() {
  const router = useRouter();
  const { t } = usePublicLanguage();
  const [loggingOut, setLoggingOut] = useState(false);
  // Read the user from the JWT cookie (no session call needed).
  const { user: jwtUser } = useJwtUser();
  const user = jwtUser as AuthUser | null;

  async function logout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      const { error } = await authClient.signOut();
      if (error) throw new Error(error.message || "Could not log out.");
      clearJwtTokenCookie();
      toast.success(t("Logged out successfully."));
      router.push("/");
      router.refresh();
    } catch (error) {
      toast.danger(t(error instanceof Error ? error.message : "Could not log out."));
    } finally {
      setLoggingOut(false);
    }
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2 md:gap-3">
        <button
          type="button"
          onClick={() => router.push("/login")}
          className="rounded border border-green-700 bg-white px-5 py-2.5 text-sm font-semibold text-green-800 transition hover:bg-green-50 md:px-4 md:py-2 md:text-base cursor-pointer"
        >
          <T>{"Login"}</T>
        </button>
        <button
          type="button"
          onClick={() => router.push("/register")}
          className="rounded border border-black/10 bg-green-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 md:px-4 md:py-2 md:text-base cursor-pointer"
        >
          <T>{"Register"}</T>
        </button>
      </div>
    );
  }

  return (
    <Popover>
      <Popover.Trigger aria-label={t("Open profile menu")}>
        <span
          className="flex items-center gap-2 rounded-full border border-green-700 bg-white p-1 pr-2 transition hover:bg-green-50"
        >
          <ProfileAvatar image={user.image} name={user.name} size="sm" />
          <ChevronDown className="size-4 text-green-700" />
        </span>
      </Popover.Trigger>

      <Popover.Content
        placement="bottom end"
        className="z-50 w-64 rounded-2xl border border-green-200 bg-white p-3 shadow-xl"
      >
        <div className="flex items-center gap-3">
          <ProfileAvatar image={user.image} name={user.name} size="md" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {user.name ?? t("KrishiHaat user")}
            </p>
            <p className="truncate text-xs text-gray-500">{user.email}</p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-gray-500"><T>{"Account type"}</T></span>
          <span className="rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-semibold text-green-800">
            {t(roleLabel(user.role))}
          </span>
        </div>

        <div className="my-3 h-px bg-gray-200" />

        <Link
          href={dashboardPath(user.role)}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-green-50"
        >
          <LayoutDashboard className="size-4" />
          <T>{"Dashboard"}</T>
        </Link>
        <Link href="/dashboard/profile" className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-green-50"><T>{"My Profile"}</T></Link>

        <button
          type="button"
          onClick={logout}
          disabled={loggingOut}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-60"
        >
          {loggingOut ? <Loader className="size-4 animate-spin" aria-hidden /> : <LogOut className="size-4" aria-hidden />}
          {t(loggingOut ? "Logging out..." : "Logout")}
        </button>
      </Popover.Content>
    </Popover>
  );
}
