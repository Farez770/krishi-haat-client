"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { decodeJwtPayload, fetchJwtToken } from "@/lib/jwt-cookie";
import { FiCheck, FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import { FaLeaf } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { toast } from "@heroui/react";

type Role = "user" | "operator" | "admin";

function dashboardPath(role?: Role) {
  if (role === "operator") return "/dashboard/operator";
  if (role === "admin") return "/dashboard/admin";
  return "/dashboard/user";
}

function getSafeRedirect(value: string | null) {
  if (!value) return null;
  // Only allow internal paths. "//example.com" is not an internal path.
  if (!value.startsWith("/") || value.startsWith("//")) return null;
  return value;
}

const benefits = [
  "Verified Farmer Groups",
  "Pre-order Seasonal Crops",
  "Fresh & Traceable Produce",
];

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  async function handleEmailLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    const nextErrors: Record<string, string> = {};

    if (!email) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Password is required.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      toast.danger(
        Object.values(nextErrors)[0] ?? "Please check the form and try again.",
      );
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        setLoading(false);
        toast.danger(error.message || "Invalid email or password.");
        return;
      }

      form.reset();
      setShowPassword(false);

      // Ask BetterAuth for a JWT token and save it in the krishi_jwt cookie.
      const token = await fetchJwtToken();

      if (!token) {
        setLoading(false);
        toast.danger(
          "Login succeeded, but the JWT token could not be created. Please try again.",
        );
        return;
      }

      const claims = decodeJwtPayload(token);

      setLoading(false);
      toast.success("Login successful.");

      const searchParams = new URLSearchParams(window.location.search);
      const safeRedirect = getSafeRedirect(searchParams.get("redirect"));

      router.replace(safeRedirect || dashboardPath(claims?.role));
    } catch {
      setLoading(false);
      toast.danger("Something went wrong. Please try again.");
    }
  }

  const googleSignIn = async () => {
    setGoogleLoading(true);

    try {
      const searchParams = new URLSearchParams(window.location.search);
      const safeRedirect = getSafeRedirect(searchParams.get("redirect"));

      const target = safeRedirect || "/dashboard";

      const { error } = await authClient.signIn.social({
        provider: "google",
        // After Google login, go to /auth/jwt. That page saves the JWT token in
        // a cookie and then opens the requested page or the role dashboard.
        callbackURL: `/auth/jwt?redirect=${encodeURIComponent(target)}`,
      });

      if (error) {
        setGoogleLoading(false);
        toast.danger(error.message || "Could not continue with Google.");
      }
    } catch {
      setGoogleLoading(false);
      toast.danger("Could not continue with Google. Please try again.");
    }
  };

  const inputClass =
    "h-11 w-full rounded-lg border border-input bg-white pl-10 pr-10 text-sm text-gray-900 outline-none transition placeholder:text-gray-600 focus:border-green-700 focus:ring-2 focus:ring-ring";
  const errorClass = "mt-1 block text-xs text-red-600";

  return (
    <section className="relative overflow-hidden bg-[#f7f3e8] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="pointer-events-none absolute -left-24 top-10 size-64 rounded-full bg-green-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 size-72 rounded-full bg-lime-200/30 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="overflow-hidden rounded-[1.75rem] border border-green-900/10 bg-[#fbf8ef] shadow-[0_30px_90px_-45px_rgba(20,60,35,0.45)] lg:grid lg:min-h-[620px] lg:grid-cols-2">
          {/* Left decorative panel */}
          <div className="relative hidden overflow-hidden bg-[#14532d] lg:flex lg:flex-col">
            <div className="pointer-events-none absolute -right-28 -top-24 size-[24rem] rounded-full border-[1.75rem] border-lime-300/15" />
            <div className="pointer-events-none absolute -left-16 top-1/3 size-48 rounded-full bg-green-700/40 blur-2xl" />
            <FaLeaf className="pointer-events-none absolute right-14 top-8 size-14 rotate-[24deg] text-lime-300/25" />
            <FaLeaf className="pointer-events-none absolute right-24 top-20 size-8 -rotate-12 text-lime-300/20" />
            <FaLeaf className="pointer-events-none absolute -left-4 top-24 size-20 -rotate-45 text-lime-300/10" />

            <div className="relative z-10 px-9 pt-8 xl:px-11 xl:pt-9">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white"
              >
                <FaLeaf className="size-6 text-lime-300" />
                KrishiHaat
              </Link>

              <h1 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-white xl:text-4xl">
                Farm to Home
              </h1>
              <p className="mt-2 max-w-sm text-base leading-7 text-lime-50/85 xl:text-lg">
                Fresh harvest, directly from our farmers.
              </p>

              <ul className="mt-6 space-y-3">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-2.5 text-sm font-medium text-white/90"
                  >
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-lime-300 text-green-950">
                      <FiCheck className="size-3" strokeWidth={3} />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-auto h-[250px] w-full overflow-hidden">
              <div className="absolute inset-0 rounded-tl-[6rem] bg-green-900">
                <Image
                  src="/hero-image.png"
                  alt="Bangladeshi farmer holding a basket of freshly harvested fruit and vegetables"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="rounded-tl-[6rem] object-cover object-[68%_30%]"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-tl-[6rem] bg-gradient-to-r from-[#14532d] via-[#14532d]/10 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#14532d] via-[#14532d]/60 to-transparent" />
            </div>
          </div>

          {/* Right form panel */}
          <div className="relative flex items-center justify-center bg-[#fbf8ef] px-4 py-6 sm:px-8 lg:px-9 lg:py-8">
            <FaLeaf className="pointer-events-none absolute right-6 top-6 size-9 rotate-12 text-green-200/50 lg:hidden" />

            <div className="w-full max-w-[460px]">
              <div className="mb-5 flex items-center justify-center gap-2 lg:hidden">
                <span className="grid size-9 place-items-center rounded-xl bg-green-800 text-lime-200">
                  <FaLeaf className="size-[1.125rem]" />
                </span>
                <span className="text-lg font-bold tracking-tight text-green-900">
                  KrishiHaat
                </span>
              </div>

              <div className="rounded-[20px] border border-green-900/5 bg-white p-5 shadow-[0_24px_70px_-40px_rgba(20,83,45,0.45)] sm:p-7 lg:p-8">
                <div className="text-center">
                  <h2 className="flex items-center justify-center gap-1.5 text-2xl font-bold tracking-tight text-[#14532d] sm:text-[1.75rem]">
                    Welcome back
                    <FaLeaf className="size-3.5 -rotate-12 text-green-500" />
                    <FaLeaf className="size-2.5 rotate-45 text-lime-500" />
                  </h2>
                  <p className="mt-1.5 text-sm text-gray-500">
                    Login to your KrishiHaat account
                  </p>
                </div>

                <form onSubmit={handleEmailLogin} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="text-sm font-semibold text-green-950"
                    >
                      Email
                    </label>
                    <div className="relative mt-1.5">
                      <FiMail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-600" />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        autoComplete="username"
                        className={inputClass}
                      />
                    </div>
                    {errors.email ? (
                      <span className={errorClass}>{errors.email}</span>
                    ) : null}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <label
                        htmlFor="password"
                        className="text-sm font-semibold text-green-950"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        className="text-xs font-semibold text-green-700 transition hover:text-green-900"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative mt-1.5">
                      <FiLock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-600" />
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        className={inputClass}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-600 transition hover:bg-green-50 hover:text-green-700"
                      >
                        {showPassword ? (
                          <FiEyeOff className="size-4" />
                        ) : (
                          <FiEye className="size-4" />
                        )}
                      </button>
                    </div>
                    {errors.password ? (
                      <span className={errorClass}>{errors.password}</span>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-green-800 px-6 text-lg font-semibold text-white shadow-sm transition hover:bg-green-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Logging in..." : "Login"}
                  </button>
                </form>

                <div className="relative my-5 flex items-center justify-center">
                  <span className="absolute inset-x-0 h-px bg-gray-200" />
                  <span className="relative rounded-full bg-white px-3 text-sm font-medium text-gray-500">
                    OR
                  </span>
                </div>

                <button
                  type="button"
                  onClick={googleSignIn}
                  disabled={googleLoading}
                  className="flex h-11 w-full items-center justify-center gap-2.5 rounded-lg border border-gray-200 bg-white px-6 text-sm font-semibold text-gray-800 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <FcGoogle className="size-[1.15rem]" />
                  {googleLoading ? "Connecting..." : "Continue with Google"}
                </button>

                <p className="mt-5 text-center text-sm text-gray-600">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/register"
                    className="font-semibold text-green-700 transition hover:text-green-900"
                  >
                    Sign up / Register
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
