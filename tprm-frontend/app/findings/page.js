"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import AddFindingModal from "./AddFindingModal";
import AddActionItemModal from "./AddActionItemModal";
import SearchBar from "@/app/components/SearchBar";

const severityTone = {
  LOW: "success",
  MEDIUM: "warn",
  HIGH: "danger",
  CRITICAL: "danger",
};

const statusTone = {
  OPEN: "warn",
  IN_PROGRESS: "info",
  CLOSED: "success",
};

export default function FindingsPage() {
  const [findings, setFindings] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [engagements, setEngagements] = useState([]);
  const [actionItems, setActionItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isFindingModalOpen, setIsFindingModalOpen] = useState(false);
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const loadFindings = async () => {
    setLoading(true);
    setError("");
    try {
      const [findingsRes, actionsRes] = await Promise.all([
        api.get("/findings"),
        api.get("/action-items"),
      ]);
      setFindings(findingsRes.data);
      setActionItems(actionsRes.data || []);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to load findings"
      );
    } finally {
      setLoading(false);
    }
  };

  const loadAssessments = async () => {
    try {
      const [aRes, vRes, eRes] = await Promise.all([
        api.get("/assessments"),
        api.get("/vendors"),
        api.get("/engagements"),
      ]);
      setAssessments(aRes.data || []);
      setVendors(vRes.data || []);
      setEngagements(eRes.data || []);
    } catch {
      // silent
    }
  };

  const closeFinding = async (id) => {
    if (!id) return;
    try {
      await api.patch(`/findings/${id}/status`, { status: "CLOSED" });
      await loadFindings();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to close finding"
      );
    }
  };

  const closeActionItem = async (id) => {
    if (!id) return;
    try {
      await api.patch(`/action-items/${id}/status`, { status: "CLOSED" });
      await loadFindings();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to close action item"
      );
    }
  };

  useEffect(() => {
    loadFindings();
    loadAssessments();
  }, []);

  const filteredFindings = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return findings;
    return findings.filter((f) =>
      [f.title, f.description, f.severity, f.status, f.assessmentId, f._id]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [findings, search]);

  const filteredActionItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return actionItems;
    return actionItems.filter((a) =>
      [a.title, a.description, a.ownerUserId, a.status, a.findingId, a._id]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [actionItems, search]);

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
            FINDINGS & CAPS
          </div>
          <h2 style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>
            Track issues and corrective actions
          </h2>
          <p style={{ marginTop: 6, maxWidth: 520, color: "#d1d5db" }}>
            Capture findings from assessments, assign owners, and keep
            corrective action plans on track.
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
            style={{
              display: "flex",
              gap: 12,
              marginTop: 8,
              color: "#f8fafc",
            }}
          >
            <div>
              <div style={{ fontSize: 26, fontWeight: 700 }}>
                {findings.length}
              </div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>Findings</div>
            </div>
            <div>
              <div style={{ fontSize: 26, fontWeight: 700 }}>
                {findings.filter((f) => f.status !== "CLOSED").length}
              </div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>Open</div>
            </div>
          </div>
        </div>
      </header>

      <div className="panel filter-bar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search findings or action items"
          label="Search"
        />
        <button
          className="btn btn-primary"
          onClick={() => setIsFindingModalOpen(true)}
          style={{ paddingInline: 16 }}
        >
          Create finding
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => setIsActionModalOpen(true)}
          style={{ paddingInline: 16 }}
        >
          Create action item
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
          <div className="panel">Loading findings...</div>
        ) : filteredFindings.length === 0 ? (
          <div className="panel">
            <div style={{ fontWeight: 700 }}>
              {findings.length === 0 ? "No findings yet" : "No findings match your search"}
            </div>
            <div className="muted" style={{ marginTop: 4 }}>
              {findings.length === 0
                ? "Create findings from assessments to manage corrective actions."
                : "Try another term or clear search to see all findings."}
            </div>
          </div>
        ) : (
          <div className="card-grid">
            {filteredFindings.map((f) => (
              <article key={f._id} className="panel" style={{ display: "grid", gap: 8 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>Finding</div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>{f.title}</div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 6,
                      flexWrap: "wrap",
                      justifyContent: "flex-end",
                    }}
                  >
                    <span className={`pill ${severityTone[f.severity] || "neutral"}`}>
                      {f.severity}
                    </span>
                    <span className={`pill ${statusTone[f.status] || "neutral"}`}>
                      {f.status}
                    </span>
                  </div>
                </div>
            <div className="muted" style={{ fontSize: 13 }}>
              Assessment: {f.assessmentId}
            </div>
            <div style={{ fontSize: 13 }}>
              {f.description || "No description provided."}
            </div>
            <div className="muted" style={{ fontSize: 12 }}>ID: {f._id}</div>
            {f.status !== "CLOSED" && (
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => closeFinding(f._id)}
                >
                  Close finding
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    )}
  </section>

      {loading ? null : (
        <section className="panel" style={{ display: "grid", gap: 10 }}>
          <div style={{ fontWeight: 700 }}>Action items</div>
          {filteredActionItems.length === 0 ? (
            <div className="muted" style={{ fontSize: 13 }}>
              {actionItems.length === 0
                ? "No action items yet."
                : "No action items match your search."}
            </div>
          ) : (
            <div className="card-grid">
              {filteredActionItems.map((a) => (
                <article key={a._id} className="panel" style={{ display: "grid", gap: 6 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 8,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 12, color: "#6b7280" }}>
                        Action item
                      </div>
                      <div style={{ fontSize: 15, fontWeight: 700 }}>{a.title}</div>
                    </div>
                    <span className={`pill ${statusTone[a.status] || "neutral"}`}>
                      {a.status || "OPEN"}
                    </span>
                  </div>
                  <div className="muted" style={{ fontSize: 12 }}>
                    Finding: {a.findingId}
                  </div>
                <div style={{ fontSize: 13 }}>
                  {a.description || "No description provided."}
                </div>
                <div
                  style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
                      gap: 6,
                      fontSize: 12,
                    }}
                  >
                    <div>
                      <div className="muted">Owner</div>
                      <div style={{ fontWeight: 700 }}>
                        {a.ownerUserId || "-"}
                      </div>
                    </div>
                    <div>
                      <div className="muted">Due date</div>
                      <div style={{ fontWeight: 700 }}>
                        {a.dueDate?.slice(0, 10) || "-"}
                      </div>
                    </div>
                  </div>
                  <div className="muted" style={{ fontSize: 11 }}>ID: {a._id}</div>
                  {a.status !== "CLOSED" && (
                    <div style={{ display: "flex", justifyContent: "flex-end" }}>
                      <button
                        className="btn btn-secondary"
                        onClick={() => closeActionItem(a._id)}
                      >
                        Close action item
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      <AddFindingModal
        open={isFindingModalOpen}
        onClose={() => setIsFindingModalOpen(false)}
        onAdded={loadFindings}
        assessments={assessments}
        vendors={vendors}
        engagements={engagements}
      />
      <AddActionItemModal
        open={isActionModalOpen}
        onClose={() => setIsActionModalOpen(false)}
        onAdded={loadFindings}
        findings={findings}
      />
    </div>
  );
}
