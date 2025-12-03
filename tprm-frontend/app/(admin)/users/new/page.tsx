"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/app/providers/AuthProvider";
import { api } from "@/lib/api";
import RoleGuard from "@/app/components/RoleGuard";
import AddUserModal from "./AddUserModal";
import ViewUserModal from "./ViewUserModal";

export default function CreateUserPage() {
  const { user } = useAuth();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [deletingId, setDeletingId] = useState("");

  const roleTone = useMemo<Record<string, { bg: string; text: string; border: string }>>(
    () => ({
      ADMIN: { bg: "#eef2ff", text: "#1d4ed8", border: "#e0e7ff" },
      RISK_OWNER: { bg: "#ecfeff", text: "#0f766e", border: "#ccfbf1" },
      REVIEWER: { bg: "#fef9c3", text: "#854d0e", border: "#fde68a" },
      VENDOR: { bg: "#f1f5f9", text: "#0f172a", border: "#e2e8f0" },
      default: { bg: "#f1f5f9", text: "#0f172a", border: "#e2e8f0" },
    }),
    []
  );

  const loadUsers = async () => {
    setLoadingUsers(true);
    setError("");
    try {
      const res = await api.get("/users");
      setUsers(res.data || []);
    } catch (err: any) {
      setError(
        err?.response?.data?.message || err?.message || "Unable to load users",
      );
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  if (!user) return null;

  return (
    <RoleGuard allowedRoles={["ADMIN"]}>
      <div className="p-6 space-y-6">
        <header
          className="rounded-2xl p-5 text-white shadow-lg"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12), transparent 30%), linear-gradient(135deg, #0f172a, #2563eb)",
            border: "1px solid rgba(255,255,255,0.18)",
            boxShadow: "0 18px 45px rgba(37, 99, 235, 0.25)",
          }}
        >
          <div className="text-xs uppercase tracking-wide opacity-80">
            Users
          </div>
          <h1 className="text-2xl font-semibold mt-1">Access & roles</h1>
          <p className="text-sm opacity-90 max-w-2xl">
            Create accounts, assign roles, and spotlight who keeps the lights on.
          </p>
        </header>

        {success && (
          <div className="rounded border border-green-200 bg-green-50 text-green-700 px-3 py-2 text-sm">
            {success}
          </div>
        )}
        {error && (
          <div className="rounded border border-red-200 bg-red-50 text-red-700 px-3 py-2 text-sm">
            {error}
          </div>
        )}

        <div
          className="panel shadow-xl"
          style={{
            borderRadius: 20,
            background: "linear-gradient(180deg, #ffffff, #f8fafc)",
            border: "1px solid #e5e7eb",
            boxShadow: "0 18px 40px rgba(15,23,42,0.08)",
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Who has access</h2>
              <p className="text-sm text-gray-600">
                Current users, roles, and quick actions.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                className="btn btn-primary"
                onClick={() => setIsModalOpen(true)}
              >
                Create user
              </button>
              <button
                className="text-sm text-blue-600 hover:underline"
                onClick={loadUsers}
                disabled={loadingUsers}
              >
                {loadingUsers ? "Refreshing..." : "Refresh"}
              </button>
            </div>
          </div>
          <div className="grid gap-3">
            {loadingUsers ? (
              <div className="text-sm text-gray-600">Loading users...</div>
            ) : users.length === 0 ? (
              <div className="text-sm text-gray-600">No users yet.</div>
            ) : (
              users.map((u) => (
                <div
                  key={u._id || u.id || u.email}
                  className="border rounded-xl px-4 py-3 flex items-center justify-between text-sm bg-white/90"
                  style={{ boxShadow: "0 14px 32px rgba(15,23,42,0.08)", borderColor: "#e5e7eb" }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="h-9 w-9 rounded-full flex items-center justify-center text-sm font-semibold text-white"
                      style={{ background: "linear-gradient(135deg, #2563eb, #0ea5e9)" }}
                    >
                      {(u.name || u.email || "?").slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{u.name || u.email}</div>
                      <div className="text-gray-500">{u.email}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full border"
                      style={{
                        background: roleTone[u.role]?.bg || roleTone.default.bg,
                        color: roleTone[u.role]?.text || roleTone.default.text,
                        borderColor: roleTone[u.role]?.border || roleTone.default.border,
                      }}
                    >
                      {u.role}
                    </span>
                    <button
                      className="btn btn-ghost"
                      style={{ paddingInline: 10, fontSize: 12, borderColor: "#e5e7eb" }}
                      onClick={() => setSelectedUser(u)}
                    >
                      View
                    </button>
                    <button
                      className="btn btn-ghost"
                      style={{
                        paddingInline: 8,
                        fontSize: 12,
                        color: "#991b1b",
                        borderColor: "#fecaca",
                        background: "#fef2f2",
                      }}
                      disabled={deletingId === (u._id || u.id)}
                      onClick={async () => {
                        const id = u._id || u.id;
                        if (!id) return;
                        const ok = confirm("Delete this user?");
                        if (!ok) return;
                        setDeletingId(id);
                        setError("");
                        setSuccess("");
                        try {
                          await api.delete(`/users/${id}`);
                          await loadUsers();
                          if (selectedUser && (selectedUser._id === id || selectedUser.id === id)) {
                            setSelectedUser(null);
                          }
                        } catch (err: any) {
                          setError(
                            err?.response?.data?.message ||
                              err?.message ||
                              "Unable to delete user",
                          );
                        } finally {
                          setDeletingId("");
                        }
                      }}
                    >
                      {deletingId === (u._id || u.id) ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <AddUserModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAdded={loadUsers}
          onSuccess={(msg) => setSuccess(msg)}
        />
        <ViewUserModal
          open={!!selectedUser}
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      </div>
    </RoleGuard>
  );
}
