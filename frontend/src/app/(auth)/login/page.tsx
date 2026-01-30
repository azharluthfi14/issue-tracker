"use client";

import { DEMO_ACCOUNTS } from "@/constants";
import { useAuthStore } from "@/features/auth/auth-store";
import baseApi from "@/libs/api";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { setAuth } = useAuthStore();
  const router = useRouter();

  const handleLogin = async (email: string) => {
    try {
      const response = await baseApi.post("/login", {
        email,
        password: "password",
      });

      setAuth(response.data.user, response.data.token);
      router.push("/project");
    } catch (error) {
      console.log("error", error);
    }
  };
  return (
    <div className="w-full max-w-md">
      <h1 className="text-2xl font-bold mb-6">Login</h1>
      <div className="mt-6">
        <h2 className="text-sm font-semibold mb-2 text-gray-600">
          Demo Accounts
        </h2>
        <div className="space-y-2">
          {DEMO_ACCOUNTS.map((account) => (
            <button
              key={account.email}
              onClick={() => handleLogin(account.email)}
              className="w-full text-left border border-gray-200 px-3 py-2 rounded-xl hover:bg-gray-50"
            >
              <div className="text-sm font-medium capitalize">
                {account.role}
              </div>
              <div className="text-xs text-gray-500">{account.email}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
