"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import AddVendorModal from "./AddVendorModal";
import SearchBar from "@/app/components/SearchBar";

const riskTone = {
  LOW: "success",
  MEDIUM: "warn",
  HIGH: "danger",
  CRITICAL: "danger",
};

const tierTone = {
  TIER_1: "danger",
  TIER_2: "warn",
  TIER_3: "neutral",
};

export default function VendorsPage() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const stats = useMemo(() => {
    const total = vendors.length;
    const byTier = vendors.reduce((acc, v) => {
      const tier = v?.tier || "UNKNOWN";
      acc[tier] = (acc[tier] || 0) + 1;
      return acc;
    }, {});
    return { total, byTier };
  }, [vendors]);

  const filteredVendors = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return vendors;
    return vendors.filter((v) =>
      [
        v.name,
        v.description,
        v.tier,
        v.inherentRiskLevel,
        v.loginEmail,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [vendors, search]);

  const loadVendors = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/vendors");
      setVendors(res.data || []);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Unable to load vendors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVendors();
  }, []);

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
          <div style={{ fontSize: 13, letterSpacing: 1.2, opacity: 0.85 }}>VENDORS</div>
          <h2 style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>Vendor onboarding & risk profile</h2>
          <p style={{ marginTop: 6, maxWidth: 520, color: "#d1d5db" }}>
            Capture core details, set inherent risk, and keep a clean roster for downstream engagements.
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
          <div style={{ display: "flex", gap: 12, marginTop: 8, color: "#f8fafc" }}>
            <div>
              <div style={{ fontSize: 26, fontWeight: 700 }}>{stats.total}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>Total vendors</div>
            </div>
            <div>
              <div style={{ fontSize: 26, fontWeight: 700 }}>{stats.byTier.TIER_1 || 0}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>Tier 1</div>
            </div>
          </div>
        </div>
      </header>

      <div className="panel filter-bar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search vendors by name, tier, or email"
        />
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)} style={{ paddingInline: 16 }}>
          Add vendor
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
          <div className="panel">Loading vendors...</div>
        ) : filteredVendors.length === 0 ? (
          <div className="panel">
            <div style={{ fontWeight: 700 }}>
              {vendors.length === 0 ? "No vendors yet" : "No vendors match your search"}
            </div>
            <div className="muted" style={{ marginTop: 4 }}>
              {vendors.length === 0
                ? "Create your first vendor to start onboarding and risk tracking."
                : "Try a different search term or clear search."}
            </div>
          </div>
        ) : (
          <div className="card-grid">
            {filteredVendors.map((v) => (
              <article key={v._id} className="panel" style={{ display: "grid", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <div>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>Vendor</div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>{v.name}</div>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
                    <span className={`pill ${tierTone[v.tier] || "neutral"}`}>{v.tier}</span>
                    <span className={`pill ${riskTone[v.inherentRiskLevel] || "neutral"}`}>
                      Risk: {v.inherentRiskLevel}
                    </span>
                  </div>
                </div>
                <div className="muted" style={{ fontSize: 13 }}>
                  {v.description || "No description provided."}
                </div>
                <div style={{ fontSize: 13 }}>
                  Inherent score: <span style={{ fontWeight: 700 }}>{v.inherentRiskScore ?? 0}</span>
                </div>
                <div className="muted" style={{ fontSize: 12 }}>
                  Login email: {v.loginEmail || "-"}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <AddVendorModal open={isModalOpen} onClose={() => setIsModalOpen(false)} onAdded={loadVendors} />
    </div>
  );
}
