"use client";

type ViewUserModalProps = {
  open: boolean;
  user: any;
  onClose: () => void;
};

export default function ViewUserModal({ open, user, onClose }: ViewUserModalProps) {
  if (!open || !user) return null;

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
            <div style={{ fontSize: 20, fontWeight: 700 }}>User details</div>
            <div className="muted" style={{ fontSize: 13, maxWidth: 320 }}>
              View account info and role.
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn btn-ghost"
            style={{ padding: "6px 8px" }}
            aria-label="Close"
          >
            X
          </button>
        </div>

        <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
          <div>
            <div className="muted" style={{ fontSize: 12 }}>
              Name
            </div>
            <div style={{ fontWeight: 700 }}>
              {user?.name || user?.email || "Unknown"}
            </div>
          </div>
          <div>
            <div className="muted" style={{ fontSize: 12 }}>
              Email
            </div>
            <div style={{ fontWeight: 600 }}>{user?.email || "-"}</div>
          </div>
          <div>
            <div className="muted" style={{ fontSize: 12 }}>
              Role
            </div>
            <span className="pill info">{user?.role || "-"}</span>
          </div>
          <div>
            <div className="muted" style={{ fontSize: 12 }}>
              ID
            </div>
            <div style={{ fontSize: 12 }}>
              {user?._id || user?.id || "—"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
