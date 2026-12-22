import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { JWT_COOKIE_NAME } from "@/lib/jwt-cookie";

const authBaseURL = process.env.BETTER_AUTH_URL || "http://localhost:3000";

// Public keys from BetterAuth's /api/auth/jwks endpoint.
const JWKS = createRemoteJWKSet(new URL("/api/auth/jwks", authBaseURL));

export async function proxy(request: NextRequest) {
  const token = request.cookies.get(JWT_COOKIE_NAME)?.value;
  let tokenIsValid = false;

  if (token) {
    try {
      // Check that the JWT is real and not expired.
      await jwtVerify(token, JWKS, {
        issuer: authBaseURL,
        audience: authBaseURL,
      });
      tokenIsValid = true;
    } catch {
      tokenIsValid = false;
    }
  }

  const isAuthPage = ["/login", "/register"].includes(request.nextUrl.pathname);
  if (isAuthPage) {
    if (tokenIsValid) return NextResponse.redirect(new URL("/dashboard", request.url));
    const response = NextResponse.next();
    if (token) response.cookies.delete(JWT_COOKIE_NAME);
    return response;
  }

  if (!tokenIsValid) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set(
      "redirect",
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
    );

    const response = NextResponse.redirect(loginUrl);

    // Remove an expired or broken JWT cookie.
    if (token) {
      response.cookies.delete(JWT_COOKIE_NAME);
    }

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register"],
};
