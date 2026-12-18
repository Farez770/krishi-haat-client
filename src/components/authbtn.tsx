/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Popover } from "@heroui/react";
import { ChevronDown, LayoutDashboard, LogOut, UserRound } from "lucide-react";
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
  // Read the user from the JWT cookie (no session call needed).
  const { user: jwtUser } = useJwtUser();
  const user = jwtUser as AuthUser | null;

  async function logout() {
    await authClient.signOut();
    clearJwtTokenCookie();
    router.push("/");
    router.refresh();
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2 md:gap-3">
        <button
          type="button"
          onClick={() => router.push("/login")}
          className="rounded border border-green-700 bg-white px-5 py-2.5 text-sm font-semibold text-green-800 transition hover:bg-green-50 md:px-4 md:py-2 md:text-base cursor-pointer"
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => router.push("/register")}
          className="rounded border border-black/10 bg-green-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 md:px-4 md:py-2 md:text-base cursor-pointer"
        >
          Register
        </button>
      </div>
    );
  }

  return (
    <Popover>
      <Popover.Trigger>
        <button
          type="button"
          aria-label="Open profile menu"
          className="flex items-center gap-2 rounded-full border border-green-700 bg-white p-1 pr-2 transition hover:bg-green-50"
        >
          <span className="grid size-8 place-items-center overflow-hidden rounded-full bg-green-700 text-white">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name ?? "Profile"}
                className="size-full object-cover"
              />
            ) : (
              <UserRound className="size-4" />
            )}
          </span>
          <ChevronDown className="size-4 text-green-700" />
        </button>
      </Popover.Trigger>

      <Popover.Content
        placement="bottom end"
        className="z-50 w-64 rounded-2xl border border-green-200 bg-white p-3 shadow-xl"
      >
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center overflow-hidden rounded-full bg-green-700 text-white">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name ?? "Profile"}
                className="size-full object-cover"
              />
            ) : (
              <UserRound className="size-5" />
            )}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {user.name ?? "KrishiHaat user"}
            </p>
            <p className="truncate text-xs text-gray-500">{user.email}</p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-gray-500">Account type</span>
          <span className="rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-semibold text-green-800">
            {roleLabel(user.role)}
          </span>
        </div>

        <div className="my-3 h-px bg-gray-200" />

        <Link
          href={dashboardPath(user.role)}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-green-50"
        >
          <LayoutDashboard className="size-4" />
          Dashboard
        </Link>

        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          <LogOut className="size-4" />
          Logout
        </button>
      </Popover.Content>
    </Popover>
  );
}
