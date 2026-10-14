import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {
  isAdminAuthConfigured,
  verifyAdminCredentials,
} from "@/lib/auth/admin-auth";

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (
          !isAdminAuthConfigured() ||
          typeof credentials?.email !== "string" ||
          typeof credentials.password !== "string" ||
          !(await verifyAdminCredentials(
            credentials.email,
            credentials.password,
          ))
        ) {
          return null;
        }

        const email = process.env.ADMIN_EMAIL!.trim().toLowerCase();
        return { id: email, email, name: "Admin" };
      },
    }),
  ],
  pages: {
    signIn: "/admin/login",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
