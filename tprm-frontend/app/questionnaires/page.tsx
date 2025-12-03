"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import SearchBar from "@/app/components/SearchBar";

type QuestionnaireQuestion = {
  category: string;
  domain: string;
  questionId: string;
  question: string;
  questionWeight: number;
};

type QuestionnaireTemplate = {
  _id: string;
  questionnaireName: string;
  questionnaireId: string;
  questionnaires?: QuestionnaireQuestion[];
  updatedAt?: string;
};

const blankQuestion: QuestionnaireQuestion = {
  category: "SECURITY",
  domain: "",
  questionId: "",
  question: "",
  questionWeight: 1,
};

const categoryOptions = [
  "SECURITY",
  "PRIVACY",
  "COMPLIANCE",
  "RESILIENCE",
  "FINANCIAL",
  "LEGAL",
  "OTHER",
];

export default function QuestionnairesPage() {
  const [templates, setTemplates] = useState<QuestionnaireTemplate[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [success, setSuccess] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<{
    questionnaireName: string;
    questionnaireId: string;
    questionnaires: QuestionnaireQuestion[];
  }>({
    questionnaireName: "",
    questionnaireId: "",
    questionnaires: [],
  });
  const [search, setSearch] = useState("");

  const dynamicCategories = useMemo(() => {
    const fromForm = form.questionnaires
      .map((q) => q.category)
      .filter((c) => !!c);
    return Array.from(new Set([...categoryOptions, ...fromForm]));
  }, [form.questionnaires]);

  const filteredTemplates = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return templates;
    return templates.filter((t) =>
      [t.questionnaireName, t.questionnaireId, t._id]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [templates, search]);

  const loadTemplates = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/questionnaires");
      setTemplates(res.data || []);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to load questionnaires"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTemplates();
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      setForm({
        questionnaireName: "",
        questionnaireId: "",
        questionnaires: [],
      });
      setError("");
      setUploadError("");
      setSuccess("");
    }
  }, [isModalOpen]);

  const handleUpload = async (file: File | null) => {
    if (!file) return;
    setUploading(true);
    setUploadError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await api.post("/questionnaires/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const questions = res.data?.questions || [];
      if (!questions.length) {
        setUploadError("No questions found in file");
        return;
      }
      const normalized = questions.map((q: any, idx: number) => ({
        category: q.category || blankQuestion.category,
        domain: q.domain || "",
        questionId: q.questionId || `Q${idx + 1}`,
        question: q.question || "",
        questionWeight: Math.min(Math.max(Number(q.questionWeight || 1), 1), 3),
      }));
      setForm((prev) => ({
        ...prev,
        questionnaires: normalized,
      }));
      setSuccess(
        `Loaded ${questions.length} question${questions.length === 1 ? "" : "s"} from file`
      );
    } catch (err: any) {
      setUploadError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to parse uploaded file"
      );
    } finally {
      setUploading(false);
    }
  };

  const updateQuestion = (idx: number, field: keyof QuestionnaireQuestion, value: string | number) => {
    setForm((prev) => {
      const next = [...prev.questionnaires];
      if (field === "questionWeight") {
        const numeric = Number(value) || 0;
        const clamped = Math.min(Math.max(numeric, 1), 3);
        next[idx] = { ...next[idx], questionWeight: clamped };
      } else {
        next[idx] = { ...next[idx], [field]: value };
      }
      return { ...prev, questionnaires: next };
    });
  };

  const addQuestion = () => {
    setForm((prev) => ({
      ...prev,
      questionnaires: [
        ...prev.questionnaires,
        {
          ...blankQuestion,
          questionId: `Q${prev.questionnaires.length + 1 || 1}`,
          questionWeight: 1,
        },
      ],
    }));
  };

  const removeQuestion = (idx: number) => {
    setForm((prev) => {
      const next =
        prev.questionnaires.length <= 1
          ? []
          : prev.questionnaires.filter((_, i) => i !== idx);
      return { ...prev, questionnaires: next };
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    if (!form.questionnaires.length) {
      setSaving(false);
      setError("Add at least one question before saving.");
      return;
    }
    try {
      await api.post("/questionnaires", {
        ...form,
        questionnaires: form.questionnaires.map((q) => ({
          ...q,
          questionWeight: Math.min(Math.max(Number(q.questionWeight || 0), 1), 3),
        })),
      });
      setSuccess("Questionnaire saved");
      setForm({
        questionnaireName: "",
        questionnaireId: "",
        questionnaires: [],
      });
      setIsModalOpen(false);
      await loadTemplates();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to save questionnaire"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-shell" style={{ display: "grid", gap: 16 }}>
      <header
        className="rounded-2xl p-6 text-white shadow-xl"
        style={{ background: "linear-gradient(135deg, #0f172a, #2563eb)" }}
      >
        <div className="text-xs uppercase tracking-wide opacity-80">
          Questionnaire templates
        </div>
        <h1 className="text-3xl font-semibold mt-1">
          Standardize vendor assessments
        </h1>
        <p className="text-sm opacity-90 max-w-3xl">
          Create reusable question sets with weighted scoring. Schedules and assessments can reference these templates instead of freeform ids.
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
      {uploadError && (
        <div
          className="panel"
          style={{ borderColor: "#fca5a5", background: "#fef2f2", color: "#991b1b" }}
        >
          {uploadError}
        </div>
      )}
      {success && (
        <div
          className="panel"
          style={{ borderColor: "#bbf7d0", background: "#f0fdf4", color: "#166534" }}
        >
          {success}
        </div>
      )}

      <section className="grid gap-12">
        <div
          className="panel filter-bar"
          style={{
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
          }}
        >
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search templates by name or id"
            label="Search templates"
          />
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)} style={{ paddingInline: 16 }}>
            Create template
          </button>
        </div>
        {loading ? (
          <div className="panel">Loading templates...</div>
        ) : filteredTemplates.length === 0 ? (
          <div className="panel">
            <div style={{ fontWeight: 700 }}>
              {templates.length === 0 ? "No templates yet" : "No templates match your search"}
            </div>
            <div className="muted" style={{ marginTop: 4 }}>
              {templates.length === 0
                ? "Create your first template to drive schedules and assessments."
                : "Try a different term or clear the search to view all templates."}
            </div>
          </div>
        ) : (
          <div className="card-grid">
            {filteredTemplates.map((t) => (
              <article
                key={t._id}
                className="panel"
                style={{
                  display: "grid",
                  gap: 8,
                  boxShadow: "0 14px 32px rgba(15,23,42,0.12)",
                  borderColor: "#e5e7eb",
                  transition: "transform 120ms ease, box-shadow 120ms ease",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <div>
                    <div className="muted" style={{ fontSize: 12 }}>
                      Template id
                    </div>
                    <div style={{ fontWeight: 700 }}>{t.questionnaireId}</div>
                  </div>
                  <span className="pill neutral">
                    {t.questionnaires?.length || 0} questions
                  </span>
                </div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>
                  {t.questionnaireName}
                </div>
                <div className="muted" style={{ fontSize: 13 }}>
                  Last updated: {t.updatedAt?.slice?.(0, 10) || "-"}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {isModalOpen ? (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div
            className="modal-card panel"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 840,
              width: "100%",
              display: "grid",
              gap: 12,
              boxShadow: "0 18px 50px rgba(15,23,42,0.18)",
              borderColor: "#e5e7eb",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div className="font-semibold text-lg">Create template</div>
                <div className="muted" style={{ fontSize: 13 }}>
                  Define a friendly id, display name, and weighted questions.
                </div>
              </div>
              <button className="btn btn-ghost" onClick={() => setIsModalOpen(false)}>
                Close
              </button>
            </div>

            <div
              className="panel"
              style={{
                background: "#f8fafc",
                borderColor: "#e5e7eb",
                boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
              }}
            >
              <div className="field">
                <label>Upload questions (.json, .csv, .xlsx)</label>
                <input
                  type="file"
                  accept=".json,.csv,.xlsx"
                  onChange={(e) => handleUpload(e.target.files?.[0] || null)}
                  disabled={uploading}
                />
                <div className="muted" style={{ fontSize: 12 }}>
                  Expected columns: category, domain, questionId, question, questionWeight (1-3).
                </div>
              </div>
              {uploading ? <div className="muted text-sm">Parsing file...</div> : null}
            </div>

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
              <div className="grid md:grid-cols-2 gap:4">
                <div className="field">
                  <label>Questionnaire name</label>
                  <input
                    required
                    value={form.questionnaireName}
                    onChange={(e) =>
                      setForm({ ...form, questionnaireName: e.target.value })
                    }
                    placeholder="e.g., Cloud security baseline"
                  />
                </div>
                <div className="field">
                  <label>Questionnaire id (slug)</label>
                  <input
                    required
                    value={form.questionnaireId}
                    onChange={(e) =>
                      setForm({ ...form, questionnaireId: e.target.value })
                    }
                    placeholder="e.g., CSB-2025"
                  />
                </div>
              </div>

              <div className="grid gap-8">
                {form.questionnaires.length === 0 ? (
                  <div className="panel" style={{ background: "#f8fafc", borderColor: "#e5e7eb" }}>
                    <div style={{ fontWeight: 700 }}>No questions yet</div>
                    <div className="muted" style={{ fontSize: 13 }}>
                      Click “Add question” to start building this template.
                    </div>
                  </div>
                ) : (
                  form.questionnaires.map((q, idx) => (
                    <article
                      key={`q-${idx}`}
                  className="panel"
                  style={{
                    borderColor: "#e5e7eb",
                    display: "grid",
                    gap: 10,
                    background: "#f8fafc",
                    boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
                  }}
                >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <div className="font-semibold">Question {idx + 1}</div>
                        <div style={{ display: "flex", gap: 8 }}>
                          <span className="pill neutral">
                            Weight {q.questionWeight ?? 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeQuestion(idx)}
                            className="btn btn-ghost"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="field">
                          <label>Category</label>
                          <select
                            value={q.category}
                            onChange={(e) =>
                              updateQuestion(idx, "category", e.target.value)
                            }
                          >
                            {dynamicCategories.map((c) => (
                              <option key={c}>{c}</option>
                            ))}
                          </select>
                        </div>
                        <div className="field">
                          <label>Domain (optional)</label>
                          <input
                            value={q.domain}
                            onChange={(e) =>
                              updateQuestion(idx, "domain", e.target.value)
                            }
                            placeholder="e.g., Access control"
                          />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="field">
                          <label>Question id</label>
                          <input
                            value={q.questionId}
                            onChange={(e) =>
                              updateQuestion(idx, "questionId", e.target.value)
                            }
                            placeholder="Unique id"
                            required
                          />
                        </div>
                        <div className="field">
                          <label>Weight</label>
                          <input
                            type="number"
                            min="1"
                            max="3"
                            step="0.1"
                            value={q.questionWeight ?? 1}
                            onChange={(e) =>
                              updateQuestion(idx, "questionWeight", e.target.value)
                            }
                          />
                        </div>
                      </div>
                      <div className="field">
                        <label>Question text</label>
                        <textarea
                          value={q.question}
                          onChange={(e) => updateQuestion(idx, "question", e.target.value)}
                          placeholder="State the requirement or control asked of the vendor"
                          style={{ minHeight: 80 }}
                          required
                        />
                      </div>
                    </article>
                  ))
                )}

                <button
                  type="button"
                  onClick={addQuestion}
                  className="btn btn-secondary"
                  style={{ justifySelf: "flex-start" }}
                >
                  Add question
                </button>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, flexWrap: "wrap" }}>
                <button className="btn btn-ghost" type="button" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary" type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save template"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
