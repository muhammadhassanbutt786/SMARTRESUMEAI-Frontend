"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers";

export default function NavBar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  return (
    <nav className="bg-white border-b px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-brand font-bold text-xl">
        SmartResume AI
      </Link>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-sm text-gray-500">{user.email}</span>
            <button
              onClick={handleLogout}
              className="text-sm text-brand hover:underline"
            >
              Sign out
            </button>
          </>
        ) : (
          <>
            <Link href="/auth/login" className="text-sm text-brand hover:underline">
              Sign in
            </Link>
            <Link
              href="/auth/register"
              className="text-sm bg-brand text-white px-3 py-1.5 rounded-lg hover:bg-brand-dark transition-colors"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
