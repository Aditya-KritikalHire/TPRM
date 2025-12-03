"use client";

import { AuthProvider, useAuth } from "@/app/providers/AuthProvider";
import Sidebar from "@/app/components/Sidebar";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

function ShellContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;
    if (
      user?.role === "VENDOR" &&
      !pathname?.startsWith("/vendor") &&
      !pathname?.startsWith("/assessments")
    ) {
      router.replace("/vendor/assessments");
    }
  }, [user, isLoading, pathname, router]);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 text-gray-900">
      <Sidebar />
      <main className="flex-1 p-5 overflow-y-auto min-h-0">{children}</main>
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ShellContent>{children}</ShellContent>
    </AuthProvider>
  );
}
