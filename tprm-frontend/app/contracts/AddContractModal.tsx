"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";

type Vendor = { _id: string; name: string };
type Engagement = {
  _id: string;
  name: string;
  vendorId?: string | { _id?: string; id?: string };
};

const contractTypes = ["MSA", "DPA", "NDA", "SLA", "ORDER_FORM", "OTHER"];
const statuses = ["UNDER REVIEW", "ACTIVE", "ON HOLD", "EXPIRED", "TERMINATED"];

const initialForm = {
  name: "",
  contractType: "",
  customContractType: "",
  vendorId: "",
  engagementId: "",
  status: "",
  agreementSummary: "",
  expiryDate: "",
  contractUrl: "",
  attachmentsText: "",
};

type AddContractModalProps = {
  open: boolean;
  onClose: () => void;
  onAdded: () => void | Promise<void>;
  vendors: Vendor[];
  engagements: Engagement[];
  contract?: any;
};

export default function AddContractModal({
  open,
  onClose,
  onAdded,
  vendors,
  engagements,
  contract,
}: AddContractModalProps) {
  const [form, setForm] = useState(initialForm);
  const [file, setFile] = useState<File | null>(null);
  const [fileInputKey, setFileInputKey] = useState(Date.now());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      if (contract) {
        const knownType = contractTypes.includes(contract.contractType)
          ? contract.contractType
          : "OTHER";
        setForm({
          name: contract.name || "",
          contractType: knownType || "MSA",
          customContractType:
            !contractTypes.includes(contract.contractType) &&
            contract.contractType
              ? contract.contractType
              : "",
          vendorId: contract.vendorId?._id || contract.vendorId || "",
          engagementId: contract.engagementId?._id || contract.engagementId || "",
          status: contract.status || "DRAFT",
          agreementSummary: contract.agreementSummary || "",
          expiryDate: contract.expiryDate ? (contract.expiryDate as string).slice(0, 10) : "",
          contractUrl: contract.contractUrl || "",
          attachmentsText: Array.isArray(contract.attachmentUrls)
            ? contract.attachmentUrls.join("\n")
            : "",
        });
      } else {
        setForm(initialForm);
      }
      setFile(null);
      setFileInputKey(Date.now());
      setError("");
    }
  }, [open, contract]);

  const filteredEngagements = useMemo(() => {
    if (!form.vendorId) return engagements;
    return engagements.filter((e) => {
      if (!e.vendorId) return false;
      const vendorRef =
        typeof e.vendorId === "string"
          ? e.vendorId
          : e.vendorId._id || e.vendorId.id;
      return vendorRef === form.vendorId;
    });
  }, [engagements, form.vendorId]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const attachmentUrls = (form.attachmentsText || "")
        .split(/[,\n]/)
        .map((a) => a.trim())
        .filter(Boolean);

      if (form.contractType === "OTHER" && !form.customContractType.trim()) {
        setSaving(false);
        setError("Please specify the contract type.");
        return;
      }

      const typeToSend =
        form.contractType === "OTHER"
          ? form.customContractType.trim()
          : form.contractType;

      const payload = {
        name: form.name,
        contractType: typeToSend,
        vendorId: form.vendorId,
        engagementId: form.engagementId,
        status: form.status,
        agreementSummary: form.agreementSummary || undefined,
        expiryDate: form.expiryDate || undefined,
        contractUrl: form.contractUrl || undefined,
        attachmentUrls,
      };

      const { data } = contract
        ? await api.patch(`/contracts/${contract._id}`, payload)
        : await api.post("/contracts", payload);

      if (file && (data?._id || contract?._id)) {
        const fd = new FormData();
        fd.append("file", file);
        await api.post(`/contracts/${data?._id || contract._id}/attachments`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      await onAdded();
      setForm(initialForm);
      setFile(null);
      setFileInputKey(Date.now());
      onClose();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          (contract ? "Unable to update contract" : "Unable to create contract")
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
        style={{ maxWidth: 560, width: "100%", padding: 18 }}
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
              {contract ? "Update contract" : "Create contract"}
            </div>
            <div className="muted" style={{ fontSize: 13, maxWidth: 380 }}>
              Associate with vendor + engagement and record terms.
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="pill info">{contract ? "EDIT" : "NEW"}</span>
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
                setForm({ ...form, vendorId: e.target.value, engagementId: "" })
              }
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
              {filteredEngagements.map((e) => (
                <option key={e._id} value={e._id}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Name</label>
            <input
              required
              placeholder="e.g., 2025 Master Services Agreement"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Contract type</label>
            <select
              value={form.contractType}
              onChange={(e) =>
                setForm({ ...form, contractType: e.target.value })
              }
            >
              {contractTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </div>
          {form.contractType === "OTHER" && (
            <div className="field">
              <label>Specify contract type</label>
              <input
                placeholder="Describe the contract type"
                value={form.customContractType}
                onChange={(e) =>
                  setForm({ ...form, customContractType: e.target.value })
                }
                required
              />
            </div>
          )}
          <div className="field">
            <label>Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Expiry date</label>
            <input
              type="date"
              value={form.expiryDate}
              onChange={(e) =>
                setForm({ ...form, expiryDate: e.target.value })
              }
            />
          </div>
          <div className="field">
            <label>Contract URL</label>
            <input
              placeholder="Link to repository (SharePoint, S3, DMS)"
              value={form.contractUrl}
              onChange={(e) =>
                setForm({ ...form, contractUrl: e.target.value })
              }
            />
          </div>
          <div className="field">
            <label>Agreement summary</label>
            <textarea
              placeholder="Key clauses, liabilities, SLAs..."
              value={form.agreementSummary}
              onChange={(e) =>
                setForm({ ...form, agreementSummary: e.target.value })
              }
              style={{ minHeight: 70 }}
            />
          </div>
          <div className="field">
            <label>Attachment URLs</label>
            <textarea
              placeholder="Comma or newline separated URLs"
              value={form.attachmentsText}
              onChange={(e) =>
                setForm({ ...form, attachmentsText: e.target.value })
              }
              style={{ minHeight: 60 }}
            />
            {contract?.attachmentUrls?.length ? (
              <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>
                Existing attachments:
                <div style={{ display: "grid", gap: 4, marginTop: 4 }}>
                  {contract.attachmentUrls.map((url: string, idx: number) => (
                    <a
                      key={idx}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "#2563eb" }}
                    >
                      View {idx + 1}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          <div className="field">
            <label>Upload attachment</label>
            <input
              key={fileInputKey}
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <div className="muted" style={{ fontSize: 12 }}>
              Any file type is accepted.
            </div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : contract ? "Update contract" : "Create contract"}
          </button>
        </form>
      </div>
    </div>
  );
}
