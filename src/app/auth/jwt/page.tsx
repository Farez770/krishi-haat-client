"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { decodeJwtPayload, fetchJwtToken } from "@/lib/jwt-cookie";

function dashboardPath(role?: string) {
  if (role === "operator") return "/dashboard/operator";
  if (role === "admin") return "/dashboard/admin";
  return "/dashboard/user";
}

function getSafeRedirect(value: string | null) {
  if (!value) return null;
  if (!value.startsWith("/") || value.startsWith("//")) return null;
  return value;
}

export default function AuthJwtPage() {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    async function finishLogin() {
      // Google sends the user here after login.
      // We ask BetterAuth for the JWT token and store it in a cookie.
      const token = await fetchJwtToken();

      if (cancelled) return;

      if (!token) {
        const params = new URLSearchParams(window.location.search);
        const redirect = getSafeRedirect(params.get("redirect"));
        router.replace(
          redirect
            ? `/login?redirect=${encodeURIComponent(redirect)}`
            : "/login",
        );
        return;
      }

      const claims = decodeJwtPayload(token);
      const params = new URLSearchParams(window.location.search);
      const safeRedirect = getSafeRedirect(params.get("redirect"));

      router.replace(safeRedirect || dashboardPath(claims?.role));
      router.refresh();
    }

    finishLogin();

    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <section className="grid min-h-[60vh] place-items-center bg-[#f7f3e8] px-4 py-10">
      <div className="rounded-2xl border border-green-900/10 bg-white px-6 py-5 text-center shadow-sm">
        <p className="text-sm font-semibold text-green-950">
          Finishing your login...
        </p>
        <p className="mt-1 text-xs text-gray-500">
          Creating your secure JWT token.
        </p>
      </div>
    </section>
  );
}
