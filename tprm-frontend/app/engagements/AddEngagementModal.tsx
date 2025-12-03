"use client";

import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";

const initialForm = {
  vendorId: "",
  name: "",
  scope: "",
  security: "",
  data: "",
  inherentRiskLevel: "LOW",
  inherentRiskScore: 0,
};

type Vendor = {
  _id: string;
  name: string;
};

type AddEngagementModalProps = {
  open: boolean;
  onClose: () => void;
  onAdded: () => void | Promise<void>;
  vendors: Vendor[];
};

export default function AddEngagementModal({
  open,
  onClose,
  onAdded,
  vendors,
}: AddEngagementModalProps) {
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
      await api.post("/engagements", {
        ...form,
        inherentRiskScore: Number(form.inherentRiskScore || 0),
      });
      await onAdded();
      setForm(initialForm);
      onClose();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to create engagement"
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
              Create engagement
            </div>
            <div className="muted" style={{ fontSize: 13, maxWidth: 360 }}>
              Tie an engagement to a vendor and set inherent risk.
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
            <label>Vendor</label>
            <select
              required
              value={form.vendorId}
              onChange={(e) => setForm({ ...form, vendorId: e.target.value })}
            >
              <option value="">Select vendor</option>
              {vendors.map((v) => (
                <option key={v._id} value={v._id}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Name</label>
            <input
              required
              placeholder="Security review for..."
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Scope</label>
            <textarea
              placeholder="Scope and systems in play"
              value={form.scope}
              onChange={(e) => setForm({ ...form, scope: e.target.value })}
              style={{ minHeight: 60 }}
            />
          </div>
          <div className="field">
            <label>Security</label>
            <textarea
              placeholder="Security requirements, controls, or gaps"
              value={form.security}
              onChange={(e) =>
                setForm({ ...form, security: e.target.value })
              }
              style={{ minHeight: 60 }}
            />
          </div>
          <div className="field">
            <label>Data</label>
            <textarea
              placeholder="Data types, sensitivity, storage/flows"
              value={form.data}
              onChange={(e) => setForm({ ...form, data: e.target.value })}
              style={{ minHeight: 60 }}
            />
          </div>
          <div className="field">
            <label>Inherent risk score</label>
            <input
              type="number"
              min="0"
              max="100"
              value={form.inherentRiskScore}
              onChange={(e) =>
                setForm({
                  ...form,
                  inherentRiskScore: Number.isFinite(Number(e.target.value))
                    ? Number(e.target.value)
                    : 0,
                })
              }
            />
          </div>
          <div className="field">
            <label>Inherent risk level</label>
            <select
              value={form.inherentRiskLevel}
              onChange={(e) =>
                setForm({ ...form, inherentRiskLevel: e.target.value })
              }
            >
              <option>LOW</option>
              <option>MEDIUM</option>
              <option>HIGH</option>
              <option>CRITICAL</option>
            </select>
          </div>
          <button className="btn btn-primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Create engagement"}
          </button>
        </form>
      </div>
    </div>
  );
}
