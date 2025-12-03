"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import AddIssueModal from "./AddIssueModal";
import SearchBar from "@/app/components/SearchBar";

const severityTone: Record<string, string> = {
  LOW: "success",
  MEDIUM: "warn",
  HIGH: "danger",
  CRITICAL: "danger",
};

const statusTone: Record<string, string> = {
  OPEN: "warn",
  IN_PROGRESS: "info",
  CLOSED: "success",
};

type Issue = {
  _id: string;
  title: string;
  description?: string;
  severity?: string;
  status?: string;
  vendorId?: any;
  engagementId?: any;
  assessmentId?: any;
  owner?: string;
  category?: string;
  dueDate?: string;
  updatedAt?: string;
  createdAt?: string;
};

export default function IssuesRegistryPage() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [vendors, setVendors] = useState<any[]>([]);
  const [engagements, setEngagements] = useState<any[]>([]);
  const [assessments, setAssessments] = useState<any[]>([]);
  const [filters, setFilters] = useState({ vendorId: "", status: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const vendorName = (id: any) => {
    if (!id) return "";
    if (typeof id === "object") return id.name || id._id || "";
    return vendors.find((v) => v._id === id)?.name || id;
  };

  const engagementName = (id: any) => {
    if (!id) return "";
    if (typeof id === "object") return id.name || id._id || "";
    return engagements.find((e) => e._id === id)?.name || id;
  };

  const assessmentName = (id: any) => {
    if (!id) return "";
    if (typeof id === "object") return id.name || id._id || "";
    return assessments.find((a) => a._id === id)?.name || id;
  };

  const stats = useMemo(() => {
    const total = issues.length;
    const open = issues.filter((i) => i.status === "OPEN").length;
    const inProgress = issues.filter((i) => i.status === "IN_PROGRESS").length;
    return { total, open, inProgress };
  }, [issues]);

  const filteredIssues = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return issues;
    return issues.filter((issue) => {
      const vendor = vendorName(issue.vendorId);
      const engagement = engagementName(issue.engagementId);
      const assessment = assessmentName(issue.assessmentId);
      return (
        [
          issue.title,
          issue.description,
          issue.owner,
          issue.category,
          issue.status,
          issue.severity,
          vendor,
          engagement,
          assessment,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    });
  }, [issues, search, vendors, engagements, assessments]);

  const loadIssues = async (override?: Partial<typeof filters>) => {
    setLoading(true);
    setError("");
    const activeFilters = { ...filters, ...(override || {}) };
    try {
      const res = await api.get("/issues", {
        params: {
          vendorId: activeFilters.vendorId || undefined,
          status: activeFilters.status || undefined,
        },
      });
      setIssues(res.data || []);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to load issues"
      );
    } finally {
      setLoading(false);
    }
  };

  const loadReferenceData = async () => {
    try {
      const [vRes, eRes, aRes] = await Promise.all([
        api.get("/vendors"),
        api.get("/engagements"),
        api.get("/assessments"),
      ]);
      setVendors(vRes.data || []);
      setEngagements(eRes.data || []);
      setAssessments(aRes.data || []);
    } catch {
      // silent; filters will stay empty if this fails
    }
  };

  useEffect(() => {
    loadIssues();
    loadReferenceData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateStatus = async (id: string, status: string) => {
    setError("");
    try {
      await api.patch(`/issues/${id}/status`, { status });
      await loadIssues();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to update issue"
      );
    }
  };

  const resetFilters = () => {
    const cleared = { vendorId: "", status: "" };
    setFilters(cleared);
    setSearch("");
    void loadIssues(cleared);
  };

  return (
    <div className="page-shell" style={{ display: "grid", gap: 18 }}>
      <header
        style={{
          background: "linear-gradient(135deg, #0f172a, #2563eb)",
          color: "#f8fafc",
          borderRadius: 16,
          padding: "22px 24px",
          boxShadow: "0 16px 40px rgba(37, 99, 235, 0.24)",
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: 16,
        }}
      >
        <div style={{ display: "grid", gap: 8 }}>
          <div style={{ fontSize: 13, letterSpacing: 1.2, opacity: 0.85 }}>
            ISSUE REGISTRY
          </div>
          <h2 style={{ fontSize: 27, fontWeight: 800, marginTop: 2 }}>
            Centralize issues, owners, and due dates
          </h2>
          <p style={{ marginTop: 4, maxWidth: 560, color: "#d1d5db" }}>
            Keep every vendor-related issue in one place, map it to assessments or engagements, and
            push it to closure with clear ownership.
          </p>
        </div>
        <div
          className="panel"
          style={{
            background: "linear-gradient(135deg, rgba(37,99,235,0.35), rgba(59,130,246,0.55))",
            borderColor: "rgba(255,255,255,0.25)",
            color: "#f8fafc",
            display: "grid",
            gap: 8,
            padding: "10px 12px",
            maxWidth: 360,
            maxHeight: 150,
            justifySelf: "end",
            textAlign: "center",
            boxShadow: "0 12px 32px rgba(37,99,235,0.22)",
          }}
        >
          <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.1, opacity: 0.8 }}>
            Snapshot
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{stats.total}</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>Total</div>
            </div>
            <div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{stats.open}</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>Open</div>
            </div>
            <div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{stats.inProgress}</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>In progress</div>
            </div>
          </div>
        </div>
      </header>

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

      <section
        className="panel filter-bar"
        style={{ justifyContent: "space-between", gap: 12 }}
      >
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by title, owner, vendor, or category"
          label="Search issues"
          containerStyle={{ flex: "1 1 480px" }}
        />
        <div className="field" style={{ minWidth: 180, marginBottom: 0 }}>
            <label>Vendor filter</label>
            <select
              value={filters.vendorId}
              onChange={(e) => setFilters({ ...filters, vendorId: e.target.value })}
            >
              <option value="">All vendors</option>
              {vendors.map((v) => (
                <option key={v._id} value={v._id}>
                  {v.name || v._id}
                </option>
              ))}
            </select>
          </div>
          <div className="field" style={{ minWidth: 180, marginBottom: 0 }}>
            <label>Status filter</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="">Any</option>
              <option value="OPEN">Open</option>
              <option value="IN_PROGRESS">In progress</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              alignItems: "center",
              marginLeft: "auto",
            }}
          >
            <button
              className="btn btn-secondary"
              onClick={() => loadIssues()}
              disabled={loading}
            >
              {loading ? "Filtering..." : "Apply filters"}
            </button>
            <button className="btn btn-ghost" type="button" onClick={resetFilters}>
              Clear
            </button>
          </div>
      </section>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        <button
          className="btn btn-primary"
          onClick={() => setModalOpen(true)}
          style={{ paddingInline: 16 }}
        >
          Log issue
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => loadIssues()}
          style={{ paddingInline: 16 }}
        >
          Refresh list
        </button>
      </div>

      <section style={{ display: "grid", gap: 12 }}>
        {loading ? (
          <div className="panel">Loading issues...</div>
        ) : filteredIssues.length === 0 ? (
          <div className="panel">
            <div style={{ fontWeight: 700 }}>
              {issues.length === 0 ? "No issues logged" : "No issues match your filters or search"}
            </div>
            <div className="muted" style={{ marginTop: 4 }}>
              {issues.length === 0
                ? "Capture open issues to keep remediation on track."
                : "Try adjusting filters or clearing the search to see all issues."}
            </div>
          </div>
        ) : (
          <div className="card-grid">
            {filteredIssues.map((issue) => (
              <article key={issue._id} className="panel" style={{ display: "grid", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "grid", gap: 4 }}>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>Issue</div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>
                      {issue.title}
                    </div>
                    {issue.category ? (
                      <span className="pill neutral" style={{ width: "fit-content" }}>
                        {issue.category}
                      </span>
                    ) : null}
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
                    <span className={`pill ${severityTone[issue.severity || "MEDIUM"] || "neutral"}`}>
                      {issue.severity || "MEDIUM"}
                    </span>
                    <span className={`pill ${statusTone[issue.status || "OPEN"] || "neutral"}`}>
                      {issue.status || "OPEN"}
                    </span>
                  </div>
                </div>

                <div style={{ display: "grid", gap: 6 }}>
                  <div style={{ fontSize: 13 }}>
                    {issue.description || "No description provided."}
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
                      gap: 8,
                      fontSize: 12,
                    }}
                  >
                    <div>
                      <div className="muted">Vendor</div>
                      <div style={{ fontWeight: 700 }}>
                        {vendorName(issue.vendorId) || "—"}
                      </div>
                    </div>
                    <div>
                      <div className="muted">Engagement</div>
                      <div style={{ fontWeight: 700 }}>
                        {engagementName(issue.engagementId) || "—"}
                      </div>
                    </div>
                    <div>
                      <div className="muted">Assessment</div>
                      <div style={{ fontWeight: 700 }}>
                        {assessmentName(issue.assessmentId) || "—"}
                      </div>
                    </div>
                    <div>
                      <div className="muted">Owner</div>
                      <div style={{ fontWeight: 700 }}>
                        {issue.owner || "Unassigned"}
                      </div>
                    </div>
                    <div>
                      <div className="muted">Due date</div>
                      <div style={{ fontWeight: 700 }}>
                        {issue.dueDate ? issue.dueDate.slice(0, 10) : "—"}
                      </div>
                    </div>
                  </div>
                  <div className="muted" style={{ fontSize: 11 }}>
                    ID: {issue._id} • Updated{" "}
                    {issue.updatedAt?.slice(0, 10) || issue.createdAt?.slice(0, 10) || "—"}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", flexWrap: "wrap" }}>
                  {issue.status !== "IN_PROGRESS" && issue.status !== "CLOSED" ? (
                    <button
                      className="btn btn-secondary"
                      onClick={() => updateStatus(issue._id, "IN_PROGRESS")}
                    >
                      Move to in-progress
                    </button>
                  ) : null}
                  {issue.status !== "CLOSED" ? (
                    <button
                      className="btn btn-primary"
                      onClick={() => updateStatus(issue._id, "CLOSED")}
                    >
                      Close issue
                    </button>
                  ) : (
                    <span className="muted" style={{ fontSize: 12 }}>
                      Closed
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <AddIssueModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdded={loadIssues}
        vendors={vendors}
        engagements={engagements}
        assessments={assessments}
      />
    </div>
  );
}
