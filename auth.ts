import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import bcrypt from "bcryptjs";
import { z } from "zod";
import prisma from "./lib/prisma"

const credentialsSchema = z.object({
  email: z
  .email(),
  password: z
  .string()
  .min(8),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const { email, password } = parsed.data;

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user || !user.password) {
          return null;
        }

        const verified = await bcrypt.compare(password, user.password);
        if (!verified) return null;

        const { password: _password, ...safeUser } = user;
        return safeUser;
      },
    }),
  ],
})