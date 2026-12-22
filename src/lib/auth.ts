import { betterAuth, APIError } from "better-auth";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { isDistrict } from "@/lib/districts";

if (process.env.NODE_ENV === "production" && !process.env.BETTER_AUTH_SECRET) {
  throw new Error("BETTER_AUTH_SECRET is required in production.");
}

const mongoUrl =
  process.env.MONGODB_URL ||
  process.env.Mongodb_URI ||
  "mongodb://localhost:27017/krishi-haat";

const authBaseURL =
  process.env.BETTER_AUTH_URL || "http://localhost:3000";

const client = new MongoClient(mongoUrl);
// Other server files (JWT helpers) use the same database connection.
export const db = client.db("krishi-haat-DB");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  secret: process.env.BETTER_AUTH_SECRET || "krishi-haat-dev-secret",

  baseURL: authBaseURL,

  trustedOrigins: [
    process.env.CLIENT_URL || "http://localhost:3000",
    process.env.BETTER_AUTH_URL || "http://localhost:3000",
  ],

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    maxPasswordLength: 128,
  },

  // Google login will be added later.
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  // JWT plugin:
  // - GET /api/auth/token gives the logged-in user a signed JWT.
  // - GET /api/auth/jwks gives the public keys used to verify that JWT.
  plugins: [
    jwt({
      jwt: {
        issuer: authBaseURL,
        audience: authBaseURL,
        expirationTime: "7d",
        // These values are stored inside the JWT token.
        definePayload: ({ user }) => ({
          name: user.name,
          email: user.email,
          image: user.image ?? null,
          role: user.role ?? "user",
          isVerified: Boolean(user.isVerified),
          phone: user.phone ?? null,
          district: user.district ?? null,
          address: user.address ?? null,
          farmName: user.farmName ?? null,
        }),
      },
    }),
  ],

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
        input: true,
      },
      phone: {
        type: "string",
        required: false,
        input: true,
      },
      district: {
        type: "string",
        required: false,
        input: true,
      },
      address: {
        type: "string",
        required: false,
        input: true,
      },
      farmName: {
        type: "string",
        required: false,
        input: true,
      },
      isVerified: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
    },
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const userData = user as {
            role?: string;
            [key: string]: unknown;
          };

          // Only "user" and "operator" are allowed.
          // Anything else is saved as "user".
          const safeRole = userData.role === "operator" ? "operator" : "user";

          // Operators must provide a farm / group name.
          if (
            safeRole === "operator" &&
            !String(userData.farmName || "").trim()
          ) {
            throw new APIError("BAD_REQUEST", {
              message: "Farm / Group name is required for operator accounts.",
            });
          }

          return {
            data: {
              ...userData,
              role: safeRole,
              isVerified: false,
            },
          };
        },
      },
      update: {
        before: async (user, context) => {
          // Never let a client change their own role or verification status.
          // BetterAuth merges returned data with the original update, so we
          // must reject the request instead of deleting keys.
          const data = user as Record<string, unknown>;

          if (data.role !== undefined || data.isVerified !== undefined) {
            throw new APIError("BAD_REQUEST", {
              message: "You cannot change your role or verification status.",
            });
          }

          if (context?.path === "/update-user") {
            function reject(message: string): never {
              throw new APIError("BAD_REQUEST", { message });
            }
            if (data.name !== undefined && (typeof data.name !== "string" || !data.name.trim())) {
              reject("Name is required.");
            }
            if (data.district !== undefined && (typeof data.district !== "string" || (data.district && !isDistrict(data.district)))) {
              reject("Choose a valid district.");
            }
            if (data.phone !== undefined && (typeof data.phone !== "string" || (data.phone && !/^(?:\+?88)?01[3-9]\d{8}$/.test(data.phone.replace(/[ -]/g, ""))))) {
              reject("Enter a valid Bangladeshi mobile number.");
            }
            if (data.address !== undefined && typeof data.address !== "string") {
              reject("Enter a valid address.");
            }
            if (data.farmName !== undefined) {
              const sessionUser = context.context.session?.user as { role?: string } | undefined;
              if (sessionUser?.role !== "operator" || typeof data.farmName !== "string" || !data.farmName.trim()) {
                reject("Only operators can set a non-empty farm name.");
              }
            }
            if (data.image !== undefined && data.image !== null) {
              const url = typeof data.image === "string" ? URL.parse(data.image) : null;
              if (!url || url.protocol !== "https:" || url.username || url.password) {
                reject("Choose a valid HTTPS profile image.");
              }
            }
          }

          return { data: user };
        },
      },
    },
  },
});
