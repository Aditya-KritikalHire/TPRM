"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import AddAssessmentModal from "./AddAssessmentModal";
import SearchBar from "@/app/components/SearchBar";

const statusTone = {
  NOT_STARTED: "neutral",
  IN_PROGRESS: "info",
  SUBMITTED: "warn",
  UNDER_REVIEW: "warn",
  COMPLETED: "success",
};

const riskTone = {
  LOW: "success",
  MEDIUM: "warn",
  HIGH: "danger",
  CRITICAL: "danger",
};

export default function AssessmentsPage() {
  const [assessments, setAssessments] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [engagements, setEngagements] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [filters, setFilters] = useState({ vendorId: "", engagementId: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const findVendorName = (id) =>
    vendors.find((v) => v._id === id)?.name || id;

  const findEngagementName = (id) =>
    engagements.find((e) => e._id === id)?.name || id;

  const findScheduleName = (id) =>
    schedules.find((s) => s._id === id)?.questionnaireTemplateId || id;

  const counts = useMemo(() => {
    const total = assessments.length;
    const byStatus = assessments.reduce((acc, a) => {
      acc[a.status] = (acc[a.status] || 0) + 1;
      return acc;
    }, {});
    return { total, byStatus };
  }, [assessments]);

  const filteredAssessments = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return assessments;
    return assessments.filter((a) => {
      const vendorName = findVendorName(a.vendorId);
      const engagementName = findEngagementName(a.engagementId);
      const scheduleName = findScheduleName(a.scheduleId);
      return [
        vendorName,
        engagementName,
        scheduleName,
        a.status,
        a.riskRating,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [assessments, search, vendors, engagements, schedules]);

  const loadAssessments = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/assessments", {
        params: {
          vendorId: filters.vendorId || undefined,
          engagementId: filters.engagementId || undefined,
        },
      });
      setAssessments(res.data);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to load assessments"
      );
    } finally {
      setLoading(false);
    }
  };

  const loadReferenceData = async () => {
    try {
      const [vRes, eRes, sRes, tRes] = await Promise.all([
        api.get("/vendors"),
        api.get("/engagements"),
        api.get("/schedules"),
        api.get("/questionnaires"),
      ]);
      setVendors(vRes.data || []);
      setEngagements(eRes.data || []);
      setSchedules(sRes.data || []);
      setTemplates(tRes.data || []);
    } catch {
      // silent; dropdowns stay as-is on failure
    }
  };

  useEffect(() => {
    loadAssessments();
    loadReferenceData();

    const onVisible = () => {
      if (document.visibilityState === "visible") {
        loadReferenceData();
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    loadAssessments();
  };

  const handleDelete = async (id) => {
    if (!id) return;
    const ok = confirm("Delete this assessment?");
    if (!ok) return;
    setDeletingId(id);
    setError("");
    try {
      await api.delete(`/assessments/${id}`);
      await loadAssessments();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to delete assessment"
      );
    } finally {
      setDeletingId("");
    }
  };

  return (
    <div className="page-shell" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <header
        style={{
          background: "linear-gradient(135deg, #0f172a, #2563eb)",
          borderRadius: 16,
          padding: "22px 24px",
          color: "#f8fafc",
          boxShadow: "0 16px 40px rgba(37, 99, 235, 0.24)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div>
            <div style={{ opacity: 0.85, fontSize: 13, letterSpacing: 1.2 }}>ASSESSMENTS</div>
            <h2 style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>
              Vendor risk reviews, at a glance
            </h2>
            <p style={{ marginTop: 6, maxWidth: 560, color: "#d1d5db" }}>
              Track where each assessment sits in the pipeline, capture vendor answers,
              and finalize reviews without leaving this surface.
            </p>
          </div>
          <div style={{ display: "grid", gap: 8, minWidth: 220 }}>
            <div className="panel" style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.2)", color: "#f8fafc" }}>
              <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.2, opacity: 0.7 }}>
                Snapshot
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 26, fontWeight: 700 }}>{counts.total}</div>
                  <div style={{ fontSize: 12, opacity: 0.75 }}>Total</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 26, fontWeight: 700 }}>
                    {counts.byStatus.IN_PROGRESS || 0}
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.75 }}>In progress</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 26, fontWeight: 700 }}>
                    {counts.byStatus.UNDER_REVIEW || 0}
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.75 }}>Under review</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {error && (
        <div className="panel" style={{ borderColor: "#fca5a5", background: "#fef2f2", color: "#991b1b" }}>
          {error}
        </div>
      )}

      <div style={{ display: "grid", gap: 16, alignItems: "start" }}>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            className="btn btn-primary"
            onClick={() => setIsModalOpen(true)}
            style={{ paddingInline: 16 }}
          >
            Create assessment
          </button>
        </div>

        <section style={{ display: "grid", gap: 12 }}>
          <div className="panel filter-bar">
            <form
              onSubmit={handleFilter}
              style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "flex-end", flex: 1 }}
            >
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search by vendor, engagement, or schedule"
                label="Search assessments"
              />
              <div className="field" style={{ minWidth: 180 }}>
                <label>Vendor filter</label>
                <select
                  value={filters.vendorId}
                  onChange={(e) =>
                    setFilters({ ...filters, vendorId: e.target.value })
                  }
                >
                  <option value="">All vendors</option>
                  {vendors.map((v) => (
                    <option key={v._id} value={v._id}>
                      {v.name || v._id}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field" style={{ minWidth: 180 }}>
                <label>Engagement filter</label>
                <select
                  value={filters.engagementId}
                  onChange={(e) =>
                    setFilters({ ...filters, engagementId: e.target.value })
                  }
                >
                  <option value="">All engagements</option>
                  {engagements.map((e) => (
                    <option key={e._id} value={e._id}>
                      {e.name || e._id}
                    </option>
                  ))}
                </select>
              </div>
              <button className="btn btn-secondary" type="submit" disabled={loading}>
                {loading ? "Filtering..." : "Apply filters"}
              </button>
            </form>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => {
                setFilters({ vendorId: "", engagementId: "" });
                setSearch("");
                loadAssessments();
              }}
            >
              Clear
            </button>
          </div>

          <div className="card-grid" style={{ alignItems: "stretch" }}>
            {loading ? (
              <div className="panel" style={{ gridColumn: "1 / -1" }}>
                Loading assessments...
              </div>
            ) : filteredAssessments.length === 0 ? (
              <div className="panel" style={{ gridColumn: "1 / -1" }}>
                <div style={{ fontWeight: 700 }}>
                  {assessments.length === 0
                    ? "No assessments yet"
                    : "No assessments match your filters or search"}
                </div>
                <div className="muted" style={{ marginTop: 4 }}>
                  {assessments.length === 0
                    ? "Create one with vendor, engagement, and schedule ids to get started."
                    : "Try adjusting filters or clearing the search to see all assessments."}
                </div>
              </div>
            ) : (
              filteredAssessments.map((a) => (
                <article key={a._id} className="panel" style={{ display: "grid", gap: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <div>
                      <div style={{ fontSize: 13, color: "#6b7280" }}>Assessment</div>
                      <div style={{ fontSize: 16, fontWeight: 700 }}>
                        {findScheduleName(a.scheduleId)}
                      </div>
                    </div>
                    <span
                      className={`pill ${statusTone[a.status] || "neutral"}`}
                      style={{ whiteSpace: "nowrap", minWidth: "fit-content" }}
                    >
                      {a.status}
                    </span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 8, fontSize: 13 }}>
                    <div>
                      <div className="muted">Vendor</div>
                      <div style={{ fontWeight: 600, wordBreak: "break-word", overflowWrap: "anywhere", fontFamily: "monospace", fontSize: 12 }}>
                        {findVendorName(a.vendorId)}
                      </div>
                    </div>
                    <div>
                      <div className="muted">Engagement</div>
                      <div style={{ fontWeight: 600, wordBreak: "break-word", overflowWrap: "anywhere", fontFamily: "monospace", fontSize: 12 }}>
                        {findEngagementName(a.engagementId)}
                      </div>
                    </div>
                    <div>
                      <div className="muted">Schedule</div>
                      <div style={{ fontWeight: 600, wordBreak: "break-word", overflowWrap: "anywhere", fontFamily: "monospace", fontSize: 12 }}>
                        {findScheduleName(a.scheduleId)}
                      </div>
                    </div>
                    <div>
                      <div className="muted">Risk rating</div>
                      <span className={`pill ${riskTone[a.riskRating] || "neutral"}`}>
                        {a.riskRating || "LOW"}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <Link href={`/assessments/${a._id}`} className="btn btn-secondary">
                      Vendor answer view
                    </Link>
                    <Link href={`/review/${a._id}`} className="btn btn-primary">
                      Internal review
                    </Link>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      style={{
                        borderColor: "#fecaca",
                        color: "#991b1b",
                        background: "#fef2f2",
                      }}
                      disabled={deletingId === a._id}
                      onClick={() => handleDelete(a._id)}
                    >
                      {deletingId === a._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        <AddAssessmentModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        onAdded={loadAssessments}
        vendors={vendors}
        engagements={engagements}
        schedules={schedules}
        templates={templates}
      />
      </div>
    </div>
  );
}
