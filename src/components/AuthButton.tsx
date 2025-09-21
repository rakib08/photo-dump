// components/AuthButton.tsx
"use client";
import { signIn, signOut, useSession } from "next-auth/react";

export default function AuthButton() {
  const { data: session, status } = useSession();
  if (status === "loading") return <button className="opacity-60">…</button>;
  return session ? (
    <div className="flex items-center gap-3">
      <span className="text-sm opacity-80">{session.user?.name}</span>
      <button onClick={() => signOut()} className="rounded-xl bg-white/10 px-3 py-1 hover:bg-white/20">
        Sign out
      </button>
    </div>
  ) : (
    <button onClick={() => signIn("google")} className="rounded-xl bg-white px-3 py-1 text-black hover:bg-white/90">
      Sign in with Google
    </button>
  );
}
