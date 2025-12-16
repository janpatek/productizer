// NextAuth.js configuration

import { NextAuthOptions } from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import GoogleProvider from "next-auth/providers/google"
import { db } from "@/lib/db"
import { UserRole } from "@prisma/client"

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(db) as any,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        const dbUser = await db.user.findUnique({
          where: { id: user.id },
          select: { id: true, role: true, email: true, name: true, image: true },
        })

        session.user.id = user.id
        session.user.role = dbUser?.role || UserRole.VIEWER
      }
      return session
    },
    async signIn({ user, account }) {
      // Auto-assign role on first sign in
      if (account && user.email) {
        const existingUser = await db.user.findUnique({
          where: { email: user.email },
        })

        // First user becomes ADMIN
        if (!existingUser) {
          const userCount = await db.user.count()
          const role = userCount === 0 ? UserRole.ADMIN : UserRole.VIEWER

          await db.user.upsert({
            where: { email: user.email },
            create: {
              email: user.email,
              name: user.name || null,
              image: user.image || null,
              role,
            },
            update: {},
          })
        }
      }
      return true
    },
  },
  session: {
    strategy: "database",
  },
  pages: {
    signIn: "/auth/signin",
  },
}

// Helper functions for authorization
export async function getCurrentUser(userId: string) {
  return await db.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      image: true,
      role: true,
    },
  })
}

export function isAdmin(role: UserRole): boolean {
  return role === UserRole.ADMIN
}
