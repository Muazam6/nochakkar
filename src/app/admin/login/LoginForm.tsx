"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; retryAfterSec?: number; attemptsLeft?: number };
      if (res.ok) {
        router.replace(next);
        router.refresh();
        return;
      }
      if (res.status === 429) {
        const mins = Math.max(1, Math.ceil((data.retryAfterSec ?? 900) / 60));
        setError(`Too many failed attempts. Try again in about ${mins} minute${mins > 1 ? "s" : ""}.`);
      } else if (res.status === 401) {
        // Same message for wrong email or password: don't reveal which accounts exist.
        const left = data.attemptsLeft;
        setError(`Email or password is incorrect.${typeof left === "number" && left <= 2 ? ` ${left} attempt${left === 1 ? "" : "s"} left.` : ""}`);
      } else {
        setError("Sign-in failed. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    }
    setPassword("");
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label htmlFor="email" className="label">
          Email
        </label>
        <input id="email" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
      </div>
      <div>
        <label htmlFor="password" className="label">
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="field"
        />
      </div>
      {error && (
        <p className="text-sm font-medium text-danger" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="btn btn-primary w-full">
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
