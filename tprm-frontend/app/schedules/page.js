"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import AddScheduleModal from "./AddScheduleModal";
import SearchBar from "@/app/components/SearchBar";

const typeTone = {
  VENDOR: "info",
  INTERNAL: "neutral",
};

const freqTone = {
  ANNUAL: "neutral",
  QUARTERLY: "info",
  MONTHLY: "warn",
  AD_HOC: "danger",
};

export default function SchedulesPage() {
  const [vendors, setVendors] = useState([]);
  const [engagements, setEngagements] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [v, e, s, t] = await Promise.all([
        api.get("/vendors"),
        api.get("/engagements"),
        api.get("/schedules"),
        api.get("/questionnaires"),
      ]);
      setVendors(v.data);
      setEngagements(e.data);
      setSchedules(s.data);
      setTemplates(t.data || []);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to load schedules"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const findVendorName = (id) =>
    vendors.find((v) => v._id === id)?.name ||
    vendors.find((v) => v._id === id?._id)?.name ||
    "";

  const findEngagementName = (id) =>
    engagements.find((e) => e._id === id)?.name ||
    engagements.find((e) => e._id === id?._id)?.name ||
    "";

  const findTemplateName = (id) =>
    templates.find((t) => t.questionnaireId === id)?.questionnaireName ||
    templates.find((t) => t._id === id)?.questionnaireName ||
    id;

  const filteredSchedules = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return schedules;
    return schedules.filter((s) => {
      const vendorName = findVendorName(s.vendorId);
      const engagementName = findEngagementName(s.engagementId);
      const templateName = findTemplateName(s.questionnaireTemplateId);
      return [
        vendorName,
        engagementName,
        templateName,
        s.scheduleType,
        s.frequency,
        s.ownerUserId,
        s.active === false ? "inactive" : "active",
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [schedules, search, vendors, engagements, templates]);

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
            SCHEDULES
          </div>
          <h2 style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>
            Automate recurring assessments
          </h2>
          <p style={{ marginTop: 6, maxWidth: 520, color: "#d1d5db" }}>
            Pair vendors and engagements with cadence rules to generate
            assessments automatically.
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
              <div style={{ fontSize: 26, fontWeight: 700 }}>
                {schedules.length}
              </div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>Total</div>
            </div>
            <div>
              <div style={{ fontSize: 26, fontWeight: 700 }}>
                {schedules.filter((s) => s.active !== false).length}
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
          placeholder="Search schedules by vendor, engagement, or template"
        />
        <button
          className="btn btn-primary"
          onClick={() => setIsModalOpen(true)}
          style={{ paddingInline: 16 }}
        >
          Create schedule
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
          <div className="panel">Loading schedules...</div>
        ) : filteredSchedules.length === 0 ? (
          <div className="panel">
            <div style={{ fontWeight: 700 }}>
              {schedules.length === 0 ? "No schedules yet" : "No schedules match your search"}
            </div>
            <div className="muted" style={{ marginTop: 4 }}>
              {schedules.length === 0
                ? "Create a schedule to start generating recurring assessments."
                : "Adjust your search or clear search to see all schedules."}
            </div>
          </div>
        ) : (
          <div className="card-grid">
            {filteredSchedules.map((s) => (
              <article
                key={s._id}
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
                      Template
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>
                      {findTemplateName(s.questionnaireTemplateId)}
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 6,
                      flexWrap: "wrap",
                      justifyContent: "flex-end",
                    }}
                  >
                    <span
                      className={`pill ${freqTone[s.frequency] || "neutral"}`}
                    >
                      {s.frequency}
                    </span>
                    <span
                      className={`pill ${typeTone[s.scheduleType] || "neutral"}`}
                    >
                      {s.scheduleType}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
                    gap: 8,
                    fontSize: 13,
                  }}
                >
                  <div>
          <div className="muted">Vendor</div>
                    <div style={{ fontWeight: 700 }}>
                      {findVendorName(s.vendorId) || "—"}
                    </div>
                  </div>
                  <div>
                    <div className="muted">Engagement</div>
                    <div style={{ fontWeight: 700 }}>
                      {findEngagementName(s.engagementId) || "—"}
                    </div>
                  </div>
                  <div>
                    <div className="muted">Owner</div>
                    <div style={{ fontWeight: 700 }}>{s.ownerUserId || "-"}</div>
                  </div>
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
                    <div className="muted">Start</div>
                    <div style={{ fontWeight: 700 }}>
                      {s.startDate?.slice(0, 10) || "-"}
                    </div>
                  </div>
                  <div>
                    <div className="muted">Next run</div>
                    <div style={{ fontWeight: 700 }}>
                      {s.nextRunDate?.slice(0, 10) || "-"}
                    </div>
                  </div>
                  <div>
                    <div className="muted">Active</div>
                    <div style={{ fontWeight: 700 }}>
                      {s.active === false ? "No" : "Yes"}
                    </div>
                  </div>
                </div>
                {/* ID intentionally hidden for cleaner view */}
              </article>
            ))}
          </div>
        )}
      </section>

      <AddScheduleModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdded={loadData}
        vendors={vendors}
        engagements={engagements}
        templates={templates}
      />
    </div>
  );
}
