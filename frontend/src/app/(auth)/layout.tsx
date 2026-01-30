"use client";

import { useAuthStore } from "@/features/auth/auth-store";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useRef } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  const { token, _hasHydrated } = useAuthStore();
  const router = useRouter();
  const hasRedirected = useRef(false);

  useEffect(() => {
    if (!_hasHydrated) return;

    if (token && !hasRedirected.current) {
      hasRedirected.current = true;
      router.replace("/project");
    }
  }, [_hasHydrated, router, token]);

  if (!_hasHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (token) {
    return null;
  }

  return (
    <section className="flex items-center justify-center h-full min-h-screen">
      {children}
    </section>
  );
}
