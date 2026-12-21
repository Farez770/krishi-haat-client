import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { io } from "next/cache";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { ObjectId } from "mongodb";
import { db } from "@/lib/auth";
import { JWT_COOKIE_NAME } from "@/lib/jwt-cookie";

export type AppRole = "user" | "operator" | "admin";

export type AppUser = {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: AppRole;
  isVerified?: boolean;
  phone?: string | null;
  district?: string | null;
  address?: string | null;
  farmName?: string | null;
};

export type AppSession = {
  user: AppUser;
  session: {
    id: string;
  };
};

const authBaseURL = process.env.BETTER_AUTH_URL || "http://localhost:3000";

// Public keys from BetterAuth's /api/auth/jwks endpoint verify every JWT.
const JWKS = createRemoteJWKSet(new URL("/api/auth/jwks", authBaseURL));

export function dashboardPath(role?: string) {
  if (role === "operator") return "/dashboard/operator";
  if (role === "admin") return "/dashboard/admin";
  return "/dashboard/user";
}

// Read the JWT from the request cookie, check its signature, then load the
// current user from MongoDB (so role/isVerified are always up to date).
export async function getCurrentUser(): Promise<AppUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(JWT_COOKIE_NAME)?.value;

  if (!token) return null;

  try {
    // jwtVerify checks the token expiry against the current time. Wait for a
    // real request so this never runs during prerendering (Cache Components).
    await io();

    const { payload } = await jwtVerify(token, JWKS, {
      issuer: authBaseURL,
      audience: authBaseURL,
    });

    const userId = typeof payload.sub === "string" ? payload.sub : "";
    if (!ObjectId.isValid(userId)) return null;

    const user = await db
      .collection("user")
      .findOne({ _id: new ObjectId(userId) });

    if (!user) return null;

    return {
      id: String(user._id),
      name: user.name ?? null,
      email: user.email ?? null,
      image: user.image ?? null,
      role: (user.role ?? "user") as AppRole,
      isVerified: Boolean(user.isVerified),
      phone: user.phone ?? null,
      district: user.district ?? null,
      address: user.address ?? null,
      farmName: user.farmName ?? null,
    };
  } catch {
    return null;
  }
}

export async function requireUser(redirectTo: string): Promise<AppSession> {
  const user = await getCurrentUser();

  if (!user) {
    redirect(`/login?redirect=${encodeURIComponent(redirectTo)}`);
  }

  return {
    user,
    session: { id: user.id },
  };
}

export async function requireRole(
  role: AppRole,
  redirectTo: string,
): Promise<AppSession> {
  const session = await requireUser(redirectTo);
  const user = session.user;

  if ((user.role ?? "user") !== role) {
    redirect(dashboardPath(user.role));
  }

  return session;
}
