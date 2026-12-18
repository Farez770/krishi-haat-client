import { fetchJwtToken, getJwtTokenCookie } from "@/lib/jwt-cookie";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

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
