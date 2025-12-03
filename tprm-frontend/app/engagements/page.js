"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import AddEngagementModal from "./AddEngagementModal";
import SearchBar from "@/app/components/SearchBar";

const riskTone = {
  LOW: "success",
  MEDIUM: "warn",
  HIGH: "danger",
  CRITICAL: "danger",
};

const detailSections = (engagement) =>
  [
    { label: "Scope", value: engagement.scope || engagement.description },
    { label: "Security", value: engagement.security },
    { label: "Data", value: engagement.data },
  ].filter((item) => item.value && `${item.value}`.trim().length > 0);

export default function EngagementsPage() {
  const [vendors, setVendors] = useState([]);
  const [engagements, setEngagements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const stats = useMemo(() => {
    const total = engagements.length;
    const byStatus = engagements.reduce((acc, e) => {
      acc[e.status || "ACTIVE"] = (acc[e.status || "ACTIVE"] || 0) + 1;
      return acc;
    }, {});
    return { total, byStatus };
  }, [engagements]);

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [vRes, eRes] = await Promise.all([api.get("/vendors"), api.get("/engagements")]);
      setVendors(vRes.data);
      setEngagements(eRes.data);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Unable to load engagements");
    } finally {
      setLoading(false);
    }
  };

  const filteredEngagements = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return engagements;
    return engagements.filter((e) => {
      const vendorName = findVendorName(e.vendorId) || e.vendorName || "";
      return [
        e.name,
        vendorName,
        e.status,
        e.scope,
        e.security,
        e.data,
        e.inherentRiskLevel,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [engagements, search, vendors]);

  useEffect(() => {
    loadData();
  }, []);

  const findVendorName = (id) =>
    vendors.find((v) => v._id === id)?.name ||
    vendors.find((v) => v._id === id?._id)?.name ||
    "";

  return (
    <div className="page-shell" style={{ display: "grid", gap: 18 }}>
      <header
        style={{
          background: "linear-gradient(135deg, #0f172a, #2563eb)",
          color: "#f8fafc",
          borderRadius: 16,
          padding: "22px 24px",
          boxShadow: "0 16px 40px rgba(37, 99, 235, 0.24)",
          display: "flex",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div>
          <div style={{ fontSize: 13, letterSpacing: 1.2, opacity: 0.85 }}>
            ENGAGEMENTS
          </div>
          <h2 style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>
            Scope vendor engagements & risk
          </h2>
          <p style={{ marginTop: 6, maxWidth: 520, color: "#d1d5db" }}>
            Link engagements to vendors, capture scope, and set inherent risk
            ahead of assessments.
          </p>
        </div>
        <div
          className="panel"
          style={{
            background: "rgba(255,255,255,0.08)",
            borderColor: "rgba(255,255,255,0.2)",
            minWidth: 220,
          }}
        >
          <div
            style={{
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1.2,
              opacity: 0.7,
              color: "#f8fafc",
            }}
          >
            Snapshot
          </div>
          <div
            style={{ display: "flex", gap: 12, marginTop: 8, color: "#f8fafc" }}
          >
            <div>
              <div style={{ fontSize: 26, fontWeight: 700 }}>{stats.total}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>Total</div>
            </div>
            <div>
              <div style={{ fontSize: 26, fontWeight: 700 }}>
                {stats.byStatus.ACTIVE || 0}
              </div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>Active</div>
            </div>
          </div>
        </div>
      </header>

      <div className="panel filter-bar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search engagements by name, vendor, or status"
        />
        <button
          className="btn btn-primary"
          onClick={() => setIsModalOpen(true)}
          style={{ paddingInline: 16 }}
        >
          Create engagement
        </button>
      </div>

      {error && (
        <div
          className="panel"
          style={{
            borderColor: "#fca5a5",
            background: "#fef2f2",
            color: "#991b1b",
          }}
        >
          {error}
        </div>
      )}

      <section style={{ display: "grid", gap: 12 }}>
        {loading ? (
          <div className="panel">Loading engagements...</div>
        ) : filteredEngagements.length === 0 ? (
          <div className="panel">
            <div style={{ fontWeight: 700 }}>
              {engagements.length === 0
                ? "No engagements yet"
                : "No engagements match your search"}
            </div>
            <div className="muted" style={{ marginTop: 4 }}>
              {engagements.length === 0
                ? "Create an engagement against a vendor to kick off schedules and assessments."
                : "Try another search or clear search to see all results."}
            </div>
          </div>
        ) : (
          <div className="card-grid">
            {filteredEngagements.map((e) => (
              <article
                key={e._id}
                className="panel"
                style={{ display: "grid", gap: 10 }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>
                      Engagement
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>
                      {e.name}
                    </div>
                  </div>
                  <span
                    className={`pill ${
                      riskTone[e.inherentRiskLevel] || "neutral"
                    }`}
                  >
                    {e.inherentRiskLevel}
                  </span>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
                    gap: 8,
                    fontSize: 13,
                  }}
                >
                  <div>
                    <div className="muted">Vendor</div>
                    <div style={{ fontWeight: 700 }}>
                      {e.vendorId?.name ||
                        e.vendorName ||
                        findVendorName(e.vendorId) ||
                        "—"}
                    </div>
                  </div>
                  <div>
                    <div className="muted">Risk score</div>
                    <div style={{ fontWeight: 700 }}>
                      {e.inherentRiskScore ?? 0}
                    </div>
                  </div>
                  <div>
                    <div className="muted">Status</div>
                    <div style={{ fontWeight: 700 }}>
                      {e.status || "ACTIVE"}
                    </div>
                  </div>
                </div>
                <div className="muted" style={{ fontSize: 13, display: "grid", gap: 6 }}>
                  {detailSections(e).length === 0 ? (
                    <span>No details provided.</span>
                  ) : (
                    detailSections(e).map((item) => (
                      <div key={item.label}>
                        <span style={{ fontWeight: 700, color: "#111827" }}>
                          {item.label}:
                        </span>{" "}
                        <span>{item.value}</span>
                      </div>
                    ))
                  )}
                </div>
                {/* ID intentionally hidden for cleaner view */}
              </article>
            ))}
          </div>
        )}
      </section>

      <AddEngagementModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdded={loadData}
        vendors={vendors}
      />
    </div>
  );
}
