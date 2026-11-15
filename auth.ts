import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { hash, verify } from "@node-rs/argon2";
import { pool } from "@/lib/db";
import { loginSchema } from "@/lib/validation";
import { limit } from "@/lib/rate-limit";

let dummy: Promise<string> | undefined; // lets unknown emails cost the same time as wrong passwords

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      async authorize(raw) {
        const p = loginSchema.safeParse(raw);
        if (!p.success) return null;
        const { email, password } = p.data;
        if (!limit(`login:${email}`, 8, 15 * 60_000)) return null;
        const r = await pool.query("SELECT id, username, password_hash, status, pw_version FROM users WHERE email=$1", [email]);
        const u = r.rows[0];
        dummy ??= hash("not-a-real-password");
        const ok = await verify(u?.password_hash ?? (await dummy), password).catch(() => false);
        if (!u || !ok || u.status !== "active") return null;
        return { id: u.id as string, name: u.username as string, email, pv: u.pw_version as number } as { id: string; name: string; email: string };
      }
    })
  ],
  callbacks: {
    jwt({ token, user }) { if (user?.id) { token.uid = user.id; token.pv = (user as unknown as { pv: number }).pv; } return token; },
    session({ session, token }) { Object.assign(session.user, { id: token.uid as string, pv: token.pv as number }); return session; }
  }
});
