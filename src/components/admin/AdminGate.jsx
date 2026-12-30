import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, KeyRound, Loader2, Lock } from "lucide-react";
import { useAdmin } from "@/lib/AdminContext";
import { recoverAccess } from "@/lib/server-fns";

const inputClass =
  "w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-chile focus:outline-none";

function Frame({ businessName, children }) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-cream px-5 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="mb-6 text-center">
          <p className="eyebrow text-[0.58rem] text-chile">{businessName || "Tacos Y Mas"}</p>
          <p className="mt-1 font-display text-2xl text-foreground">Owner panel</p>
        </div>
        {children}
        <div className="mt-6 border-t border-border pt-4 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to website
          </Link>
        </div>
      </div>
    </div>
  );
}

export function AdminGate({ children }) {
  const { status, businessName, loadError, login, claim, retry } = useAdmin();

  const [code, setCode] = useState("");
  const [confirm, setConfirm] = useState("");
  const [setupKey, setSetupKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [recovery, setRecovery] = useState(false);
  const [resetKey, setResetKey] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [resetBusy, setResetBusy] = useState(false);
  const [resetNotice, setResetNotice] = useState("");

  if (status === "unlocked") return children;

  if (status === "checking") {
    return (
      <div className="flex min-h-svh items-center justify-center bg-cream">
        <Loader2 className="h-6 w-6 animate-spin text-chile" aria-hidden="true" />
      </div>
    );
  }

  if (status === "error") {
    return (
      <Frame businessName={businessName}>
        <p className="text-center text-sm text-destructive">{loadError || "Could not load owner panel."}</p>
        <button type="button" onClick={retry} className="btn btn-solid mt-5 w-full justify-center">
          Try again
        </button>
      </Frame>
    );
  }

  const isSetup = status === "setup";

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResetNotice("");
    if (isSetup) {
      if (code.length < 8) {
        setError("Use at least 8 characters for your access code.");
        return;
      }
      if (code !== confirm) {
        setError("Those access codes do not match.");
        return;
      }
      if (!setupKey.trim()) {
        setError("Enter the setup key (ADMIN_SETUP_KEY) to claim this site.");
        return;
      }
      setBusy(true);
      try {
        const res = await claim(code, setupKey);
        if (!res?.ok) setError(res?.error || "Could not set access code.");
      } catch {
        setError("Could not reach the server. Try again.");
      } finally {
        setBusy(false);
      }
      return;
    }

    setBusy(true);
    try {
      const res = await login(code);
      if (!res?.ok) setError(res?.error || "That access code is not correct.");
      else setCode("");
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleReset(event) {
    event.preventDefault();
    setError("");
    setResetNotice("");
    if (!resetKey.trim()) {
      setError("Enter the setup key.");
      return;
    }
    if (resetCode.length < 8) {
      setError("Use at least 8 characters for the new access code.");
      return;
    }
    setResetBusy(true);
    try {
      const res = await recoverAccess({ data: { code: resetCode, setupKey: resetKey } });
      if (!res?.ok) {
        setError(res?.error || "Could not reset access code.");
      } else {
        setRecovery(false);
        setResetKey("");
        setResetCode("");
        setCode("");
        setResetNotice("Access code reset. Sign in with your new access code below.");
      }
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setResetBusy(false);
    }
  }

  return (
    <Frame businessName={businessName}>
      <div className="mb-4 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {isSetup ? <KeyRound className="h-4 w-4 text-chile" /> : <Lock className="h-4 w-4 text-chile" />}
        {isSetup ? "First-time setup" : "Enter access code"}
      </div>

      {error && (
        <div role="alert" className="mb-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive">
          {error}
        </div>
      )}

      {resetNotice && (
        <div role="status" className="mb-4 rounded-lg border border-emerald-600/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-800">
          {resetNotice}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        {isSetup && (
          <div>
            <label htmlFor="admin-setup-key" className="mb-1 block text-xs font-medium text-foreground">
              Setup key
            </label>
            <input
              id="admin-setup-key"
              type="password"
              value={setupKey}
              onChange={(e) => setSetupKey(e.target.value)}
              placeholder="ADMIN_SETUP_KEY"
              autoComplete="off"
              className={`${inputClass} font-mono`}
            />
          </div>
        )}

        <div>
          <label htmlFor="admin-access-code" className="mb-1 block text-xs font-medium text-foreground">
            {isSetup ? "Choose an owner access code (8+ characters)" : "Access code"}
          </label>
          <input
            id="admin-access-code"
            type="password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={isSetup ? "New access code" : "Enter your access code"}
            autoComplete={isSetup ? "new-password" : "current-password"}
            className={`${inputClass} font-mono`}
          />
        </div>

        {isSetup && (
          <div>
            <label htmlFor="admin-confirm-code" className="mb-1 block text-xs font-medium text-foreground">
              Confirm access code
            </label>
            <input
              id="admin-confirm-code"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Repeat access code"
              autoComplete="new-password"
              className={`${inputClass} font-mono`}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={busy || !code}
          className="btn btn-solid mt-2 w-full justify-center disabled:opacity-50"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          {isSetup ? (busy ? "Setting up…" : "Set access code") : busy ? "Checking…" : "Unlock owner panel"}
        </button>
      </form>

      {!isSetup && (
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => {
              setRecovery((v) => !v);
              setError("");
            }}
            className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            {recovery ? "Cancel recovery" : "Lost your access code?"}
          </button>
        </div>
      )}

      {recovery && !isSetup && (
        <form onSubmit={handleReset} className="mt-4 space-y-2.5 rounded-xl border border-border bg-muted/40 p-4">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Reset the owner code using the site&rsquo;s setup key (<code>ADMIN_SETUP_KEY</code> in Vercel settings).
            All open sessions will be signed out.
          </p>
          <input
            type="password"
            value={resetKey}
            onChange={(e) => setResetKey(e.target.value)}
            placeholder="Setup key"
            aria-label="Setup key for reset"
            autoComplete="off"
            className={`${inputClass} font-mono`}
          />
          <input
            type="password"
            value={resetCode}
            onChange={(e) => setResetCode(e.target.value)}
            placeholder="New access code (8+ characters)"
            aria-label="New access code"
            autoComplete="new-password"
            className={`${inputClass} font-mono`}
          />
          <button
            type="submit"
            disabled={resetBusy || resetCode.length < 8 || !resetKey}
            className="btn btn-line w-full justify-center text-foreground disabled:opacity-50"
          >
            {resetBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {resetBusy ? "Resetting…" : "Reset access code"}
          </button>
        </form>
      )}

      <p className="mt-5 text-center text-[0.68rem] leading-relaxed text-muted-foreground">
        {isSetup
          ? "You need the site's setup key (ADMIN_SETUP_KEY) to claim it. Whoever sets this code first becomes the owner."
          : "Codes are stored as salted hashes. Sessions expire after 8 hours, and 5 wrong attempts lock sign-in for 15 minutes."}
      </p>
    </Frame>
  );
}
