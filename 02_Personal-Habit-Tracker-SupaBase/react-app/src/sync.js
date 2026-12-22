// Keeps localStorage (offline cache) in step with the Supabase "user_data" table.
import { createClient } from "@supabase/supabase-js";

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
  [...KEYS, DIRTY, OWNER].forEach((k) => localStorage.removeItem(k));
}

async function upload() {
  for (const key of dirty()) {
    const raw = localStorage.getItem(key);
    if (raw === null) continue;
    const { error } = await supabase.from("user_data").upsert({
      user_id: userId,
      key,
      value: JSON.parse(raw),
      device,
      updated_at: new Date().toISOString(),
    });
    if (error) return console.error("Upload failed:", error.message);
    if (localStorage.getItem(key) === raw) {
      const s = dirty();
      s.delete(key);
      setDirty(s);
    }
  }
}

export const flush = () => enqueue(upload);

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
    await upload();
    const { data, error } = await supabase.from("user_data").select("key, value");
    if (error) {
      console.error("Download failed:", error.message);
      return false;
    }
    let changed = false;
    const pending = dirty();
    for (const { key, value } of data) {
      if (pending.has(key)) continue;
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
