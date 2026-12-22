import React, { useEffect, useState } from "react";
import App from "./App.jsx";
import { supabase, start, watch } from "./sync";

export default function AuthGate() {
  const [userId, setUserId] = useState(undefined);
  const [ready, setReady] = useState(null);
  const [version, setVersion] = useState(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_, session) =>
      setUserId(session?.user.id ?? null)
    );
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return setReady(null);
    let stop;
    let cancelled = false;
    start(userId).then(() => {
      if (cancelled) return;
      setReady(userId);
      stop = watch(() => setVersion((v) => v + 1));
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [userId]);

  const submit = async (mode) => {
    setBusy(true);
    setMessage("");
    const { data, error } = await supabase.auth[mode]({ email, password });
    if (error) setMessage(error.message);
    else if (!data.session) setMessage("Check your email to confirm, then sign in.");
    setBusy(false);
  };

  // remounting App reloads it with the synced data
  if (userId && ready === userId) return <App key={version} />;
  if (userId === undefined || userId) return <p style={{ textAlign: "center" }}>Loading…</p>;

  return (
    <div className="app-shell" style={{ maxWidth: 380 }}>
      <form
        className="card"
        style={{ display: "grid", gap: 12 }}
        onSubmit={(e) => {
          e.preventDefault();
          submit("signInWithPassword");
        }}
      >
        <h2>Activity Tracker</h2>
        <input type="email" placeholder="Email" required value={email}
          onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password (min 6)" required minLength={6} value={password}
          onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" disabled={busy}>Sign in</button>
        <button type="button" disabled={busy}
          onClick={(e) => e.target.form.reportValidity() && submit("signUp")}>
          Create account
        </button>
        {message && <p className="muted">{message}</p>}
      </form>
    </div>
  );
}
