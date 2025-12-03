"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";

type Contract = {
  _id: string;
  name: string;
  vendorId: any;
  expiryDate?: string;
};

type Vendor = { _id: string; name: string };
type Engagement = { _id: string; name?: string };
type Assessment = { _id: string; status?: string };
type Issue = {
  _id: string;
  title: string;
  severity?: string;
  status?: string;
  updatedAt?: string;
  dueDate?: string;
};
type Finding = { _id: string; title: string; status?: string; severity?: string };
type ActionItem = { _id: string; title: string; status?: string; dueDate?: string };

const formatDate = (value?: string) => {
  if (!value) return "-";
  const iso = typeof value === "string" ? value : new Date(value).toISOString();
  return iso.slice(0, 10);
};

const panelStyle = {
  borderRadius: 18,
  background: "linear-gradient(135deg, #ffffff, #f8fafc)",
  border: "1px solid rgba(226,232,240,0.9)",
  boxShadow: "0 18px 45px rgba(15,23,42,0.07)",
} as const;

export default function AdminDashboardPage() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [engagements, setEngagements] = useState<Engagement[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [findings, setFindings] = useState<Finding[]>([]);
  const [actionItems, setActionItems] = useState<ActionItem[]>([]);
  const [expiringContracts, setExpiringContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const [vendorRes, engagementRes, assessmentRes, issueRes, findingRes, actionRes, contractRes] =
          await Promise.all([
            api.get("/vendors"),
            api.get("/engagements"),
            api.get("/assessments"),
            api.get("/issues"),
            api.get("/findings"),
            api.get("/action-items"),
            api.get("/contracts"),
          ]);

        const now = new Date();
        const limit = new Date();
        limit.setDate(now.getDate() + 60);

        setVendors(vendorRes.data || []);
        setEngagements(engagementRes.data || []);
        setAssessments(assessmentRes.data || []);
        setIssues(issueRes.data || []);
        setFindings(findingRes.data || []);
        setActionItems(actionRes.data || []);

        const soon = (contractRes.data || []).filter((c: Contract) => {
          if (!c.expiryDate) return false;
          const d = new Date(c.expiryDate);
          return d >= now && d <= limit;
        });
        setExpiringContracts(soon.slice(0, 5));
      } catch (err: any) {
        setError(err?.response?.data?.message || err?.message || "Unable to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const stats = useMemo(() => {
    const totalAssessments = assessments.length;
    const inProgressAssessments = assessments.filter(
      (a) => a.status === "IN_PROGRESS" || a.status === "UNDER_REVIEW"
    ).length;
    const openFindings = findings.filter((f) => f.status !== "CLOSED").length;
    const openIssues = issues.filter((i) => i.status !== "CLOSED").length;
    const openActions = actionItems.filter((a) => a.status !== "CLOSED").length;
    return {
      vendors: vendors.length,
      engagements: engagements.length,
      assessments: totalAssessments,
      inProgressAssessments,
      openFindings,
      openIssues,
      openActions,
    };
  }, [assessments, findings, actionItems, issues, vendors, engagements]);

  const programCards = useMemo(
    () => [
      {
        label: "Vendors",
        value: stats.vendors,
        sub: "Active ",
        accent: "#22c55e",
        bg: "linear-gradient(135deg, rgba(34,197,94,0.08), rgba(16,185,129,0.03))",
      },
      {
        label: "Engagements",
        value: stats.engagements,
        sub: "",
        accent: "#6366f1",
        bg: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(59,130,246,0.04))",
      },
      {
        label: "Assessments",
        value: stats.assessments,
        sub: `Active: ${stats.inProgressAssessments}`,
        accent: "#f97316",
        bg: "linear-gradient(135deg, rgba(249,115,22,0.08), rgba(251,146,60,0.04))",
      },
      {
        label: "Contracts expiring (60d)",
        value: expiringContracts.length,
        sub: "Renewal radar",
        accent: "#0ea5e9",
        bg: "linear-gradient(135deg, rgba(14,165,233,0.08), rgba(56,189,248,0.04))",
      },
    ],
    [expiringContracts.length, stats.assessments, stats.engagements, stats.inProgressAssessments, stats.vendors]
  );

  const riskCards = useMemo(
    () => [
      {
        label: "Open issues",
        value: stats.openIssues,
        sub: "Across all vendors",
        accent: "#ef4444",
        bg: "linear-gradient(135deg, rgba(239,68,68,0.08), rgba(248,113,113,0.04))",
      },
      {
        label: "Open findings",
        value: stats.openFindings,
        sub: "Needing remediation",
        accent: "#f59e0b",
        bg: "linear-gradient(135deg, rgba(245,158,11,0.08), rgba(253,186,116,0.04))",
      },
      {
        label: "Open action items",
        value: stats.openActions,
        sub: "Owners assigned",
        accent: "#10b981",
        bg: "linear-gradient(135deg, rgba(16,185,129,0.08), rgba(52,211,153,0.04))",
      },
      {
        label: "In-progress reviews",
        value: stats.inProgressAssessments,
        sub: "Assessments moving",
        accent: "#3b82f6",
        bg: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(96,165,250,0.04))",
      },
    ],
    [stats.inProgressAssessments, stats.openActions, stats.openFindings, stats.openIssues]
  );

  const topIssues = useMemo(
    () =>
      issues
        .filter((i) => i.status !== "CLOSED")
        .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""))
        .slice(0, 3),
    [issues]
  );

  const topFindings = useMemo(
    () => findings.filter((f) => f.status !== "CLOSED").slice(0, 3),
    [findings]
  );

  const topActions = useMemo(
    () => actionItems.filter((a) => a.status !== "CLOSED").slice(0, 3),
    [actionItems]
  );

  return (
    <div
      className="p-6 space-y-6"
      style={{ background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 40%, #f1f5f9 100%)" }}
    >
      <header
        className="rounded-3xl p-6 text-white shadow-2xl"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12), transparent 32%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.08), transparent 28%), linear-gradient(135deg, #0f172a, #1d4ed8)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <div className="text-xs uppercase tracking-wide opacity-80">Admin</div>
        <div className="flex items-center gap-3 mt-1">
          <h1 className="text-3xl font-bold">Control center</h1>
          <span
            className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.2)",
              backdropFilter: "blur(6px)",
            }}
          >
            Overview
          </span>
        </div>
        <p className="text-sm opacity-90 max-w-3xl mt-1">
          Fast access to the riskiest items, expiring contracts, and your most common admin actions.
        </p>
        {error ? (
          <div className="mt-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded px-3 py-2">
            {error}
          </div>
        ) : null}
      </header>

      <section className="grid gap-4 lg:grid-cols-4">
        <div className="panel shadow-lg" style={panelStyle}>
          <div className="font-semibold text-lg mb-3 flex items-center justify-between">
            <span>Quick actions</span>
            <span className="text-xs text-gray-500">Do it in one tap</span>
          </div>
          <div className="grid gap-3">
            {[
              { label: "Vendors", href: "/vendors", sub: "Manage & onboard" },
              { label: "Engagements", href: "/engagements", sub: "Scope & track" },
              { label: "Schedules", href: "/schedules", sub: "Cadence" },
              { label: "Assessments", href: "/assessments", sub: "Pipeline" },
              { label: "Issue register", href: "/issues", sub: "Track" },
              { label: "Findings & CAPs", href: "/findings", sub: "Remediate" },
              { label: "Contracts", href: "/contracts", sub: "Expiries" },
              { label: "Users", href: "/users/new", sub: "Access" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl border px-3 py-3 flex items-center justify-between text-sm"
                style={{
                  borderColor: "rgba(226,232,240,0.9)",
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.96), rgba(241,245,249,0.9))",
                  boxShadow: "0 16px 40px rgba(15,23,42,0.08)",
                  transition: "transform 120ms ease, box-shadow 120ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 18px 44px rgba(15,23,42,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 16px 40px rgba(15,23,42,0.08)";
                }}
              >
                <div>
                  <div className="font-semibold flex items-center gap-2">
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: "#1e3a8a",
                        boxShadow: "0 0 0 6px rgba(30,58,138,0.18)",
                      }}
                    />
                    {item.label}
                  </div>
                  <div className="text-xs text-gray-500">{item.sub}</div>
                </div>
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{
                    background: "rgba(30,58,138,0.08)",
                    color: "#1e3a8a",
                    border: "1px solid rgba(30,58,138,0.2)",
                  }}
                >
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="panel shadow-lg" style={panelStyle}>
          <div className="font-semibold text-lg mb-3">Program snapshot</div>
          <div className="grid grid-cols-2 gap-3 text-sm text-gray-900">
            {programCards.map((card) => (
              <div
                key={card.label}
                className="relative overflow-hidden rounded-2xl border p-4 pt-5 shadow-sm transition-transform hover:-translate-y-0.5 min-h-[150px]"
                style={{ borderColor: "rgba(226,232,240,0.8)", background: card.bg }}
              >
                <div
                  className="absolute inset-0 pointer-events-none opacity-60"
                  style={{ background: "radial-gradient(circle at 12% 16%, rgba(255,255,255,0.7), transparent 40%)" }}
                />
                <span
                  className="absolute top-3 right-3 text-[11px] font-semibold px-2 py-1 rounded-full border"
                  style={{ background: "rgba(255,255,255,0.9)", color: card.accent, borderColor: `${card.accent}35` }}
                >
                  
                </span>
                <div className="relative space-y-2 pr-12">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-700 mt-1">
                    {card.label}
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{card.value}</div>
                  {card.sub ? <div className="text-xs text-gray-700">{card.sub}</div> : null}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel shadow-lg" style={panelStyle}>
          <div className="font-semibold text-lg mb-3">Risk items</div>
          <div className="grid grid-cols-2 gap-3 text-sm text-gray-900">
            {riskCards.map((card) => (
              <div
                key={card.label}
                className="relative overflow-hidden rounded-2xl border p-4 pt-5 shadow-sm transition-transform hover:-translate-y-0.5 min-h-[150px]"
                style={{ borderColor: "rgba(226,232,240,0.9)", background: card.bg }}
              >
                <div
                  className="absolute inset-0 pointer-events-none opacity-60"
                  style={{ background: "radial-gradient(circle at 80% 18%, rgba(255,255,255,0.55), transparent 36%)" }}
                />
                <span
                  className="absolute top-3 right-3 text-[11px] font-semibold px-2 py-1 rounded-full border"
                  style={{ background: "rgba(255,255,255,0.9)", color: card.accent, borderColor: `${card.accent}35` }}
                >
                  Alerting
                </span>
                <div className="relative space-y-2 pr-12">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-700 mt-1">
                    {card.label}
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{card.value}</div>
                  {card.sub ? <div className="text-xs text-gray-700">{card.sub}</div> : null}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel shadow-lg" style={panelStyle}>
          <div className="font-semibold text-lg mb-1">Expiring contracts</div>
          <div className="text-sm text-gray-600 mb-2">Next 60 days</div>
          {loading ? (
            <div className="text-sm text-gray-600">Loading...</div>
          ) : expiringContracts.length === 0 ? (
            <div className="text-sm text-gray-600">No upcoming expiries.</div>
          ) : (
            <div className="space-y-2 text-sm">
              {expiringContracts.map((c) => (
                <div
                  key={c._id}
                  className="border rounded-xl px-3 py-3 bg-white/90 shadow-sm hover:-translate-y-0.5 transition-transform"
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold">
                      {vendors.find((v) => v._id === c.vendorId)?.name ||
                        vendors.find((v) => v._id === c.vendorId?._id)?.name ||
                        "-"}
                    </div>
                    <span
                      className="text-xs px-2 py-1 rounded-full"
                      style={{ background: "#eef2ff", color: "#1d4ed8", border: "1px solid #e0e7ff" }}
                    >
                      {formatDate(c.expiryDate)}
                    </span>
                  </div>
                  <div className="text-gray-700 mt-1">{c.name}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="panel shadow-lg lg:col-span-2" style={panelStyle}>
          <div className="flex items-center justify-between mb-2">
            <div className="font-semibold text-lg">Urgent issues</div>
            <a className="text-sm text-blue-700 hover:underline" href="/issues">View all</a>
          </div>
          {loading ? (
            <div className="text-sm text-gray-600">Loading...</div>
          ) : topIssues.length === 0 ? (
            <div className="text-sm text-gray-600">No open issues.</div>
          ) : (
            <div className="space-y-2">
              {topIssues.map((i) => (
                <div
                  key={i._id}
                  className="border rounded-xl px-3 py-3 bg-white/90 flex justify-between gap-3 shadow-md hover:-translate-y-0.5 transition-transform"
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <div>
                    <div className="font-semibold">{i.title}</div>
                    <div className="text-xs text-gray-600">
                      Severity: {i.severity || "MEDIUM"} • Updated {i.updatedAt?.slice(0, 10) || "-"}
                    </div>
                    {i.dueDate ? (
                      <div className="text-xs text-gray-600">Due {formatDate(i.dueDate)}</div>
                    ) : null}
                  </div>
                  <div className="text-sm font-semibold text-gray-800 self-center">
                    {i.status || "OPEN"}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="panel shadow-lg" style={panelStyle}>
          <div className="flex items-center justify-between mb-2">
            <div className="font-semibold text-lg">Open findings</div>
            <a className="text-sm text-blue-700 hover:underline" href="/findings">View all</a>
          </div>
          {loading ? (
            <div className="text-sm text-gray-600">Loading...</div>
          ) : topFindings.length === 0 ? (
            <div className="text-sm text-gray-600">No open findings.</div>
          ) : (
            <div className="space-y-2 text-sm">
              {topFindings.map((f) => (
                <div
                  key={f._id}
                  className="border rounded-xl px-3 py-3 bg-white/90 shadow-md"
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <div className="font-semibold">{f.title}</div>
                  <div className="text-xs text-gray-600">
                    Severity: {f.severity || "LOW"} • Status: {f.status || "OPEN"}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel shadow-lg" style={panelStyle}>
          <div className="flex items-center justify-between mb-2">
            <div className="font-semibold text-lg">Action items</div>
            <a className="text-sm text-blue-700 hover:underline" href="/findings">View all</a>
          </div>
          {loading ? (
            <div className="text-sm text-gray-600">Loading...</div>
          ) : topActions.length === 0 ? (
            <div className="text-sm text-gray-600">No open actions.</div>
          ) : (
            <div className="space-y-2 text-sm">
              {topActions.map((a) => (
                <div
                  key={a._id}
                  className="border rounded-xl px-3 py-3 bg-white/90 shadow-md"
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <div className="font-semibold">{a.title}</div>
                  <div className="text-xs text-gray-600">
                    Status: {a.status || "OPEN"} • Due: {a.dueDate ? formatDate(a.dueDate) : "-"}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel shadow-lg" style={panelStyle}>
          <div className="font-semibold text-lg mb-2">Program reminders</div>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>- Keep at least one ADMIN and one RISK_OWNER active.</li>
            <li>- Refresh schedules after major vendor scope changes.</li>
            <li>- Close CAPs with evidence when remediation is verified.</li>
            <li>- Attach contract links for audit traceability.</li>
            <li>- Move urgent issues to IN_PROGRESS and assign owners.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
