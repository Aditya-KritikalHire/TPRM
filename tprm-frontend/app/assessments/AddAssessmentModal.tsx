"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";

type Vendor = { _id: string; name?: string };
type Engagement = { _id: string; name?: string; vendorId?: any };
type Schedule = {
  _id: string;
  questionnaireTemplateId?: string;
  vendorId?: any;
  engagementId?: any;
};
type QuestionnaireTemplate = {
  _id: string;
  questionnaireName?: string;
  questionnaireId: string;
};

const initialForm = {
  vendorId: "",
  engagementId: "",
  scheduleId: "",
  questionnaireTemplateId: "",
};

type AddAssessmentModalProps = {
  open: boolean;
  onClose: () => void;
  onAdded: () => void | Promise<void>;
  vendors: Vendor[];
  engagements: Engagement[];
  schedules: Schedule[];
  templates: QuestionnaireTemplate[];
};

export default function AddAssessmentModal({
  open,
  onClose,
  onAdded,
  vendors,
  engagements,
  schedules,
  templates,
}: AddAssessmentModalProps) {
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setForm(initialForm);
      setError("");
    }
  }, [open]);

  const filteredEngagements = useMemo(() => {
    if (!form.vendorId) return engagements;
    return engagements.filter(
      (e) =>
        e.vendorId === form.vendorId ||
        e.vendorId?._id === form.vendorId ||
        e.vendorId?.id === form.vendorId
    );
  }, [engagements, form.vendorId]);

  const filteredSchedules = useMemo(() => {
    let list = schedules;
    if (form.vendorId) {
      list = list.filter(
        (s) =>
          s.vendorId === form.vendorId ||
          s.vendorId?._id === form.vendorId ||
          s.vendorId?.id === form.vendorId
      );
    }
    if (form.engagementId) {
      list = list.filter(
        (s) =>
          s.engagementId === form.engagementId ||
          s.engagementId?._id === form.engagementId ||
          s.engagementId?.id === form.engagementId
      );
    }
    return list;
  }, [schedules, form.vendorId, form.engagementId]);

  const selectedSchedule = useMemo(
    () => filteredSchedules.find((s) => s._id === form.scheduleId) || null,
    [filteredSchedules, form.scheduleId]
  );

  useEffect(() => {
    if (selectedSchedule?.questionnaireTemplateId && !form.questionnaireTemplateId) {
      setForm((prev) => ({
        ...prev,
        questionnaireTemplateId: selectedSchedule.questionnaireTemplateId,
      }));
    }
  }, [selectedSchedule, form.questionnaireTemplateId]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api.post("/assessments", {
        ...form,
        questionnaireTemplateId:
          form.questionnaireTemplateId || selectedSchedule?.questionnaireTemplateId,
      });
      await onAdded();
      setForm(initialForm);
      onClose();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to create assessment"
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
            <div style={{ fontSize: 20, fontWeight: 700 }}>Create assessment</div>
            <div className="muted" style={{ fontSize: 13, maxWidth: 360 }}>
              Seed a new vendor review with existing ids.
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
              onChange={(e) =>
                setForm({
                  ...form,
                  vendorId: e.target.value,
                  engagementId: "",
                  scheduleId: "",
                })
              }
            >
              <option value="">Select vendor</option>
              {vendors.map((v) => (
                <option key={v._id} value={v._id}>
                  {v.name || v._id}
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
                setForm({
                  ...form,
                  engagementId: e.target.value,
                  scheduleId: "",
                })
              }
            >
              <option value="">Select engagement</option>
              {filteredEngagements.map((e) => (
                <option key={e._id} value={e._id}>
                  {e.name || e._id}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Schedule</label>
            <select
              required
              value={form.scheduleId}
              onChange={(e) =>
                setForm({ ...form, scheduleId: e.target.value })
              }
            >
              <option value="">Select schedule</option>
              {filteredSchedules.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.questionnaireTemplateId || s._id}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Questionnaire template (optional)</label>
            <select
              value={form.questionnaireTemplateId}
              onChange={(e) =>
                setForm({ ...form, questionnaireTemplateId: e.target.value })
              }
            >
              <option value="">Use schedule template (if any)</option>
              {templates.map((t) => (
                <option key={t._id} value={t.questionnaireId}>
                  {t.questionnaireName || t.questionnaireId}
                </option>
              ))}
            </select>
            <div className="muted" style={{ fontSize: 12 }}>
              Defaults to the schedule's template when left blank.
            </div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={saving}>
            {saving ? "Creating..." : "Create assessment"}
          </button>
        </form>
      </div>
    </div>
  );
}
