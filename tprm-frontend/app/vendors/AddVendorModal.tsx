"use client";

import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";

const initialForm = {
  name: "",
  description: "",
  inherentRiskLevel: "LOW",
  inherentRiskScore: 0,
  tier: "TIER_3",
  loginEmail: "",
};

type AddVendorModalProps = {
  open: boolean;
  onClose: () => void;
  onAdded: () => void | Promise<void>;
};

export default function AddVendorModal({
  open,
  onClose,
  onAdded,
}: AddVendorModalProps) {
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
      await api.post("/vendors", {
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
          "Unable to add vendor"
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
        style={{ maxWidth: 460, width: "100%", padding: 18 }}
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
            <div style={{ fontSize: 20, fontWeight: 700 }}>Add vendor</div>
            <div className="muted" style={{ fontSize: 13, maxWidth: 320 }}>
              Provide baseline info and inherent risk.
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
            <label>Vendor login email</label>
            <input
              required
              type="email"
              placeholder="login@vendor.com"
              value={form.loginEmail ?? ""}
              onChange={(e) => setForm({ ...form, loginEmail: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Vendor name</label>
            <input
              required
              placeholder="Acme Corp"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Description</label>
            <textarea
              placeholder="What do they provide?"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              style={{ minHeight: 70 }}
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
          <div className="field">
            <label>Tier</label>
            <select
              value={form.tier}
              onChange={(e) => setForm({ ...form, tier: e.target.value })}
            >
              <option>TIER_1</option>
              <option>TIER_2</option>
              <option>TIER_3</option>
            </select>
          </div>
          <button className="btn btn-primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Add vendor"}
          </button>
        </form>
      </div>
    </div>
  );
}
