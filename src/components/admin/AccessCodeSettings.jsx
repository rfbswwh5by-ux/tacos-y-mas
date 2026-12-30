import { useState } from "react";
import { KeyRound, Loader2, LogOut } from "lucide-react";
import { toast } from "sonner";
import { useAdmin } from "@/lib/AdminContext";
import { callAdmin } from "@/lib/db-client";

const inputClass =
  "w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm font-mono text-foreground focus:border-chile focus:outline-none";

export default function AccessCodeSettings() {
  const { changeCode, logout } = useAdmin();
  const [currentCode, setCurrentCode] = useState("");
  const [newCode, setNewCode] = useState("");
  const [confirmCode, setConfirmCode] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleChange(event) {
    event.preventDefault();
    setError("");
    if (newCode.length < 8) {
      setError("Use at least 8 characters for the new access code.");
      return;
    }
    if (newCode !== confirmCode) {
      setError("The new access codes do not match.");
      return;
    }
    setSaving(true);
    try {
      const res = await changeCode(currentCode, newCode);
      if (!res?.ok) {
        setError(res?.error || "Could not update access code.");
      } else {
        setCurrentCode("");
        setNewCode("");
        setConfirmCode("");
        toast.success("Access code updated. Other devices were signed out.");
      }
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleSignOutEverywhere() {
    await callAdmin("signOutEverywhere").catch(() => null);
    await logout();
  }

  return (
    <section className="card-soft p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 font-display text-xl text-foreground">
            <KeyRound className="h-5 w-5 text-chile" aria-hidden="true" />
            Owner access code
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Change the access code you use to unlock this panel. Sessions last 8 hours, and if you ever
            lose your code you can reset it from the sign-in screen using your setup key.
          </p>
        </div>
      </div>

      {error && (
        <div role="alert" className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive">
          {error}
        </div>
      )}

      <form onSubmit={handleChange} className="mt-5 grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="current-code" className="mb-1 block text-xs font-medium text-foreground">
            Current code
          </label>
          <input
            id="current-code"
            type="password"
            value={currentCode}
            onChange={(e) => setCurrentCode(e.target.value)}
            autoComplete="current-password"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="new-code" className="mb-1 block text-xs font-medium text-foreground">
            New code (8+ chars)
          </label>
          <input
            id="new-code"
            type="password"
            value={newCode}
            onChange={(e) => setNewCode(e.target.value)}
            autoComplete="new-password"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="confirm-code" className="mb-1 block text-xs font-medium text-foreground">
            Confirm new code
          </label>
          <input
            id="confirm-code"
            type="password"
            value={confirmCode}
            onChange={(e) => setConfirmCode(e.target.value)}
            autoComplete="new-password"
            className={inputClass}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 sm:col-span-3">
          <button
            type="submit"
            disabled={saving || !currentCode || !newCode}
            className="btn btn-solid !py-2.5 !text-[0.62rem] disabled:opacity-50"
          >
            {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {saving ? "Saving…" : "Update access code"}
          </button>
          <button
            type="button"
            onClick={handleSignOutEverywhere}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign out all devices
          </button>
        </div>
      </form>
    </section>
  );
}
