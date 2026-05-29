"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="px-6 py-4 flex items-center justify-between bg-sage-dark border-b border-sage">
      <Link href="/" className="text-xl font-bold text-white">
        Asian Grocery Hub
      </Link>

      <div className="flex items-center gap-4">
        {session ? (
          <>
            <span className="text-sm text-sage-pale">
              Logged in as {session.user?.name} ({((session.user as any)?.role as string ?? "user").toLowerCase()})
            </span>
            {(session.user as any)?.role === "OWNER" && (
              <Link
                href="/dashboard"
                className="text-sm text-sage-mist font-semibold hover:text-white transition-colors"
              >
                My Store
              </Link>
            )}
            {(session.user as any)?.role === "ADMIN" && (
              <Link
                href="/admin"
                className="text-sm text-red-300 hover:text-red-100 transition-colors"
              >
                Admin
              </Link>
            )}
            <Link
              href="/settings"
              className="text-sm text-sage-pale hover:text-white transition-colors"
            >
              Settings
            </Link>
            <button
              onClick={() => signOut()}
              className="text-sm border border-sage-pale text-sage-pale px-3 py-1 rounded-lg hover:border-white hover:text-white transition-colors"
            >
              Log Out
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="text-sm text-sage-pale hover:text-white transition-colors">
              Log In
            </Link>
            <Link
              href="/register"
              className="text-sm bg-sage-mist text-sage-dark font-semibold px-3 py-1 rounded hover:bg-white transition-colors"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
