import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { callAdmin, readToken, SIGNED_OUT_EVENT, writeToken } from "@/lib/db-client";

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState("checking"); // checking | setup | locked | unlocked | error
  const [name, setName] = useState("Owner");
  const [businessName, setBusinessName] = useState("Tacos Y Mas");
  const [expiresAt, setExpiresAt] = useState(null);
  const [loadError, setLoadError] = useState("");

  const check = useCallback(async () => {
    setStatus("checking");
    setLoadError("");
    try {
      const token = readToken();
      if (token) {
        const res = await callAdmin("session");
        if (res?.ok) {
          setName(res.name || "Owner");
          setBusinessName(res.businessName || "Tacos Y Mas");
          setExpiresAt(res.expiresAt || null);
          setStatus("unlocked");
          return;
        }
        writeToken(null);
      }
      const res = await callAdmin("status");
      if (!res?.ok) {
        setLoadError(res?.error || "Could not check owner panel status.");
        setStatus("error");
        return;
      }
      setBusinessName(res.businessName || "Tacos Y Mas");
      setStatus(res.claimed ? "locked" : "setup");
    } catch {
      setLoadError("The owner panel could not reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    check();
    const onSignedOut = () => {
      queryClient.clear();
      setStatus("locked");
    };
    window.addEventListener(SIGNED_OUT_EVENT, onSignedOut);
    return () => window.removeEventListener(SIGNED_OUT_EVENT, onSignedOut);
  }, [check, queryClient]);

  const startSession = useCallback((res) => {
    writeToken(res.token);
    setName(res.name || "Owner");
    setExpiresAt(res.expiresAt || null);
    setStatus("unlocked");
  }, []);

  const login = useCallback(
    async (code) => {
      const res = await callAdmin("login", { code });
      if (res?.ok) startSession(res);
      else if (res?.code === "NEEDS_SETUP") setStatus("setup");
      return res;
    },
    [startSession],
  );

  const claim = useCallback(
    async (code, setupKey) => {
      const res = await callAdmin("claim", { code, setupKey });
      if (res?.ok) startSession(res);
      return res;
    },
    [startSession],
  );

  const logout = useCallback(async () => {
    const hadToken = Boolean(readToken());
    if (hadToken) await callAdmin("logout").catch(() => null);
    writeToken(null);
    queryClient.clear();
    setStatus("locked");
  }, [queryClient]);

  const changeCode = useCallback((currentCode, newCode) => callAdmin("changeCode", { currentCode, newCode }), []);

  const value = useMemo(
    () => ({ status, name, businessName, expiresAt, loadError, login, claim, logout, changeCode, retry: check }),
    [status, name, businessName, expiresAt, loadError, login, claim, logout, changeCode, check],
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within <AdminProvider>");
  return ctx;
}
