"use client";

import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";

type Finding = { _id: string; title?: string; severity?: string };

const initialForm = {
  findingId: "",
  title: "",
  description: "",
  ownerUserId: "",
  dueDate: "",
};

type AddActionItemModalProps = {
  open: boolean;
  onClose: () => void;
  onAdded: () => void | Promise<void>;
  findings: Finding[];
};

export default function AddActionItemModal({
  open,
  onClose,
  onAdded,
  findings,
}: AddActionItemModalProps) {
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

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
      await api.post("/action-items", form);
      await onAdded();
      setForm(initialForm);
      onClose();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to create action item"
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
            <div style={{ fontSize: 20, fontWeight: 700 }}>
              Create action item
            </div>
            <div className="muted" style={{ fontSize: 13, maxWidth: 360 }}>
              Assign remediation to an owner with a due date.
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
            <label>Finding</label>
            <select
              required
              value={form.findingId}
              onChange={(e) =>
                setForm({ ...form, findingId: e.target.value })
              }
            >
              <option value="">Select finding</option>
              {findings.map((f) => (
                <option key={f._id} value={f._id}>
                  {f.title || f._id} | Severity: {f.severity}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Title</label>
            <input
              required
              placeholder="Action item title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Description</label>
            <textarea
              placeholder="Steps to resolve"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              style={{ minHeight: 70 }}
            />
          </div>
          <div className="field">
            <label>Owner user id</label>
            <input
              required
              placeholder="Owner"
              value={form.ownerUserId}
              onChange={(e) =>
                setForm({ ...form, ownerUserId: e.target.value })
              }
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
          <button className="btn btn-primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Create action item"}
          </button>
        </form>
      </div>
    </div>
  );
}
