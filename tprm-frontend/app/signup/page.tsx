"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers/AuthProvider";
import { api } from "@/lib/api";

const roles = ["ADMIN", "RISK_OWNER", "VENDOR", "REVIEWER"] as const;

export default function SignupPage() {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "REVIEWER" as (typeof roles)[number],
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await api.post("/auth/register", form);
      // auto-login with same credentials
      const loggedIn = await login({ email: form.email, password: form.password });
      const destination =
        loggedIn?.role === "VENDOR"
          ? "/vendor/assessments"
          : loggedIn?.role === "REVIEWER"
            ? "/assessments"
            : "/dashboard";
      router.replace(destination);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to sign up. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "#f5f7fb" }}
    >
      <div className="w-full max-w-4xl p-6 flex flex-col items-center gap-5">
        <div
          className="rounded-2xl p-6 text-white shadow-lg space-y-4"
          style={{ background: "linear-gradient(135deg, #0f172a, #2563eb)" }}
        >
          <div className="text-xs uppercase tracking-wide opacity-80 text-center">
            Create account
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-semibold mt-1">Sign up</h1>
            <p className="text-sm opacity-85 max-w-2xl">
              Set your details and pick a role to get access.
            </p>
          </div>

          <div
            className="bg-white/10 backdrop-blur rounded-xl p-4 shadow-inner"
            style={{ maxWidth: 520, margin: "0 auto" }}
          >
            {error && (
              <div className="rounded border border-red-200 bg-red-50 text-red-700 px-3 py-2 text-sm mb-3">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-sm font-medium text-white/90">Name</label>
                <input
                  className="w-full border rounded px-3 py-2 text-sm"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  style={{ background: "#e8f1ff", borderColor: "#9bb8ff", color: "#0f172a" }}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-white/90">Email</label>
                <input
                  className="w-full border rounded px-3 py-2 text-sm"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  style={{ background: "#e8f1ff", borderColor: "#9bb8ff", color: "#0f172a" }}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-white/90">Password</label>
                <input
                  className="w-full border rounded px-3 py-2 text-sm"
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  style={{ background: "#e8f1ff", borderColor: "#9bb8ff", color: "#0f172a" }}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-white/90">Role</label>
                <select
                  className="w-full border rounded px-3 py-2 text-sm"
                  value={form.role}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      role: e.target.value as (typeof roles)[number],
                    })
                  }
                  style={{ background: "#e8f1ff", borderColor: "#9bb8ff", color: "#0f172a" }}
                >
                  {roles.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={isLoading || saving}
                style={{ background: "#2563eb" }}
              >
                {isLoading || saving ? "Signing up..." : "Sign up"}
              </button>
            </form>
            <div className="text-sm text-white/90 mt-3 text-center">
              Already have an account?{" "}
              <a className="underline" href="/login">
                Sign in
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
