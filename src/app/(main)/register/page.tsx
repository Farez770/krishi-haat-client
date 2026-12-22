"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { DISTRICTS } from "@/lib/districts";
import { fetchJwtToken } from "@/lib/jwt-cookie";
import ProfilePhotoPicker from "@/components/profile-photo-picker";
import { uploadImage } from "@/lib/upload-image";
import {
  FiChevronDown,
  FiEye,
  FiEyeOff,
  FiInfo,
  FiLock,
  FiMail,
  FiMapPin,
  FiPhone,
  FiShield,
  FiTruck,
  FiUser,
  FiUserPlus,
  FiUsers,
} from "react-icons/fi";
import { FaLeaf, FaSeedling } from "react-icons/fa6";
import { toast } from "@heroui/react";

type Role = "user" | "operator";

const districts = DISTRICTS;

const features = [
  { icon: FaLeaf, label: "From Verified Farmers" },
  { icon: FiTruck, label: "Fresh After Harvest" },
  { icon: FiShield, label: "Fair Price for Everyone" },
];

function getPasswordError(password: string) {
  if (password.length < 6) {
    return "Password must be at least 6 characters.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain one uppercase letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain one lowercase letter.";
  }
  return "";
}

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("user");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoVersion, setPhotoVersion] = useState(0);
  const submitting = useRef(false);

  async function handleEmailSignUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const district = String(formData.get("district") || "").trim();
    const address = String(formData.get("address") || "").trim();
    const password = String(formData.get("password") || "");
    const confirmPassword = String(formData.get("confirmPassword") || "");
    const farmName = String(formData.get("farmName") || "").trim();

    const nextErrors: Record<string, string> = {};

    if (!name) {
      nextErrors.name = "Full name is required.";
    }

    if (!email) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!phone) {
      nextErrors.phone = "Phone number is required.";
    }

    if (!district) {
      nextErrors.district = "Please select your district.";
    }

    const passwordError = getPasswordError(password);
    if (passwordError) {
      nextErrors.password = passwordError;
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    if (role === "operator" && !farmName) {
      nextErrors.farmName = "Farm / Group name is required for operators.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      toast.danger(
        Object.values(nextErrors)[0] ?? "Please check the form and try again.",
      );
      return;
    }

    submitting.current = true;
    setLoading(true);

    const signUpData = {
      name,
      email,
      password,
      phone,
      district,
      address,
      farmName: role === "operator" ? farmName : "",
      role,
    };

    try {
      const { error } = await authClient.signUp.email(
        signUpData as {
          name: string;
          email: string;
          password: string;
        },
      );

      if (error) {
        toast.danger(
          error.code === "USER_ALREADY_EXISTS"
            ? "An account with this email already exists. Try logging in instead."
            : error.message || "Could not create your account.",
        );
        return;
      }

      form.reset();
      setRole("user");
      setShowPassword(false);
      setShowConfirmPassword(false);
      setPhoto(null);
      setPhotoVersion((version) => version + 1);

      // Ask BetterAuth for a JWT token and save it in the krishi_jwt cookie.
      const token = await fetchJwtToken();

      if (!token) {
        toast.danger(
          "Account created, but the JWT token could not be created. Please log in.",
        );
        router.replace("/login");
        return;
      }

      if (photo) {
        try {
          const image = await uploadImage(photo, "profile");
          const { error } = await authClient.updateUser({ image });
          if (error) throw new Error(error.message);
          if (!await fetchJwtToken()) {
            toast.warning("Photo saved. Your profile will refresh on the next sign-in.");
          }
        } catch (error) {
          toast.danger(error instanceof Error ? `Account created. ${error.message}` : "Account created. Could not save the profile photo.");
          router.replace("/dashboard/profile");
          return;
        }
      }

      toast.success("Account created successfully.");

      router.replace(
        role === "operator" ? "/dashboard/operator" : "/dashboard/user",
      );
    } catch {
      toast.danger("Something went wrong. Please try again.");
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  }

  const inputClass =
    "h-11 w-full rounded-lg border border-input bg-white pl-10 pr-10 text-sm text-gray-900 outline-none transition placeholder:text-gray-600 focus:border-green-700 focus:ring-2 focus:ring-ring";
  const errorClass = "mt-1 block text-xs text-red-600";

  return (
    <section className="relative overflow-hidden bg-[#f7f3e8] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="pointer-events-none absolute -left-24 top-10 size-64 rounded-full bg-green-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 size-72 rounded-full bg-lime-200/30 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="overflow-hidden rounded-[1.75rem] border border-green-900/10 bg-[#fbf8ef] shadow-[0_30px_90px_-45px_rgba(20,60,35,0.45)] lg:grid lg:min-h-[700px] lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left decorative panel */}
          <div className="relative hidden overflow-hidden bg-[#14532d] lg:flex lg:flex-col">
            <div className="pointer-events-none absolute -right-28 -top-24 size-[24rem] rounded-full border-[1.75rem] border-lime-300/15" />
            <div className="pointer-events-none absolute -left-16 top-1/3 size-48 rounded-full bg-green-700/40 blur-2xl" />
            <FaLeaf className="pointer-events-none absolute right-14 top-8 size-14 rotate-[24deg] text-lime-300/25" />
            <FaLeaf className="pointer-events-none absolute right-24 top-20 size-8 -rotate-12 text-lime-300/20" />

            <div className="relative z-10 px-9 pt-8 xl:px-11 xl:pt-9">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white"
              >
                <FaLeaf className="size-6 text-lime-300" />
                KrishiHaat
              </Link>

              <h1 className="mt-6 text-3xl font-bold leading-[1.15] tracking-tight text-white xl:text-4xl">
                Farm-to-Home
                <br />
                Harvest Platform
              </h1>
              <span className="mt-3 block h-1.5 w-16 rounded-full bg-lime-300/80" />
              <p className="mt-4 max-w-sm text-sm leading-7 text-lime-50/85 xl:text-base">
                Pre-order fresh, seasonal produce directly from verified farmer
                groups across Bangladesh.
              </p>
            </div>

            <div className="relative mt-6 min-h-[260px] flex-1 overflow-hidden">
              <Image
                src="/hero-image.png"
                alt="Bangladeshi farmer holding a basket of freshly harvested fruit and vegetables"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[66%_28%]"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#14532d] to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#14532d]/70 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#14532d] via-[#14532d]/60 to-transparent" />

              <div className="absolute inset-x-7 bottom-6 z-10 grid grid-cols-3 gap-2">
                {features.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-2 text-center"
                  >
                    <span className="grid size-9 place-items-center rounded-full border border-lime-200/40 bg-[#14532d]/55 text-lime-200 backdrop-blur-sm">
                      <Icon className="size-4" />
                    </span>
                    <span className="text-[0.7rem] font-medium leading-4 text-white/85">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right form panel */}
          <div className="relative flex items-center justify-center bg-[#fbf8ef] px-4 py-6 sm:px-8 lg:px-9 lg:py-8">
            <FaLeaf className="pointer-events-none absolute right-6 top-6 size-9 rotate-12 text-green-200/50 lg:hidden" />

            <div className="w-full max-w-[560px]">
              <div className="mb-5 flex items-center justify-center gap-2 lg:hidden">
                <span className="grid size-9 place-items-center rounded-xl bg-green-800 text-lime-200">
                  <FaLeaf className="size-[1.125rem]" />
                </span>
                <span className="text-lg font-bold tracking-tight text-green-900">
                  KrishiHaat
                </span>
              </div>

              <div className="rounded-[20px] border border-green-900/5 bg-white p-5 shadow-[0_24px_70px_-40px_rgba(20,83,45,0.45)] sm:p-6 lg:p-6">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#14532d] sm:text-[1.75rem]">
                    Create your KrishiHaat account
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Join KrishiHaat and be part of a fair, direct and fresh
                    farm-to-home marketplace.
                  </p>
                </div>

                <form onSubmit={handleEmailSignUp} className="mt-3 space-y-2">
                  <ProfilePhotoPicker key={photoVersion} disabled={loading} onChange={setPhoto} />
                  <div>
                    <span className="text-sm font-semibold text-green-950">
                      Account Type
                    </span>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <label
                        className={`cursor-pointer rounded-xl border p-3 transition ${
                          role === "user"
                            ? "border-green-700 bg-green-50/70"
                            : "border-gray-200 bg-white hover:border-green-400 hover:bg-green-50/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="role"
                          value="user"
                          checked={role === "user"}
                          onChange={() => setRole("user")}
                          className="sr-only"
                        />
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`grid size-4 shrink-0 place-items-center rounded-full border-2 ${
                              role === "user"
                                ? "border-green-700"
                                : "border-gray-300"
                            }`}
                          >
                            {role === "user" ? (
                              <span className="size-2 rounded-full bg-green-700" />
                            ) : null}
                          </span>
                          <FiUsers className="size-5 shrink-0 text-green-700" />
                          <span>
                            <span className="block text-sm font-semibold text-green-950">
                              User (Buyer)
                            </span>
                            <span className="block text-xs text-gray-500">
                              Buy fresh harvests
                            </span>
                          </span>
                        </span>
                      </label>

                      <label
                        className={`cursor-pointer rounded-xl border p-3 transition ${
                          role === "operator"
                            ? "border-green-700 bg-green-50/70"
                            : "border-gray-200 bg-white hover:border-green-400 hover:bg-green-50/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="role"
                          value="operator"
                          checked={role === "operator"}
                          onChange={() => setRole("operator")}
                          className="sr-only"
                        />
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`grid size-4 shrink-0 place-items-center rounded-full border-2 ${
                              role === "operator"
                                ? "border-green-700"
                                : "border-gray-300"
                            }`}
                          >
                            {role === "operator" ? (
                              <span className="size-2 rounded-full bg-green-700" />
                            ) : null}
                          </span>
                          <FaSeedling className="size-[1.15rem] shrink-0 text-green-700" />
                          <span>
                            <span className="block text-sm font-semibold text-green-950">
                              Operator (Farmer)
                            </span>
                            <span className="block text-xs text-gray-500">
                              Sell your harvest
                            </span>
                          </span>
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="text-sm font-semibold text-green-950"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative mt-1.5">
                        <FiUser className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-600" />
                        <input
                          id="name"
                          name="name"
                          type="text"
                          placeholder="Enter your full name"
                          autoComplete="name"
                          className={inputClass}
                        />
                      </div>
                      {errors.name ? (
                        <span className={errorClass}>{errors.name}</span>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="text-sm font-semibold text-green-950"
                      >
                        Email <span className="text-red-500">*</span>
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
                      <label
                        htmlFor="phone"
                        className="text-sm font-semibold text-green-950"
                      >
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <div className="relative mt-1.5">
                        <FiPhone className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-600" />
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="e.g. 01XXXXXXXXX"
                          autoComplete="tel"
                          className={inputClass}
                        />
                      </div>
                      {errors.phone ? (
                        <span className={errorClass}>{errors.phone}</span>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="district"
                        className="text-sm font-semibold text-green-950"
                      >
                        District <span className="text-red-500">*</span>
                      </label>
                      <div className="relative mt-1.5">
                        <FiMapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-600" />
                        <select
                          id="district"
                          name="district"
                          defaultValue=""
                          className={`${inputClass} appearance-none pr-9`}
                        >
                          <option value="" disabled>
                            Select your district
                          </option>
                          {districts.map((district) => (
                            <option key={district} value={district}>
                              {district}
                            </option>
                          ))}
                        </select>
                        <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
                      </div>
                      {errors.district ? (
                        <span className={errorClass}>{errors.district}</span>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="address"
                      className="text-sm font-semibold text-green-950"
                    >
                      Address
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      rows={2}
                      placeholder="Village, road, or delivery address"
                      className="mt-1.5 w-full rounded-lg border border-input bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-600 focus:border-green-700 focus:ring-2 focus:ring-ring"
                    />
                  </div>

                  {role === "operator" ? (
                    <div className="rounded-xl border border-green-200 bg-green-50/70 p-3.5">
                      <label
                        htmlFor="farmName"
                        className="text-sm font-semibold text-green-950"
                      >
                        Farm / Group Name{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="relative mt-1">
                        <FaSeedling className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-600" />
                        <input
                          id="farmName"
                          name="farmName"
                          type="text"
                          placeholder="Enter your farm or group name"
                          className={inputClass}
                        />
                      </div>
                      <p className="mt-2 flex items-start gap-1.5 text-xs leading-5 text-green-800/80">
                        <FiInfo className="mt-0.5 size-3.5 shrink-0" />
                        Operator accounts require admin verification before
                        creating harvest batches.
                      </p>
                      {errors.farmName ? (
                        <span className={errorClass}>{errors.farmName}</span>
                      ) : null}
                    </div>
                  ) : null}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="password"
                        className="text-sm font-semibold text-green-950"
                      >
                        Password <span className="text-red-500">*</span>
                      </label>
                      <div className="relative mt-1.5">
                        <FiLock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-600" />
                        <input
                          id="password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a password"
                          autoComplete="new-password"
                          className={`${inputClass} pr-10`}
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

                    <div>
                      <label
                        htmlFor="confirmPassword"
                        className="text-sm font-semibold text-green-950"
                      >
                        Confirm Password <span className="text-red-500">*</span>
                      </label>
                      <div className="relative mt-1">
                        <FiLock className="absolute left-2 top-1/2 size-4 -translate-y-1/2 text-gray-600" />
                        <input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          autoComplete="new-password"
                          className={`${inputClass} pr-10`}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword((value) => !value)
                          }
                          aria-label={
                            showConfirmPassword
                              ? "Hide password"
                              : "Show password"
                          }
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-600 transition hover:bg-green-50 hover:text-green-700"
                        >
                          {showConfirmPassword ? (
                            <FiEyeOff className="size-4" />
                          ) : (
                            <FiEye className="size-4" />
                          )}
                        </button>
                      </div>
                      {errors.confirmPassword ? (
                        <span className={errorClass}>
                          {errors.confirmPassword}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-green-800 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-green-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 mt-4"
                  >
                    <FiUserPlus className="size-4" />
                    {loading ? "Creating account..." : "Create Account"}
                  </button>
                </form>

                <p className="mt-5 text-center text-sm text-gray-600">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-green-700 transition hover:text-green-900"
                  >
                    Login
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
