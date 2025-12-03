"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/app/providers/AuthProvider";
import Link from "next/link";
import SearchBar from "@/app/components/SearchBar";

export default function VendorAssessmentsPage() {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [vendors, setVendors] = useState([]);
  const [engagements, setEngagements] = useState([]);
  const { user } = useAuth();
  const [search, setSearch] = useState("");

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [aRes, vRes, eRes] = await Promise.all([
        api.get("/assessments"),
        api.get("/vendors"),
        api.get("/engagements"),
      ]);
      setAssessments(aRes.data || []);
      setVendors(vRes.data || []);
      setEngagements(eRes.data || []);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to load assessments",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const vendorForUser = useMemo(() => {
    if (!user?.email) return null;
    const email = user.email.toLowerCase();
    return vendors.find((v) => v.loginEmail?.toLowerCase() === email) || null;
  }, [vendors, user]);

  const vendorAssessments = useMemo(() => {
    if (!vendorForUser?._id) return [];
    return assessments.filter((a) => {
      const id = a.vendorId?._id || a.vendorId;
      return id === vendorForUser._id;
    });
  }, [assessments, vendorForUser]);

  const filteredVendorAssessments = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return vendorAssessments;
    return vendorAssessments.filter((a) => {
      const vendorName = findVendorName(a.vendorId);
      const engagementName = findEngagementName(a.engagementId);
      return (
        [a.name, vendorName, engagementName, a.status]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    });
  }, [vendorAssessments, search, vendors, engagements]);

  const findVendorName = (id) =>
    vendors.find((v) => v._id === id)?.name ||
    vendors.find((v) => v._id === id?._id)?.name ||
    "";

  const findEngagementName = (id) =>
    engagements.find((e) => e._id === id)?.name ||
    engagements.find((e) => e._id === id?._id)?.name ||
    "";

  return (
    <div className="page-shell" style={{ display: "grid", gap: 16 }}>
      <header
        className="rounded-2xl p-5 text-white shadow-lg"
        style={{ background: "linear-gradient(135deg, #0f172a, #2563eb)" }}
      >
        <div className="text-xs uppercase tracking-wide opacity-80">
          Vendor portal
        </div>
        <h1 className="text-2xl font-semibold mt-1">Vendor Assessments</h1>
        <p className="text-sm opacity-85 max-w-2xl">
          View assessments assigned to your vendor account.
        </p>
      </header>

      {error && (
        <div
          className="panel"
          style={{ borderColor: "#fca5a5", background: "#fef2f2", color: "#991b1b" }}
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="panel">Loading assessments...</div>
      ) : !vendorForUser ? (
        <div className="panel">
          <div style={{ fontWeight: 700 }}>No vendor match found</div>
          <div className="muted">
            This account email is not linked to a vendor login email yet.
          </div>
        </div>
      ) : vendorAssessments.length === 0 ? (
        <div className="panel">
          <div style={{ fontWeight: 700 }}>No assessments found</div>
          <div className="muted">Your vendor does not have assessments yet.</div>
        </div>
      ) : (
        <>
          <div className="panel filter-bar" style={{ justifyContent: "flex-end" }}>
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search assessments by name or engagement"
              label="Search assessments"
            />
          </div>
        <div className="card-grid">
          {filteredVendorAssessments.map((a) => (
            <article
              key={a._id}
              className="panel"
              style={{ display: "grid", gap: 8, boxShadow: "0 10px 30px rgba(17, 24, 39, 0.08)" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <div>
                  <div className="muted" style={{ fontSize: 12 }}>
                    Assessment
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>
                    {a.name || "Assigned assessment"}
                  </div>
                </div>
                <span className="pill neutral">{a.status || "UNKNOWN"}</span>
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
                    {findVendorName(a.vendorId) || "—"}
                  </div>
                </div>
                <div>
                  <div className="muted">Engagement</div>
                  <div style={{ fontWeight: 700 }}>
                    {findEngagementName(a.engagementId) || "—"}
                  </div>
                </div>
                <div>
                  <div className="muted">Overall score</div>
                  <div style={{ fontWeight: 700 }}>{a.overallScore ?? "-"}</div>
                </div>
              </div>
              {a.status !== "SUBMITTED" && a.status !== "COMPLETED" ? (
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <Link
                    href={`/assessments/${a._id}`}
                    className="btn btn-primary"
                    style={{ paddingInline: 14 }}
                  >
                    Conduct assessment
                  </Link>
                </div>
              ) : null}
            </article>
          ))}
        </div>
        {filteredVendorAssessments.length === 0 ? (
          <div className="panel" style={{ marginTop: 12 }}>
            <div style={{ fontWeight: 700 }}>No assessments match your search</div>
            <div className="muted" style={{ fontSize: 13 }}>
              Clear the search to see all assessments for your vendor.
            </div>
          </div>
        ) : null}
        </>
      )}
    </div>
  );
}
