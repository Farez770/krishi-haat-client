// Name of the browser cookie that holds the JWT token.
// This cookie is NOT HttpOnly on purpose, so you can see the token in
// Chrome DevTools -> Application -> Cookies -> http://localhost:3000.
export const JWT_COOKIE_NAME = "krishi_jwt";

export type JwtUserClaims = {
  sub?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: "user" | "operator" | "admin";
  isVerified?: boolean;
  phone?: string | null;
  district?: string | null;
  address?: string | null;
  farmName?: string | null;
  iat?: number;
  exp?: number;
};

// Tell the navbar (and other client components) that the token changed.
function notifyJwtChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("krishi-jwt-change"));
  }
}

// Save the JWT in a normal (readable) cookie so it is visible in DevTools.
export function saveJwtTokenCookie(token: string) {
  if (typeof document === "undefined") return;
  const maxAge = 7 * 24 * 60 * 60; // 7 days, same as the JWT expiry
  document.cookie = `${JWT_COOKIE_NAME}=${encodeURIComponent(token)}; path=/; max-age=${maxAge}; SameSite=Lax`;
  notifyJwtChanged();
}

export function getJwtTokenCookie(): string | null {
  if (typeof document === "undefined") return null;

  const prefix = `${JWT_COOKIE_NAME}=`;
  const cookie = document.cookie
    .split("; ")
    .find((part) => part.startsWith(prefix));

  if (!cookie) return null;
  return decodeURIComponent(cookie.slice(prefix.length));
}

export function clearJwtTokenCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${JWT_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
  notifyJwtChanged();
}

// Read the data inside a JWT. This is only for showing the user in the UI.
// The server always checks the JWT signature before trusting it.
export function decodeJwtPayload(token: string): JwtUserClaims | null {
  try {
    const payloadPart = token.split(".")[1];
    if (!payloadPart) return null;

    const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "=",
    );

    return JSON.parse(atob(padded)) as JwtUserClaims;
  } catch {
    return null;
  }
}

// Ask BetterAuth for a fresh JWT token and save it in the cookie.
// BetterAuth's /api/auth/token endpoint creates the token from the login cookie.
export async function fetchJwtToken(): Promise<string | null> {
  try {
    const response = await fetch("/api/auth/token", {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });

    if (!response.ok) return null;

    const data = (await response.json()) as { token?: string };
    if (!data.token) return null;

    saveJwtTokenCookie(data.token);
    return data.token;
  } catch {
    return null;
  }
}
