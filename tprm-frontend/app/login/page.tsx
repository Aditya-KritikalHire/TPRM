"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers/AuthProvider";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const loggedIn = await login({ email, password });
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
          "Unable to login. Please try again.",
      );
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
            Welcome back
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-semibold">Sign in</h1>
            <p className="text-sm opacity-85 max-w-2xl">
              Enter your credentials to access the portal.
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
                <label className="text-sm font-medium text-white/90">Email</label>
                <input
                  className="w-full border rounded px-3 py-2 text-sm"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  required
                  style={{ background: "#e8f1ff", borderColor: "#9bb8ff", color: "#0f172a" }}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-white/90">Password</label>
                <input
                  className="w-full border rounded px-3 py-2 text-sm"
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  required
                  style={{ background: "#e8f1ff", borderColor: "#9bb8ff", color: "#0f172a" }}
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={isLoading}
                style={{ background: "#2563eb" }}
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </button>
            </form>
            <div className="text-sm text-white/90 mt-3 text-center">
              Don&apos;t have an account?{" "}
              <a className="underline" href="/signup">
                Sign up
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
