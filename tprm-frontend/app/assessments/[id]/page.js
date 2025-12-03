"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/app/providers/AuthProvider";

const statusTone = {
  NOT_STARTED: "neutral",
  IN_PROGRESS: "info",
  SUBMITTED: "warn",
  UNDER_REVIEW: "warn",
  COMPLETED: "success",
};

export default function AssessmentAnswerPage() {
  const params = useParams();
  const router = useRouter();
  const assessmentId = params.id;

  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [vendorName, setVendorName] = useState("");
  const [engagementName, setEngagementName] = useState("");
  const [evidenceUploading, setEvidenceUploading] = useState("");
  const { user, isLoading: authLoading } = useAuth();
  const isVendor = user?.role === "VENDOR";
  const showMarkUnderReview =
    !isVendor && assessment?.status !== "UNDER_REVIEW";

  const fetchAssessment = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/assessments/${assessmentId}`);
      setAssessment(res.data);
      // preload any names already present
      setVendorName(res.data?.vendorId?.name || res.data?.vendorName || "");
      setEngagementName(
        res.data?.engagementId?.name || res.data?.engagementName || ""
      );
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to load assessment"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (assessmentId) fetchAssessment();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assessmentId]);

  // If names are missing but IDs exist, fetch the display names.
  useEffect(() => {
    const loadNames = async () => {
      if (!assessment) return;
      const vendorId = assessment.vendorId?._id || assessment.vendorId;
      const engagementId =
        assessment.engagementId?._id || assessment.engagementId;

      try {
        if (vendorId && !vendorName) {
          const vRes = await api.get(`/vendors/${vendorId}`);
          setVendorName(vRes.data?.name || "");
        }
      } catch {
        // ignore name load errors
      }

      try {
        if (engagementId && !engagementName) {
          const eRes = await api.get(`/engagements/${engagementId}`);
          setEngagementName(eRes.data?.name || "");
        }
      } catch {
        // ignore name load errors
      }
    };

    loadNames();
  }, [assessment, vendorName, engagementName]);

  const updateResponseField = (idx, field, value) => {
    setAssessment((prev) => {
      if (!prev) return prev;
      const responses = [...prev.responses];
      responses[idx] = { ...responses[idx], [field]: value };
      return { ...prev, responses };
    });
  };

  const uploadEvidence = async (responseId, idx, file) => {
    if (!file || !assessmentId) return;
    setEvidenceUploading(responseId);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await api.post(
        `/assessments/${assessmentId}/responses/${responseId}/evidence`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      const evidenceUrl = res.data?.evidenceUrl;
      if (evidenceUrl) {
        updateResponseField(idx, "evidenceUrl", evidenceUrl);
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to upload evidence"
      );
    } finally {
      setEvidenceUploading("");
    }
  };

  const markUnderReview = async () => {
    if (!assessmentId) return;
    setSaving(true);
    setError("");
    try {
      await api.patch(`/assessments/${assessmentId}`, { status: "UNDER_REVIEW" });
      await fetchAssessment();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to update status"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async () => {
    if (!assessment) return;
    setSaving(true);
    setError("");
    try {
      await api.post(`/assessments/${assessmentId}/answers`, {
        responses: assessment.responses.map((r) => ({
          responseId: r._id,
          answerText: r.answerText || "",
          evidenceUrl: r.evidenceUrl || "",
        })),
      });
      router.push("/vendor/assessments");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to submit answers"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading || !assessment || authLoading) {
    return (
      <div className="page-shell">
        <div className="panel">Loading assessment...</div>
      </div>
    );
  }

  return (
    <div className="page-shell" style={{ display: "grid", gap: 16 }}>
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a, #2563eb)",
          color: "#f8fafc",
          borderRadius: 16,
          padding: "18px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div>
          <div style={{ fontSize: 13, letterSpacing: 1.2, opacity: 0.8 }}>
            Vendor answering
          </div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>
            {assessment.name || "Assessment"}
          </div>
          <div style={{ color: "#d1d5db", fontSize: 13, marginTop: 4 }}>
            Provide responses and evidence links. Submit when finished.
          </div>
        </div>
        <span className={`pill ${statusTone[assessment.status] || "neutral"}`}>
          {assessment.status}
        </span>
      </div>

      {error && (
        <div
          className="panel"
          style={{ borderColor: "#fca5a5", background: "#fef2f2", color: "#991b1b" }}
        >
          {error}
        </div>
      )}

      <div className="panel" style={{ display: "grid", gap: 12 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
            gap: 8,
          }}
        >
          <div>
            <div className="muted">Vendor</div>
            <div style={{ fontWeight: 700 }}>
              {vendorName ||
                assessment.vendorId?.name ||
                assessment.vendorName ||
                "—"}
            </div>
          </div>
          <div>
            <div className="muted">Engagement</div>
            <div style={{ fontWeight: 700 }}>
              {engagementName ||
                assessment.engagementId?.name ||
                assessment.engagementName ||
                "—"}
            </div>
          </div>
          <div>
            <div className="muted">Schedule</div>
            <div style={{ fontWeight: 700 }}>
              {assessment.scheduleId || assessment.scheduleId?._id || "—"}
            </div>
          </div>
          <div>
            <div className="muted">Risk rating</div>
            <div style={{ fontWeight: 700 }}>{assessment.riskRating}</div>
          </div>
        </div>
      </div>

      <div className="panel" style={{ display: "grid", gap: 14 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div>
            <div style={{ fontWeight: 700 }}>Questions</div>
            <div className="muted" style={{ fontSize: 13 }}>
              Answer every item and include evidence links when relevant.
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <Link href="/vendor/assessments" className="btn btn-ghost">
              Back
            </Link>
            {showMarkUnderReview ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={markUnderReview}
                disabled={saving}
              >
                {saving ? "Updating..." : "Mark under review"}
              </button>
            ) : null}
          </div>
        </div>

        <div style={{ display: "grid", gap: 12 }}>
          {assessment.responses.map((r, idx) => (
            <article
              key={r._id}
              className="panel"
              style={{ borderColor: "#e5e7eb", display: "grid", gap: 8 }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 12, color: "#6b7280" }}>
                    Question {idx + 1}
                  </div>
                  <div style={{ fontWeight: 700 }}>{r.questionText}</div>
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  {typeof r.questionWeight === "number" ? (
                    <span className="pill info">Weight {r.questionWeight}</span>
                  ) : null}
                  <span className="pill neutral">Required</span>
                </div>
              </div>
              <div className="field">
                <label>Your answer</label>
                <textarea
                  value={r.answerText || ""}
                  onChange={(e) => updateResponseField(idx, "answerText", e.target.value)}
                  placeholder="Provide a concise answer"
                  style={{ minHeight: 80 }}
                  readOnly={!isVendor}
                />
              </div>
              <div className="field">
                <label>Evidence URL (optional)</label>
                <div style={{ display: "grid", gap: 6 }}>
                  <input
                    value={r.evidenceUrl || ""}
                    onChange={(e) => updateResponseField(idx, "evidenceUrl", e.target.value)}
                    placeholder="https://..."
                    readOnly={!isVendor}
                  />
                  {r.evidenceUrl ? (
                    <a
                      href={r.evidenceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-700 text-sm"
                    >
                      View evidence
                    </a>
                  ) : null}
                  <div>
                    <label className="text-sm">Upload evidence file</label>
                    <input
                      type="file"
                      onChange={(e) => uploadEvidence(r._id, idx, e.target.files?.[0])}
                      disabled={evidenceUploading === r._id || !isVendor}
                    />
                    {evidenceUploading === r._id ? (
                      <div className="muted text-sm">Uploading...</div>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          {isVendor ? (
            <button className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
              {saving ? "Submitting..." : "Submit answers"}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
