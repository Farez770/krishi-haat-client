import { fetchJwtToken, getJwtTokenCookie } from "@/lib/jwt-cookie";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function openCheckout(orderId: string) {
  const { url } = await apiFetch<{ url: string }>(`/payments/checkout/${orderId}`, { method: "POST" });
  const checkout = new URL(url);
  if (checkout.origin !== "https://checkout.stripe.com") throw new Error("Invalid Stripe Checkout URL.");
  window.location.assign(checkout.href);
}

export class PublicApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function publicApiFetch<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, { cache: "no-store", signal });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new PublicApiError(response.status, data?.message || "Could not load harvest batches.");
  }
  return response.json();
}

// Send a request to the Express API with the JWT in the Authorization header.
async function sendRequest(path: string, options: RequestInit, token: string) {
  return fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers ?? {}),
    },
  });
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  let token = getJwtTokenCookie();

  // If the cookie is missing, ask BetterAuth for a new JWT.
  if (!token) {
    token = await fetchJwtToken();
  }

  if (!token) {
    throw new Error("Please log in to continue.");
  }

  let response = await sendRequest(path, options, token);

  // If the token expired, get a fresh JWT once and try again.
  if (response.status === 401) {
    const freshToken = await fetchJwtToken();

    if (freshToken) {
      response = await sendRequest(path, options, freshToken);
    }
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error((data as { message?: string } | null)?.message || "Request failed. Please try again.");
  }

  return data as T;
}
