"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers/AuthProvider";

export default function Home() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;
    if (user) {
      const destination =
        user.role === "VENDOR"
          ? "/vendor/assessments"
          : user.role === "REVIEWER"
            ? "/assessments"
            : "/dashboard";
      router.replace(destination);
    } else {
      router.replace("/login");
    }
  }, [user, isLoading, router]);

  return <div className="p-4 text-sm">Redirecting...</div>;
}
