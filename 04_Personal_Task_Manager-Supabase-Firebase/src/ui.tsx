import { useState, KeyboardEvent, CSSProperties } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { Task, percent, iso, friendlyDate, formatTime } from './lib'
import { Store } from './data'
import { DateField, TimeField } from './fields'
import { Icon } from './icons'
export const submitKey = (fn: () => void) => (e: KeyboardEvent) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); fn() } }
export function Composer({ onSave, placeholder }: { onSave: (text: string) => void; placeholder: string }) {
const [text, setText] = useState('')
const save = () => { if (text.trim()) { onSave(text.trim()); setText('') } }
return <div className="flex gap-2 items-end">
<textarea className="flex-1" rows={Math.min(6, text.split('\n').length)} value={text} placeholder={placeholder} onChange={e => setText(e.target.value)} onKeyDown={submitKey(save)} />
<button className="btn" onClick={save}><Icon name="plus" /> Add</button>
</div>
}
export function Zone({ id, data, children, className = '' }: any) {
const { setNodeRef, isOver } = useDroppable({ id, data })
return <div ref={setNodeRef} className={`${className} rounded-lg ${isOver ? 'outline-2 outline-dashed outline-(--acc)' : ''}`}>{children}</div>
}
export function Row({ task, store, open, showList }: { task: Task; store: Store; open: () => void; showList: boolean }) {
const s = useSortable({ id: task.id, data: { task } })
const today = iso()
const time = task.due_time?.slice(0, 5)
const late = !!task.due_date && !task.is_completed && (task.due_date < today || (task.due_date === today && !!time && time < new Date().toTimeString().slice(0, 5)))
const due = task.due_date && `${late ? 'Overdue: ' : ''}${friendlyDate(task.due_date)}${time ? ', ' + formatTime(time) : ''}`
const pct = task.is_completed ? 0 : percent(task)
const info = [showList && store.data.lists.find(l => l.id === task.list_id)?.name, due, task.repeat_rule].filter(Boolean)
return <div ref={s.setNodeRef} style={{ transform: CSS.Translate.toString(s.transform), transition: s.transition, opacity: s.isDragging ? .5 : 1 }}
className={`task flex gap-2.5 items-start p-2.5 ${task.is_current ? 'now' : ''}`}>
<button className="mut touch-none cursor-grab" aria-label="Drag task" {...s.attributes} {...s.listeners}><Icon name="grip" /></button>
{pct ? <button className="pie mt-0.5" style={{ '--p': `${pct}%` } as CSSProperties} onClick={() => store.toggle(task)} aria-label={`Complete (${pct}% done)`} title="Mark complete" />
: <input type="checkbox" className="check mt-0.5" checked={task.is_completed} onChange={() => store.toggle(task)} aria-label="Complete" />}
<button className="flex-1 text-left min-w-0" onClick={open}>
<div className={`whitespace-pre-wrap break-words ${task.is_completed ? 'line-through mut' : ''}`}>{task.title}</div>
{task.is_current && <div className="text-xs text-(--now)">Working on now</div>}
{(pct > 0 || info.length > 0) && <div className="flex flex-wrap gap-1.5 mt-1.5">{pct > 0 && <span className="chip">{pct}%</span>}{info.map(x => <span key={String(x)} className={`chip ${late && x === due ? 'late' : ''}`}>{x}</span>)}</div>}
</button>
<button className={`icon-btn star ${task.is_important ? 'on' : ''}`} aria-label="Important" aria-pressed={task.is_important} onClick={() => store.edit('tasks', task.id, { is_important: !task.is_important })}><Icon name="star" /></button>
</div>
}
export function Detail({ task, store, close, onDelete }: { task: Task; store: Store; close: () => void; onDelete: () => void }) {
const [title, setTitle] = useState(task.title)
const [sub, setSub] = useState('')
const set = (p: Partial<Task>) => store.edit('tasks', task.id, p)
const saveTitle = () => { if (title.trim() && title !== task.title) set({ title: title.trim() }) }
const inDay = task.my_day_date === iso()
const home = store.data.lists.find(l => l.is_my_day)?.id === task.list_id
const local = task.reminder_at ? new Date(new Date(task.reminder_at).getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16) : ''
const current = () => {
store.data.tasks.filter(t => t.is_current && t.id !== task.id).forEach(t => store.edit('tasks', t.id, { is_current: false }))
set({ is_current: !task.is_current, my_day_date: iso() })
}
const rDate = local.slice(0, 10), rTime = local.slice(11, 16)
const remind = (d: string, t: string) => { if ('Notification' in window) Notification.requestPermission(); set({ reminder_at: d ? new Date(`${d}T${t || '09:00'}`).toISOString() : null }) }
const done = () => { saveTitle(); close() }
const [drag, setDrag] = useState<number | null>(null) // slider value until released, so one change is saved
const progress = drag ?? percent(task)
const saveProgress = () => {
if (drag === null) return
setDrag(null)
if (drag === 100) store.toggle(task)
else set(drag ? { progress_done: drag, progress_total: 100 } : { progress_done: null, progress_total: null })
}
return <>
<button className="scrim scrim-detail" aria-label="Close task" onClick={done} />
<aside className="panel">
<div className="panel-head"><h2>Task details</h2><button className="btn" onClick={done}>Done</button></div>
<textarea rows={5} value={title} onChange={e => setTitle(e.target.value)} onBlur={saveTitle} onKeyDown={submitKey(saveTitle)} />
{!home && <button className="btn" onClick={() => set(inDay ? { my_day_date: null, is_current: false } : { my_day_date: iso() })}>{inDay ? 'Remove from My Day' : 'Add to My Day'}</button>}
<label className="mut">List <select value={task.list_id} onChange={e => set({ list_id: e.target.value, group_id: null })}>{store.data.lists.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
{!task.is_completed && <button className="btn" onClick={current}>{task.is_current ? 'Stop working on this' : 'Work on this now'}</button>}
{!task.is_completed && <div>
<div className="flex justify-between"><span className="mut">Progress</span><b>{progress}%</b></div>
<input type="range" className="progress" min={0} max={100} step={10} value={progress} aria-label="Progress" onChange={e => setDrag(+e.target.value)} onPointerUp={saveProgress} onKeyUp={saveProgress} onBlur={saveProgress} />
</div>}
<div className="row"><span>Due date</span><DateField label="Due date" value={task.due_date ?? ''} onChange={v => set({ due_date: v || null, ...(!v && { due_time: null }) })} /></div>
<div className="row"><span>Time</span><TimeField label="Due time" value={task.due_time?.slice(0, 5) ?? ''} onChange={v => set({ due_time: v || null, due_date: task.due_date ?? iso() })} /></div>
<div className="row"><span>Remind me</span><div className="stack"><DateField label="Reminder date" value={rDate} onChange={v => remind(v, rTime)} /><TimeField label="Reminder time" value={rTime} onChange={v => remind(rDate || (v && iso()), v)} /></div></div>
<label className="mut">Repeat <select value={task.repeat_rule ?? ''} onChange={e => set({ repeat_rule: (e.target.value || null) as Task['repeat_rule'] })}>
<option value="">Never</option><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option></select></label>
<h3 className="font-semibold">Subtasks</h3>
{store.data.subtasks.filter(s => s.task_id === task.id).map(s => <div key={s.id} className="flex gap-2">
<input type="checkbox" className="check" checked={s.is_completed} onChange={() => store.edit('subtasks', s.id, { is_completed: !s.is_completed })} />
<span className={`flex-1 ${s.is_completed ? 'line-through mut' : ''}`}>{s.title}</span>
<button className="ghost sm" onClick={() => store.remove('subtasks', s.id)}>Remove</button></div>)}
<input value={sub} placeholder="Add a subtask and press Enter" onChange={e => setSub(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && sub.trim()) { store.add('subtasks', { task_id: task.id, title: sub.trim(), is_completed: false }); setSub('') } }} />
<button className="danger" onClick={onDelete}>Delete task</button>
</aside>
</>
}
