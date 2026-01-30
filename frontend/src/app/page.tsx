"use client";

import { useAuthStore } from "@/features/auth/auth-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RootPage() {
  const router = useRouter();
  const token = useAuthStore((s) => s.token);

  useEffect(() => {
    if (token) {
      router.replace("/project");
    } else {
      router.replace("/login");
    }
  }, [router, token]);

  return null;
}
