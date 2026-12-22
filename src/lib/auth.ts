import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db("bechedaw_com");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        enum: ["user", "seller", "admin"],
        defaultValue: "user",
        required: false,
      },
      sellerStatus: {
        type: "string",
        enum: ["pending", "approved", "rejected"],
        defaultValue: "pending",
        required: false,
      },
      isBanned: {
        type: "boolean",
        defaultValue: false,
        required: false,
      },
      phone : {
        type : "string",
        required : false,
        defaultValue : "+880 "
      },
      address : {
        type : "string",
        required : false,
        defaultValue : ""
      }
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  plugins: [jwt()],
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 60 * 60 * 24 * 7,
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
});

export type Session = typeof auth.$Infer.Session;
export type User = NonNullable<(typeof auth.$Infer.Session)["user"]>;
