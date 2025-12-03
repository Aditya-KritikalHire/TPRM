"use client";

import RoleGuard from "@/app/components/RoleGuard";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGuard allowedRoles={["ADMIN", "RISK_OWNER", "REVIEWER"]}>
      {children}
    </RoleGuard>
  );
}
