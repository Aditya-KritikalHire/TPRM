"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useParams, useRouter } from "next/navigation";

const statusTone = {
  NOT_STARTED: "neutral",
  IN_PROGRESS: "info",
  SUBMITTED: "success",
  UNDER_REVIEW: "warn",
  COMPLETED: "success",
};

export default function AssessmentReviewPage() {
  const params = useParams();
  const router = useRouter();
  const assessmentId = params.id;

  const [assessment, setAssessment] = useState(null);
  const [overallScore, setOverallScore] = useState(0);
  const [riskRating, setRiskRating] = useState("LOW");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [vendorName, setVendorName] = useState("");
  const [engagementName, setEngagementName] = useState("");
  const [evidenceUploading, setEvidenceUploading] = useState("");

  const fetchAssessment = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/assessments/${assessmentId}`);
      setAssessment(res.data);
      setOverallScore(res.data.overallScore || 0);
      setRiskRating(res.data.riskRating || "LOW");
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
        // ignore
      }

      try {
        if (engagementId && !engagementName) {
          const eRes = await api.get(`/engagements/${engagementId}`);
          setEngagementName(eRes.data?.name || "");
        }
      } catch {
        // ignore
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

  const handleSubmit = async () => {
    if (!assessment) return;
    setSaving(true);
    setError("");
    try {
      await api.post(`/assessments/${assessmentId}/review`, {
        responses: assessment.responses.map((r) => ({
          responseId: r._id,
          score: Number(r.score || 0),
          internalComment: r.internalComment || "",
        })),
        overallScore: Number(overallScore || 0),
        finalRiskRating: riskRating,
      });
      router.push("/assessments");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to finalize review"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading || !assessment) {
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
            Internal review
          </div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>
            {assessment.name || "Assessment"}
          </div>
          <div style={{ color: "#d1d5db", fontSize: 13, marginTop: 4 }}>
            Score evidence, add comments, and set the final risk posture.
          </div>
        </div>
        <span className={`pill ${statusTone[assessment.status] || "neutral"}`}>
          {assessment.status}
        </span>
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
            <div className="muted">Current rating</div>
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
            <div style={{ fontWeight: 700 }}>Responses</div>
            <div className="muted" style={{ fontSize: 13 }}>
              Score each response and add internal context.
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Link href="/assessments" className="btn btn-ghost">
              Back to list
            </Link>
          </div>
        </div>

        <div style={{ display: "grid", gap: 12 }}>
          {assessment.responses.map((r, idx) => (
            <article
              key={r._id}
              className="panel"
              style={{ borderColor: "#e5e7eb", display: "grid", gap: 8 }}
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
                    Question {idx + 1}
                  </div>
                  <div style={{ fontWeight: 700 }}>{r.questionText}</div>
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  {typeof r.questionWeight === "number" ? (
                    <span className="pill info">Weight {r.questionWeight}</span>
                  ) : null}
                  <span className="pill neutral">Vendor response</span>
                </div>
              </div>
              <div className="muted" style={{ fontSize: 13 }}>
                {r.answerText || "No answer provided."}
              </div>
              {r.evidenceUrl && (
                <div style={{ fontSize: 13 }}>
                  Evidence:{" "}
                  <a href={r.evidenceUrl} target="_blank" rel="noreferrer">
                    {r.evidenceUrl}
                  </a>
                </div>
              )}
              <div className="field">
                <label>Upload evidence (optional)</label>
                <input
                  type="file"
                  onChange={(e) =>
                    uploadEvidence(r._id, idx, e.target.files?.[0])
                  }
                  disabled={evidenceUploading === r._id}
                />
                {evidenceUploading === r._id ? (
                  <div className="muted text-sm">Uploading...</div>
                ) : null}
              </div>
              <div className="field">
                <label>Score</label>
                <input
                  type="number"
                  value={r.score || 0}
                  onChange={(e) =>
                    updateResponseField(idx, "score", e.target.value)
                  }
                  min="0"
                />
              </div>
              <div className="field">
                <label>Internal comment</label>
                <textarea
                  value={r.internalComment || ""}
                  onChange={(e) =>
                    updateResponseField(idx, "internalComment", e.target.value)
                  }
                  style={{ minHeight: 70 }}
                />
              </div>
            </article>
          ))}
        </div>

        <div className="panel" style={{ display: "grid", gap: 12 }}>
          <div style={{ fontWeight: 700 }}>Overall decision</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
              gap: 12,
            }}
          >
            <div className="field">
              <label>Overall score</label>
              <input
                type="number"
                min="0"
                max="100"
                value={overallScore}
                onChange={(e) => setOverallScore(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Final risk rating</label>
              <select
                value={riskRating}
                onChange={(e) => setRiskRating(e.target.value)}
              >
                <option>LOW</option>
                <option>MEDIUM</option>
                <option>HIGH</option>
                <option>CRITICAL</option>
              </select>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, flexWrap: "wrap" }}>
            {assessment.status !== "UNDER_REVIEW" ? (
              <button
                className="btn btn-secondary"
                type="button"
                onClick={markUnderReview}
                disabled={saving}
              >
                {saving ? "Updating..." : "Mark under review"}
              </button>
            ) : null}
            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={saving}
            >
              {saving ? "Saving..." : "Finalize review"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
