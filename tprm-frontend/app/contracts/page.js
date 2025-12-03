"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import AddContractModal from "./AddContractModal";
import SearchBar from "@/app/components/SearchBar";

const statusTone = {
  DRAFT: "neutral",
  ACTIVE: "success",
  EXPIRED: "warn",
  TERMINATED: "danger",
};

const typeTone = {
  MSA: "info",
  DPA: "success",
  NDA: "neutral",
  SLA: "warn",
  ORDER_FORM: "info",
  OTHER: "neutral",
};

const formatDate = (value) => {
  if (!value) return "-";
  const iso = typeof value === "string" ? value : new Date(value).toISOString();
  return iso.slice(0, 10);
};

const toAttachmentHref = (url) => {
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  const base = (api.defaults.baseURL || "").replace(/\/$/, "");
  return `${base}${url.startsWith("/") ? "" : "/"}${url}`;
};

export default function ContractsPage() {
  const [vendors, setVendors] = useState([]);
  const [engagements, setEngagements] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContract, setEditingContract] = useState(null);
  const [search, setSearch] = useState("");

  const vendorMap = useMemo(
    () =>
      vendors.reduce((acc, v) => {
        acc[v._id] = v.name;
        return acc;
      }, {}),
    [vendors],
  );

  const engagementMap = useMemo(
    () =>
      engagements.reduce((acc, e) => {
        acc[e._id] = e.name;
        return acc;
      }, {}),
    [engagements],
  );

  const stats = useMemo(() => {
    const total = contracts.length;
    const byStatus = contracts.reduce((acc, c) => {
      acc[c.status || "DRAFT"] = (acc[c.status || "DRAFT"] || 0) + 1;
      return acc;
    }, {});
    return { total, byStatus };
  }, [contracts]);

  const filteredContracts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return contracts;
    return contracts.filter((c) =>
      [
        c.name,
        c.contractType,
        c.status,
        c.agreementSummary,
        vendorMap[c.vendorId] || c.vendorId,
        engagementMap[c.engagementId] || c.engagementId,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [contracts, search, vendorMap, engagementMap]);

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [vRes, eRes, cRes] = await Promise.all([
        api.get("/vendors"),
        api.get("/engagements"),
        api.get("/contracts"),
      ]);
      setVendors(vRes.data);
      setEngagements(eRes.data);
      setContracts(cRes.data);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Unable to load contracts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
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
          <div style={{ fontSize: 13, letterSpacing: 1.2, opacity: 0.85 }}>
            CONTRACTS
          </div>
          <h2 style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>
            Track vendor contracts & obligations
          </h2>
          <p style={{ marginTop: 6, maxWidth: 520, color: "#d1d5db" }}>
            Link contracts to vendors and engagements, capture key terms, and monitor status/expiry.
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
          placeholder="Search contracts by name, vendor, or status"
          label="Search contracts"
        />
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingContract(null);
            setIsModalOpen(true);
          }}
          style={{ paddingInline: 16 }}
        >
          Create contract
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
          <div className="panel">Loading contracts...</div>
        ) : filteredContracts.length === 0 ? (
          <div className="panel">
            <div style={{ fontWeight: 700 }}>
              {contracts.length === 0 ? "No contracts yet" : "No contracts match your search"}
            </div>
            <div className="muted" style={{ marginTop: 4 }}>
              {contracts.length === 0
                ? "Create a contract to link documentation to vendors and engagements."
                : "Try another search or clear search to see all contracts."}
            </div>
          </div>
        ) : (
          <div className="card-grid">
            {filteredContracts.map((c) => (
              <article key={c._id} className="panel" style={{ display: "grid", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <div>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>Contract</div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>{c.name}</div>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
                    <span className={`pill ${typeTone[c.contractType] || "neutral"}`}>
                      {c.contractType}
                    </span>
                    <span className={`pill ${statusTone[c.status] || "neutral"}`}>
                      {c.status}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))",
                    gap: 8,
                    fontSize: 13,
                  }}
                >
                  <div>
                    <div className="muted">Vendor</div>
                    <div style={{ fontWeight: 700 }}>
                      {vendorMap[c.vendorId] || c.vendorId}
                    </div>
                  </div>
                  <div>
                    <div className="muted">Engagement</div>
                    <div style={{ fontWeight: 700 }}>
                      {engagementMap[c.engagementId] || c.engagementId}
                    </div>
                  </div>
                  <div>
                    <div className="muted">Expiry</div>
                    <div style={{ fontWeight: 700 }}>{formatDate(c.expiryDate)}</div>
                  </div>
                  <div>
                    <div className="muted">Last updated</div>
                    <div style={{ fontWeight: 700 }}>
                      {formatDate(c.updatedAt || c.createdAt)}
                    </div>
                  </div>
                </div>
                <div className="muted" style={{ fontSize: 13 }}>
                  {c.agreementSummary || "No summary provided."}
                </div>
                <div style={{ fontSize: 12, display: "grid", gap: 4 }}>
                  <div>
                    <span className="muted">Contract URL: </span>
                    {c.contractUrl ? (
                      <a href={c.contractUrl} target="_blank" rel="noreferrer">
                        {c.contractUrl}
                      </a>
                    ) : (
                      <span className="muted">None</span>
                    )}
                  </div>
                  <div>
                    <span className="muted">Attachments: </span>
                    {c.attachmentUrls?.length ? (
                      <div style={{ display: "grid", gap: 4, marginTop: 4 }}>
                        {c.attachmentUrls.map((url, idx) => (
                          <a
                            key={idx}
                            href={toAttachmentHref(url)}
                            target="_blank"
                            rel="noreferrer"
                            style={{ fontSize: 12, color: "#2563eb" }}
                          >
                            View attachment {idx + 1}
                          </a>
                        ))}
                      </div>
                    ) : (
                      <span className="muted">None</span>
                    )}
                  </div>
                </div>
                <div className="muted" style={{ fontSize: 12 }}>
                  ID: {c._id}
                </div>
                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      setEditingContract(c);
                      setIsModalOpen(true);
                    }}
                  >
                    Edit
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <AddContractModal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingContract(null);
        }}
        onAdded={loadData}
        vendors={vendors}
        engagements={engagements}
        contract={editingContract}
      />
    </div>
  );
}
