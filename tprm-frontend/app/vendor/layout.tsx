"use client";

import RoleGuard from "@/app/components/RoleGuard";

export default function VendorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGuard allowedRoles={["VENDOR", "ADMIN"]}>{children}</RoleGuard>
  );
}
