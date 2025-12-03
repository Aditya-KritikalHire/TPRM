"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/app/providers/AuthProvider";

const menuItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    roles: ["ADMIN", "RISK_OWNER"],
  },
  { label: "Vendors", href: "/vendors", roles: ["ADMIN", "RISK_OWNER"] },
  {
    label: "Engagements",
    href: "/engagements",
    roles: ["ADMIN", "RISK_OWNER"],
  },
  {
    label: "Questionnaires",
    href: "/questionnaires",
    roles: ["ADMIN", "RISK_OWNER"],
  },
  {
    label: "Schedules",
    href: "/schedules",
    roles: ["ADMIN", "RISK_OWNER"],
  },

  {
    label: "Assessments",
    href: "/assessments",
    roles: ["ADMIN", "RISK_OWNER", "REVIEWER"],
  },
  {
    label: "Issue Register",
    href: "/issues",
    roles: ["ADMIN", "RISK_OWNER", "REVIEWER"],
  },
  {
    label: "Findings & CAPs",
    href: "/findings",
    roles: ["ADMIN", "RISK_OWNER"],
  },
  { label: "Contracts", href: "/contracts", roles: ["ADMIN"] },
  { label: "Users", href: "/users/new", roles: ["ADMIN"] },
  { label: "Vendor Portal", href: "/vendor/assessments", roles: ["VENDOR"] },
];

export default function Sidebar() {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const roleTone: Record<string, { bg: string; color: string }> = {
    ADMIN: { bg: "rgba(255,255,255,0.2)", color: "#fff" },
    RISK_OWNER: { bg: "rgba(255,255,255,0.18)", color: "#e0e7ff" },
    REVIEWER: { bg: "rgba(255,255,255,0.14)", color: "#dbeafe" },
    VENDOR: { bg: "rgba(16,185,129,0.2)", color: "#d1fae5" },
  };
  const roleStyle =
    user?.role && roleTone[user.role]
      ? roleTone[user.role]
      : { bg: "rgba(255,255,255,0.12)", color: "#e0e7ff" };

  if (isLoading || !user) return null;

  return (
    <div
      className="w-64 h-screen flex flex-col text-white"
      style={{
        background: "linear-gradient(180deg, #0f172a, #2563eb)",
        boxShadow: "0 16px 40px rgba(15, 23, 42, 0.18)",
      }}
    >
      <div className="space-y-3">
        <div className="text-xs uppercase tracking-wide text-gray-200 px-4 pt-4">
        </div>
        <nav className="space-y-1 px-2">
          {menuItems
            .filter((item) => item.roles.includes(user.role))
            .map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-3 py-2 rounded text-sm font-medium ${
                    active
                      ? "bg-white text-[#0f172a]"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
        </nav>
      </div>
      <div className="mt-auto pt-4 border-t border-white/15 flex items-center justify-between gap-3 px-4 pb-4">
        <button
          onClick={() => {
            logout();
            router.replace("/login");
          }}
          className="btn btn-secondary"
          style={{
            background: "rgba(255,255,255,0.15)",
            color: "#fff",
            borderColor: "rgba(255,255,255,0.4)",
            fontWeight: 700,
            paddingInline: 14,
          }}
        >
          Logout
        </button>
        <div className="text-right text-white">
          <div
            className="text-sm font-semibold"
            style={{ background: "rgba(255,255,255,0.12)", padding: "4px 8px", borderRadius: 8 }}
          >
            {user.name}
          </div>
          <div
            className="text-xs"
            style={{
              background: roleStyle.bg,
              color: roleStyle.color,
              padding: "3px 8px",
              borderRadius: 8,
              marginTop: 4,
              letterSpacing: 0.4,
              fontWeight: 700,
              textTransform: "uppercase",
            }}
          >
            {user.role}
          </div>
        </div>
      </div>
    </div>
  );
}
