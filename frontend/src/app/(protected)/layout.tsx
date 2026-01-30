"use client";

import { Sidebar } from "@/components";
import { useAuthStore } from "@/features/auth/auth-store";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useRef } from "react";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const { token, _hasHydrated } = useAuthStore();
  const router = useRouter();
  const hasRedirected = useRef(false);

  useEffect(() => {
    if (!_hasHydrated) return;

    if (!token && !hasRedirected.current) {
      hasRedirected.current = true;
      router.replace("/login");
    }
  }, [_hasHydrated, router, token]);

  if (!_hasHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!token) {
    return null;
  }

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 p-8">{children}</div>
    </div>
  );
}
