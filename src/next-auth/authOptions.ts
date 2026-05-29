import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Exclusive",
      credentials: {
        email: { label: "User Email", placeholder: "example@domain.com", type: "email" },
        password: { label: "User password", placeholder: "*******", type: "password" },
      },
      async authorize(credentials) {
        try {
          const resp = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
            method: "POST",
            body: JSON.stringify({
              email: credentials?.email,
              password: credentials?.password,
            }),
            headers: { "Content-Type": "application/json" },
          });
          const data = await resp.json();
          if (data.message === "success") {
            return {
              id: data.user._id,
              email: data.user.email,
              name: data.user.name,
              token: data.token,
            };
          }
          return null;
        } catch (error) {
          throw new Error((error as Error).message);
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.token = (user as any).token;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      (session.user as any).token = token.token;
      (session.user as any).id = token.id;
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};
