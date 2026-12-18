import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const mongoUrl =
  process.env.MONGODB_URL ||
  process.env.Mongodb_URI ||
  "mongodb://localhost:27017/krishi-haat";

const client = new MongoClient(mongoUrl);
const db = client.db("krishi-haat-DB");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  secret: process.env.BETTER_AUTH_SECRET || "krishi-haat-dev-secret",

  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",

  trustedOrigins: [
    process.env.CLIENT_URL || "http://localhost:3000",
    process.env.BETTER_AUTH_URL || "http://localhost:3000",
  ],

  emailAndPassword: {
    enabled: true,
  },

  // Google login will be added later.
  // socialProviders: {
  //   google: {
  //     clientId: process.env.GOOGLE_CLIENT_ID as string,
  //     clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
  //   },
  // },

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

          return {
            data: {
              ...userData,
              role: safeRole,
              isVerified: false,
            },
          };
        },
      },
    },
  },
});
