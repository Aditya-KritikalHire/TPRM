"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";

type Vendor = { _id: string; name?: string };
type Engagement = { _id: string; name?: string; vendorId?: any };
type Assessment = { _id: string; name?: string; engagementId?: any; vendorId?: any };

const initialForm = {
  title: "",
  description: "",
  severity: "MEDIUM",
  vendorId: "",
  engagementId: "",
  assessmentId: "",
  owner: "",
  category: "",
  dueDate: "",
};

type AddIssueModalProps = {
  open: boolean;
  onClose: () => void;
  onAdded: () => void | Promise<void>;
  vendors: Vendor[];
  engagements: Engagement[];
  assessments: Assessment[];
};

export default function AddIssueModal({
  open,
  onClose,
  onAdded,
  vendors,
  engagements,
  assessments,
}: AddIssueModalProps) {
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const engagementOptions = useMemo(() => {
    if (!form.vendorId) return engagements;
    return engagements.filter((e) => {
      const id = typeof e.vendorId === "object" ? e.vendorId?._id : e.vendorId;
      return id === form.vendorId;
    });
  }, [engagements, form.vendorId]);

  const assessmentOptions = useMemo(() => {
    return assessments.filter((a) => {
      const vendorMatch = form.vendorId
        ? (typeof a.vendorId === "object" ? a.vendorId?._id : a.vendorId) === form.vendorId
        : true;
      const engagementMatch = form.engagementId
        ? (typeof a.engagementId === "object" ? a.engagementId?._id : a.engagementId) === form.engagementId
        : true;
      return vendorMatch && engagementMatch;
    });
  }, [assessments, form.vendorId, form.engagementId]);

  useEffect(() => {
    if (open) {
      setForm(initialForm);
      setError("");
    }
  }, [open]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api.post("/issues", {
        ...form,
        dueDate: form.dueDate || undefined,
        vendorId: form.vendorId || undefined,
        engagementId: form.engagementId || undefined,
        assessmentId: form.assessmentId || undefined,
      });
      await onAdded();
      onClose();
    } catch (err: any) {
      setError(
        err?.response?.data?.message || err?.message || "Unable to create issue"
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
        style={{ maxWidth: 620, width: "100%", padding: 18 }}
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
            <div style={{ fontSize: 20, fontWeight: 700 }}>Log a new issue</div>
            <div className="muted" style={{ fontSize: 13, maxWidth: 420 }}>
              Add a central record for an issue, tie it to vendors or assessments, and assign an owner.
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
            <label>Title</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Issue title"
            />
          </div>
          <div className="field">
            <label>Description</label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="What's the impact, and what happened?"
              style={{ minHeight: 90 }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: 12,
            }}
          >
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
            <div className="field">
              <label>Category (optional)</label>
              <input
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="e.g. Access, Compliance, Privacy"
              />
            </div>
            <div className="field">
              <label>Owner</label>
              <input
                value={form.owner}
                onChange={(e) => setForm({ ...form, owner: e.target.value })}
                placeholder="Person or team"
              />
            </div>
            <div className="field">
              <label>Due date</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: 12,
            }}
          >
            <div className="field">
              <label>Vendor (optional)</label>
              <select
                value={form.vendorId}
                onChange={(e) =>
                  setForm({
                    ...form,
                    vendorId: e.target.value,
                    engagementId: "",
                    assessmentId: "",
                  })
                }
              >
                <option value="">None</option>
                {vendors.map((v) => (
                  <option key={v._id} value={v._id}>
                    {v.name || v._id}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Engagement (optional)</label>
              <select
                value={form.engagementId}
                onChange={(e) =>
                  setForm({
                    ...form,
                    engagementId: e.target.value,
                    assessmentId: "",
                  })
                }
              >
                <option value="">None</option>
                {engagementOptions.map((e) => (
                  <option key={e._id} value={e._id}>
                    {e.name || e._id}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Assessment (optional)</label>
              <select
                value={form.assessmentId}
                onChange={(e) =>
                  setForm({ ...form, assessmentId: e.target.value })
                }
              >
                <option value="">None</option>
                {assessmentOptions.map((a) => (
                  <option key={a._id} value={a._id}>
                    {a.name || a._id}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClose}
            >
              Cancel
            </button>
            <button className="btn btn-primary" type="submit" disabled={saving}>
              {saving ? "Saving..." : "Create issue"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
