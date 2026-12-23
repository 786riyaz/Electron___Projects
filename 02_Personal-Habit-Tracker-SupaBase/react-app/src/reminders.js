// Desktop notifications for due tasks. Checks every 20 seconds.
import { dueAt } from "./due";

const SENT = "reminders_sent";
const MISSED_WINDOW = 24 * 60 * 60 * 1000; // also show reminders missed in the last day

function check() {
  const todos = JSON.parse(localStorage.getItem("personal-tracker-todos") || "[]");
  const sent = new Set(JSON.parse(localStorage.getItem(SENT) || "[]"));
  const now = Date.now();
  let changed = false;
  for (const t of todos) {
    if (t.completed || !t.due) continue;
    const late = now - dueAt(t);
    const id = `${t.id}|${t.due}|${t.dueTime || ""}`;
    if (late < 0 || late > MISSED_WINDOW || sent.has(id)) continue;
    new Notification("⏰ Task Reminder", { body: t.task }).onclick = () => window.desktop?.show();
    sent.add(id);
    changed = true;
  }
  if (changed) localStorage.setItem(SENT, JSON.stringify([...sent].slice(-500)));
}

export function startReminders() {
  check();
  setInterval(check, 20000);
}
