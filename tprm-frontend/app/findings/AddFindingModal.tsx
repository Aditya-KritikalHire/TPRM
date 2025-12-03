"use client";

import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";

type Assessment = {
  _id: string;
  vendorId?: any;
  engagementId?: any;
  name?: string;
};
type Vendor = { _id: string; name?: string };
type Engagement = { _id: string; name?: string };

const initialForm = {
  assessmentId: "",
  title: "",
  description: "",
  severity: "LOW",
};

type AddFindingModalProps = {
  open: boolean;
  onClose: () => void;
  onAdded: () => void | Promise<void>;
  assessments: Assessment[];
  vendors: Vendor[];
  engagements: Engagement[];
};

export default function AddFindingModal({
  open,
  onClose,
  onAdded,
  assessments,
  vendors,
  engagements,
}: AddFindingModalProps) {
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setForm(initialForm);
      setError("");
    }
  }, [open]);

  const findVendorName = (id: any) => {
    if (!id) return "";
    if (typeof id === "object") return id.name || id._id || "";
    return vendors.find((v) => v._id === id)?.name || id;
  };

  const findEngagementName = (id: any) => {
    if (!id) return "";
    if (typeof id === "object") return id.name || id._id || "";
    return engagements.find((e) => e._id === id)?.name || id;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api.post("/findings", form);
      await onAdded();
      setForm(initialForm);
      onClose();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to create finding"
      );
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card panel"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: 520, width: "100%", padding: 18 }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 10,
          }}
        >
          <div style={{ display: "grid", gap: 4 }}>
            <div style={{ fontSize: 20, fontWeight: 700 }}>Create finding</div>
            <div className="muted" style={{ fontSize: 13, maxWidth: 360 }}>
              Add a finding tied to an assessment.
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="pill info">NEW</span>
            <button
              onClick={onClose}
              className="btn btn-ghost"
              style={{ padding: "6px 8px" }}
              aria-label="Close"
            >
              X
            </button>
          </div>
        </div>

        {error && (
          <div
            className="panel"
            style={{
              marginTop: 10,
              borderColor: "#fca5a5",
              background: "#fef2f2",
              color: "#991b1b",
            }}
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{ display: "grid", gap: 10, marginTop: 14 }}
        >
          <div className="field">
            <label>Assessment</label>
            <select
              required
              value={form.assessmentId}
              onChange={(e) =>
                setForm({ ...form, assessmentId: e.target.value })
              }
            >
              <option value="">Select assessment</option>
              {assessments.map((a) => (
                <option key={a._id} value={a._id}>
                  {a.name || a._id} | Vendor: {findVendorName(a.vendorId) || "—"} | Eng:{" "}
                  {findEngagementName(a.engagementId) || "—"}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Title</label>
            <input
              required
              placeholder="Finding title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Description</label>
            <textarea
              placeholder="Describe the issue or gap"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              style={{ minHeight: 80 }}
            />
          </div>
          <div className="field">
            <label>Severity</label>
            <select
              value={form.severity}
              onChange={(e) =>
                setForm({ ...form, severity: e.target.value })
              }
            >
              <option>LOW</option>
              <option>MEDIUM</option>
              <option>HIGH</option>
              <option>CRITICAL</option>
            </select>
          </div>
          <button className="btn btn-primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Create finding"}
          </button>
        </form>
      </div>
    </div>
  );
}
