// Keeps localStorage (offline cache) in step with the Supabase "user_data" table.
import { createClient } from "@supabase/supabase-js";
import { merge3, same, updateRow } from "./cloud";

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

const KEYS = ["activities", "activity_history", "activity_meta", "personal-tracker-todos"];
const DIRTY = "sync_dirty"; // changes not yet uploaded
const OWNER = "sync_owner";
const device = crypto.randomUUID();
let userId = null;
let queue = Promise.resolve();

// jsonb reorders object keys, so compare with sorted keys
const canon = (v) =>
  JSON.stringify(v, (_, x) =>
    x && typeof x === "object" && !Array.isArray(x)
      ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => a.localeCompare(b)))
      : x
  );
const dirty = () => new Set(JSON.parse(localStorage.getItem(DIRTY) || "[]"));
const setDirty = (s) => localStorage.setItem(DIRTY, JSON.stringify([...s]));
const mark = (key) => setDirty(dirty().add(key));
const enqueue = (fn) => (queue = queue.then(fn, fn));

function clearLocal() {
  [...KEYS, ...KEYS.map((k) => "base_" + k), DIRTY, OWNER].forEach((k) => localStorage.removeItem(k));
}

const BASE = "base_"; // last cloud value this device saw
const listeners = new Set();

async function upload() {
  let changed = false;
  for (const key of dirty()) {
    const raw = localStorage.getItem(key);
    if (raw === null) continue;
    const mine = JSON.parse(raw);
    const base = JSON.parse(localStorage.getItem(BASE + key) || "null");
    let value;
    try {
      value = await updateRow(supabase, { userId, key, device }, (cloud) =>
        cloud === null || base === null ? mine : merge3(base, mine, cloud));
    } catch (e) {
      console.error("Upload failed:", e.message);
      break;
    }
    if (localStorage.getItem(key) !== raw) {
      localStorage.setItem(BASE + key, raw); // edited meanwhile: next pass merges again
      continue;
    }
    if (!same(value, mine)) changed = true;
    localStorage.setItem(key, JSON.stringify(value));
    localStorage.setItem(BASE + key, JSON.stringify(value));
    const s = dirty();
    s.delete(key);
    setDirty(s);
  }
  return changed;
}

const push = async () => (await upload()) && listeners.forEach((fn) => fn());

export const flush = () => enqueue(push);

// Use instead of localStorage.setItem
export function save(key, value) {
  const old = localStorage.getItem(key);
  if (old !== null && canon(JSON.parse(old)) === canon(value)) return;
  localStorage.setItem(key, JSON.stringify(value));
  mark(key);
  flush();
}

// Returns true if cloud data changed the local copy
export const pull = () =>
  enqueue(async () => {
    const merged = await upload();
    const { data, error } = await supabase.from("user_data").select("key, value");
    if (error) {
      console.error("Download failed:", error.message);
      return merged;
    }
    let changed = merged;
    const pending = dirty();
    for (const { key, value } of data) {
      if (pending.has(key)) continue;
      localStorage.setItem(BASE + key, JSON.stringify(value));
      const old = localStorage.getItem(key);
      if (old !== null && canon(JSON.parse(old)) === canon(value)) continue;
      localStorage.setItem(key, JSON.stringify(value));
      changed = true;
    }
    // first sign-in: upload data that exists only on this PC
    const remote = new Set(data.map((r) => r.key));
    KEYS.filter((k) => !remote.has(k) && localStorage.getItem(k) !== null).forEach(mark);
    await upload();
    return changed;
  });

export async function start(id) {
  const owner = localStorage.getItem(OWNER);
  if (owner && owner !== id) clearLocal();
  localStorage.setItem(OWNER, id);
  userId = id;
  await pull();
}

export function watch(onChange) {
  listeners.add(onChange);
  const refresh = async () => (await pull()) && onChange();
  const channel = supabase
    .channel("user_data")
    .on("postgres_changes", { event: "*", schema: "public", table: "user_data" }, (p) => {
      if (p.new?.device !== device) refresh();
    })
    .subscribe();
  window.addEventListener("focus", refresh);
  window.addEventListener("online", refresh);
  return () => {
    listeners.delete(onChange);
    supabase.removeChannel(channel);
    window.removeEventListener("focus", refresh);
    window.removeEventListener("online", refresh);
  };
}

export async function signOut() {
  await flush();
  if (dirty().size && !window.confirm("Some changes are not synced and will be lost. Sign out?"))
    return;
  await supabase.auth.signOut({ scope: "local" });
  clearLocal();
}
