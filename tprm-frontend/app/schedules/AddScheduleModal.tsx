"use client";

import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";

const initialForm = {
  vendorId: "",
  engagementId: "",
  questionnaireTemplateId: "",
  frequency: "ANNUAL",
  startDate: "",
  ownerUserId: "",
  scheduleType: "VENDOR",
};

type Vendor = { _id: string; name: string };
type Engagement = { _id: string; name: string };
type QuestionnaireTemplate = {
  _id: string;
  questionnaireName: string;
  questionnaireId: string;
  questionnaires?: { questionWeight?: number }[];
};

type AddScheduleModalProps = {
  open: boolean;
  onClose: () => void;
  onAdded: () => void | Promise<void>;
  vendors: Vendor[];
  engagements: Engagement[];
  templates: QuestionnaireTemplate[];
};

export default function AddScheduleModal({
  open,
  onClose,
  onAdded,
  vendors,
  engagements,
  templates,
}: AddScheduleModalProps) {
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
      await api.post("/schedules", form);
      await onAdded();
      setForm(initialForm);
      onClose();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to create schedule"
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
            <div style={{ fontSize: 20, fontWeight: 700 }}>Create schedule</div>
            <div className="muted" style={{ fontSize: 13, maxWidth: 360 }}>
              Choose vendor + engagement and set cadence.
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
            <label>Engagement</label>
            <select
              required
              value={form.engagementId}
              onChange={(e) =>
                setForm({ ...form, engagementId: e.target.value })
              }
            >
              <option value="">Select engagement</option>
              {engagements.map((e) => (
                <option key={e._id} value={e._id}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Questionnaire template</label>
            {templates.length ? (
              <select
                required
                value={form.questionnaireTemplateId}
                onChange={(e) =>
                  setForm({ ...form, questionnaireTemplateId: e.target.value })
                }
              >
                <option value="">Select template</option>
                {templates.map((t) => (
                  <option key={t._id} value={t.questionnaireId}>
                    {t.questionnaireName || t.questionnaireId} (
                    {t.questionnaires?.length || 0} q)
                  </option>
                ))}
              </select>
            ) : (
              <input
                required
                placeholder="Template identifier"
                value={form.questionnaireTemplateId}
                onChange={(e) =>
                  setForm({ ...form, questionnaireTemplateId: e.target.value })
                }
              />
            )}
            <div className="muted" style={{ fontSize: 12 }}>
              {templates.length
                ? "Saved templates include weighted questions for seeding responses."
                : "No templates yet—enter an id or create one on the Questionnaires page."}
            </div>
          </div>
          <div className="field">
            <label>Frequency</label>
            <select
              value={form.frequency}
              onChange={(e) => setForm({ ...form, frequency: e.target.value })}
            >
              <option>ANNUAL</option>
              <option>QUARTERLY</option>
              <option>MONTHLY</option>
              <option>AD_HOC</option>
            </select>
          </div>
          <div className="field">
            <label>Start date</label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Owner user id</label>
            <input
              placeholder="Owner"
              value={form.ownerUserId}
              onChange={(e) =>
                setForm({ ...form, ownerUserId: e.target.value })
              }
            />
          </div>
          <div className="field">
            <label>Schedule type</label>
            <select
              value={form.scheduleType}
              onChange={(e) =>
                setForm({ ...form, scheduleType: e.target.value })
              }
            >
              <option>VENDOR</option>
              <option>INTERNAL</option>
            </select>
          </div>
          <button className="btn btn-primary" type="submit" disabled={saving}>
            {saving ? "Creating..." : "Create schedule"}
          </button>
        </form>
      </div>
    </div>
  );
}
