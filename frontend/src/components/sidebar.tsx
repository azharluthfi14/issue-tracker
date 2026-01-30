"use client";

import { MENU } from "@/constants";
import { usePathname, useRouter } from "next/navigation";

export const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="w-64 bg-slate-900 text-white h-screen flex flex-col p-6 fixed left-0 top-0">
      <div className="flex items-center gap-2 mb-10">
        <h1 className="text-xl font-bold tracking-tight">Project Track</h1>
      </div>
      <nav className="space-y-2 flex-1">
        {MENU.map((item) => (
          <button
            key={item.id}
            onClick={() => router.replace(item.path)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${item.path === pathname ? "bg-blue-600" : "hover:bg-slate-800"}`}
          >
            {item.name}
          </button>
        ))}
      </nav>
    </div>
  );
};
