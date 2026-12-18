import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  // Auth is handled by Next.js. The Express API uses NEXT_PUBLIC_API_URL instead.
  baseURL: process.env.NEXT_PUBLIC_APP_URL || undefined,
  // jwtClient adds JWT support (for example authClient.jwks()).
  plugins: [jwtClient()],
});
