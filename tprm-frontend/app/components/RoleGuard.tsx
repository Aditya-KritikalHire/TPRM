"use client";

import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";
import { useAuth } from "@/app/providers/AuthProvider";

type Role = "ADMIN" | "RISK_OWNER" | "VENDOR" | "REVIEWER";

export default function RoleGuard({
  allowedRoles,
  children,
}: {
  allowedRoles: Role[];
  children: ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace("/login");
      return;
    }

    if (!allowedRoles.includes(user.role)) {
      // Send to root so role-based redirects can route correctly
      router.replace("/");
    }
  }, [user, isLoading, allowedRoles, router]);

  if (isLoading || !user) {
    return <div className="p-4 text-sm">Loading...</div>;
  }

  if (!allowedRoles.includes(user.role)) {
    // while redirecting
    return null;
  }

  return <>{children}</>;
}
