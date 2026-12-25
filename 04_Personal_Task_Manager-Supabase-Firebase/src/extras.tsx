import { useEffect, useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Data, List, iso, shift, formatDate, formatTime } from './lib'
import { Icon } from "./icons"
export function ListItem({ list, active, open }: { list: List; active: boolean; open: () => void }) {
const s = useSortable({ id: 'list:' + list.id, data: { list_id: list.id, group_id: null } })
return <div ref={s.setNodeRef} style={{ transform: CSS.Translate.toString(s.transform), transition: s.transition }}
className={`item flex items-center ${active ? 'on' : ''} ${s.isOver ? 'outline-2 outline-dashed outline-(--acc)' : ''}`}>
<button className="grip mut px-2 touch-none cursor-grab" aria-label={'Reorder ' + list.name} {...s.attributes} {...s.listeners}><Icon name="grip" /></button>
<button className="flex-1 text-left py-2" onClick={open}><span className="inline-block w-3 h-3 rounded-full mr-2" style={{ background: hue(list.id) }} />{list.name}</button>
</div>
}
export const notify = (title: string, body: string, _tag: string) => window.desktop.notify(title, body)
const DAY = 864e5
// Fires while the app is running (open or in the background); missed ones show on return
export function useReminders(data: Data) {
useEffect(() => {
const busy = new Set<string>()
const fire = async (key: string, title: string, body: string, fallback: boolean) => {
if (localStorage.getItem(key) || busy.has(key)) return
busy.add(key)
try {
if ('Notification' in window && Notification.permission === 'granted') await notify(title, body, key)
else if (fallback) alert(`${title}: ${body}`)
else return
localStorage.setItem(key, '1')
} catch (e) { console.error('Notification failed', e) } finally { busy.delete(key) }
}
const check = () => data.tasks.forEach(t => {
if (t.is_completed) return
const now = Date.now()
const remind = t.reminder_at ? new Date(t.reminder_at).getTime() : 0
if (remind && remind <= now) fire(`reminded:${t.id}:${remind}`, 'Reminder', t.title, true)
if (t.due_date && t.due_time) {
const due = new Date(`${t.due_date}T${t.due_time.slice(0, 5)}`).getTime()
if (due <= now && now - due < DAY && due !== remind) fire(`due:${t.id}:${due}`, `Due at ${formatTime(t.due_time)}`, t.title, false)
}
})
check()
const timer = setInterval(check, 15000)
document.addEventListener('visibilitychange', check)
return () => { clearInterval(timer); document.removeEventListener('visibilitychange', check) }
}, [data])
}
export function NotifyButton() {
const supported = 'Notification' in window
const [state, setState] = useState(supported ? Notification.permission : 'denied')
const click = async () => {
const p = await Notification.requestPermission()
setState(p)
if (p === 'granted') notify('Notifications are on', 'You will be alerted for reminders and due times.', 'test').catch(e => alert('Could not show a notification: ' + e.message))
}
if (!supported) return <p className="mut text-sm">Notifications are not supported here.</p>
if (state === 'denied') return <p className="mut text-sm">Notifications are blocked. Allow them in your system settings.</p>
return <button className="ghost" onClick={click}>{state === 'granted' ? 'Send test notification' : 'Enable notifications'}</button>
}
export function Report({ data }: { data: Data }) {
const days = [-6, -5, -4, -3, -2, -1, 0].map(shift)
const done = data.tasks.filter(t => t.completed_at && days.includes(iso(new Date(t.completed_at))))
const count = (day: string) => done.filter(t => iso(new Date(t.completed_at!)) === day).length
const max = Math.max(1, ...days.map(count))
return <div>
<p className="mb-4">{done.length} tasks completed in the last 7 days.</p>
{days.map(d => <div key={d} className="flex gap-3 items-center mb-2">
<span className="mut w-28 shrink-0">{formatDate(d)}</span>
<div className="h-4 rounded bg-(--acc)" style={{ width: `${count(d) / max * 60}%` }} />
<span>{count(d)}</span></div>)}
<h2 className="font-semibold mt-6 mb-2">By list</h2>
{data.lists.map(l => [l, done.filter(t => t.list_id === l.id).length] as const).filter(x => x[1]).map(([l, n]) => <p key={l.id}>{l.name}: {n}</p>)}
</div>
}
export const hue = (id: string) => `hsl(${[...id].reduce((n, c) => n + c.charCodeAt(0) * 7, 0) % 360} 80% 70%)`
type Ask = { title: string; initial: string; yesNo: boolean; done: (v: string | null) => void }
let show: (a: Ask) => void
export const ask = (title: string, initial = '', yesNo = false) => new Promise<string | null>(done => show({ title, initial, yesNo, done }))
export function Dialogs() {
const [a, setA] = useState<Ask | null>(null)
show = setA
if (!a) return null
const end = (v: string | null) => { a.done(v); setA(null) }
return <dialog ref={el => { if (el && !el.open) el.showModal() }} onCancel={() => end(null)}>
<form className="flex flex-col gap-4" onSubmit={e => { e.preventDefault(); end(a.yesNo ? 'yes' : String(new FormData(e.currentTarget).get('v'))) }}>
<h2 className="text-lg font-bold">{a.title}</h2>
{!a.yesNo && <input name="v" autoFocus required defaultValue={a.initial} aria-label={a.title} />}
<div className="flex justify-end gap-3"><button type="button" className="ghost" onClick={() => end(null)}>Cancel</button><button className="btn">{a.yesNo || a.title.startsWith('Type DELETE') ? 'Delete' : 'Save'}</button></div>
</form>
</dialog>
}
