import { useRef, useState } from 'react'
import { Data, Task, iso, shift, formatDate, formatTime, weekday } from './lib'
import { Store } from './data'
export function DateChips({ value, set }: { value: string; set: (v: string) => void }) {
const chips = [['Today', iso()], ['Tomorrow', shift(1)], ['Sunday', shift(7 - new Date().getDay())]]
return <>{chips.map(([name, d]) => <button type="button" key={name} aria-pressed={value === d} className={value === d ? 'btn sm' : 'ghost sm'} onClick={() => set(value === d ? '' : d)}>{name}</button>)}</>
}
export function Calendar({ tasks, open }: { tasks: Task[]; open: (id: string) => void }) {
const [mode, setMode] = useState<'week' | 'month'>('month'), [step, setStep] = useState(0)
const [picked, setPicked] = useState(iso())
const touch = useRef<[number, number]>([0, 0])
const now = new Date(), y = now.getFullYear(), m = now.getMonth()
const first = mode === 'week' ? new Date(y, m, now.getDate() - (now.getDay() + 6) % 7 + step * 7) : new Date(y, m + step, 1)
const lead = mode === 'week' ? 0 : (first.getDay() + 6) % 7
const count = mode === 'week' ? 7 : Math.ceil((lead + new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()) / 7) * 7
const days = Array.from({ length: count }, (_, i) => iso(new Date(first.getFullYear(), first.getMonth(), first.getDate() - lead + i)))
const on = (d: string) => tasks.filter(t => t.due_date === d).sort((a, b) => (a.due_time ?? '99').localeCompare(b.due_time ?? '99'))
const go = (n: number) => { const s = n ? step + n : 0; setStep(s); setPicked(n ? iso(mode === 'week' ? new Date(y, m, now.getDate() + s * 7) : new Date(y, m + s, 1)) : iso()) }
const event = (t: Task) => <button key={t.id} className={`event ${t.is_completed ? 'is-done' : ''}`} onClick={() => open(t.id)}>
{t.due_time && <small>{formatTime(t.due_time)}</small>}<span>{t.title}</span></button>
return <div className="cal">
<div className="cal-bar">
<b>{mode === 'month' ? first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : `${formatDate(days[0])} to ${formatDate(days[6])}`}</b>
<div className="seg">{(['week', 'month'] as const).map(v => <button key={v} aria-pressed={mode === v} onClick={() => { setMode(v); setStep(0); setPicked(iso()) }}>{v === 'week' ? 'Week' : 'Month'}</button>)}</div>
<div className="seg"><button aria-label="Previous" onClick={() => go(-1)}>‹</button><button onClick={() => go(0)}>Today</button><button aria-label="Next" onClick={() => go(1)}>›</button></div>
</div>
<div className="cal-body" data-mode={mode} onTouchStart={e => { touch.current = [e.touches[0].clientX, e.touches[0].clientY] }} onTouchEnd={e => {
const dx = e.changedTouches[0].clientX - touch.current[0], dy = e.changedTouches[0].clientY - touch.current[1]
if (Math.abs(dx) > 60 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(dx < 0 ? 1 : -1)
}}>
{mode === 'week' ? <div className="week">{days.map(d => <section key={d} className={d === iso() ? 'today' : ''}>
<h3>{weekday(d)} <span>{formatDate(d)}</span></h3>
<div>{on(d).map(event)}{!on(d).length && <p className="mut">No tasks</p>}</div>
</section>)}</div>
: <>
<div className="month">
{days.slice(0, 7).map(d => <div key={d} className="dow">{weekday(d)}</div>)}
{days.map(d => { const list = on(d); return <div key={d} onClick={() => setPicked(d)} className={`day ${d === iso() ? 'today' : ''} ${d === picked ? 'picked' : ''} ${+d.slice(5, 7) !== first.getMonth() + 1 ? 'outside' : ''}`}>
<button className="num" aria-label={`${formatDate(d)}, ${list.length} tasks`} aria-pressed={d === picked} onClick={() => setPicked(d)}>{+d.slice(8)}</button>
<div className="titles">{list.slice(0, 2).map(event)}{list.length > 2 && <button className="more" onClick={() => setPicked(d)}>+{list.length - 2} more</button>}</div>
<div className="dots">{list.slice(0, 3).map(t => <i key={t.id} />)}</div>
</div> })}
</div>
<section className="agenda"><h2>{weekday(picked, true)}, {formatDate(picked)}</h2>{on(picked).map(event)}{!on(picked).length && <p className="mut">Nothing due on this day.</p>}</section>
</>}
</div>
</div>
}
export function Trash({ store }: { store: Store }) {
const { lists, task_groups, tasks } = store.all
const live = new Set(store.data.lists.map(l => l.id))
const items = [
...lists.filter(x => x.deleted_at).map(x => ({ t: 'lists' as const, kind: 'List', name: x.name, x })),
...task_groups.filter(x => x.deleted_at && live.has(x.list_id)).map(x => ({ t: 'task_groups' as const, kind: 'Group', name: x.name, x })),
...tasks.filter(x => x.deleted_at && live.has(x.list_id)).map(x => ({ t: 'tasks' as const, kind: 'Task', name: x.title, x })),
].sort((a, b) => b.x.deleted_at!.localeCompare(a.x.deleted_at!))
return <div>
<p className="mut mb-3">Items are removed for good after 7 days. Restore a list to get back what was in it.</p>
{!items.length && <p>Trash is empty.</p>}
{items.map(({ t, kind, name, x }) => <div key={x.id} className="box flex gap-3 items-start mb-2">
<div className="flex-1 min-w-0 whitespace-pre-wrap break-words">{name}<div className="mut text-xs">{kind}, deleted {formatDate(iso(new Date(x.deleted_at!)))}</div></div>
<button className="btn sm" onClick={() => store.edit(t, x.id, { deleted_at: null })}>Restore</button>
</div>)}
</div>
}
export function Backup({ store, uid }: { store: Store; uid: string }) {
const save = () => {
const a = document.createElement('a')
a.href = URL.createObjectURL(new Blob([JSON.stringify(store.data, null, 2)], { type: 'application/json' }))
a.download = `personal-task-manager-backup-${formatDate(iso())}.json`
a.click()
setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
// adds what is missing and brings back trashed items; never overwrites live ones
const load = async (file?: File) => {
if (!file) return
try {
const d: Data = JSON.parse(await file.text())
const names = ['lists', 'task_groups', 'tasks', 'subtasks'] as const
if (!names.every(n => Array.isArray(d[n]))) throw new Error('This is not a task backup.')
if (d.lists.some(l => l.user_id && l.user_id !== uid)) throw new Error('This backup belongs to another account.')
let n = 0
names.forEach(t => {
const have = new Set<string>(store.data[t].map(r => r.id))
d[t].filter(r => !have.has(r.id)).forEach(r => { store.add(t, { ...r, ...(t !== 'subtasks' && { deleted_at: null }) }); n++ })
})
alert(`Imported ${n} item(s).`)
} catch (e) { alert('Import failed: ' + (e as Error).message) }
}
return <>
<button className="ghost mb-1" onClick={save}>Export backup</button>
<label className="ghost mb-1 text-center cursor-pointer">Import backup<input type="file" accept=".json" hidden onChange={e => { load(e.target.files?.[0]); e.target.value = '' }} /></label>
</>
}
