"use client";

import { useSyncExternalStore } from "react";
import {
  decodeJwtPayload,
  getJwtTokenCookie,
  type JwtUserClaims,
} from "@/lib/jwt-cookie";

// The browser fires "krishi-jwt-change" when we save or clear the cookie.
function subscribe(callback: () => void) {
  window.addEventListener("krishi-jwt-change", callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("krishi-jwt-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getTokenSnapshot() {
  return getJwtTokenCookie() ?? "";
}

function getServerTokenSnapshot() {
  return "";
}

// Small helper that gives the current user from the JWT cookie.
// This is only used for UI (navbar/menus). The server always checks
// the JWT signature before trusting it.
export function useJwtUser() {
  const token = useSyncExternalStore(
    subscribe,
    getTokenSnapshot,
    getServerTokenSnapshot,
  );

  const user: JwtUserClaims | null = token ? decodeJwtPayload(token) : null;

  return { user, token };
}
