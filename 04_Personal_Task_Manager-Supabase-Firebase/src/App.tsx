import { PasswordField } from './fields'
import logo from '../assets/icon.png'
import { useEffect, useState } from 'react'
import { DndContext, DragEndEvent, PointerSensor, KeyboardSensor, useSensor, useSensors, pointerWithin } from '@dnd-kit/core'
import { SortableContext, arrayMove, verticalListSortingStrategy, rectSortingStrategy, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { sb, Task, iso, shift, formatDate, weekday } from './lib'
import { useData } from './data'
import { Composer, Detail, Row, Zone } from './ui'
import { ListItem, Report, useReminders, NotifyButton, Dialogs, ask, hue } from './extras'
import { Calendar, Trash, Backup, DateChips } from './features'
import { DateField, TimeField } from './fields'
import { Icon } from './icons'
const AUTH_LINK = 'taskmanager://auth'
export function Login() {
const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [msg, setMsg] = useState('')
const go = async (signup: boolean) => {
const { data, error } = signup ? await sb.auth.signUp({ email, password, options: { emailRedirectTo: AUTH_LINK } }) : await sb.auth.signInWithPassword({ email, password })
setMsg(error ? error.message : signup && !data.session ? 'Check your email to confirm your account.' : '')
}
return <form className="hero w-[min(92vw,22rem)] mx-auto mt-20 flex flex-col gap-3" onSubmit={e => { e.preventDefault(); go(false) }}>
<img src={logo} alt="" className="w-16 h-16 rounded-2xl" /><h1 className="text-2xl font-extrabold">Personal Task Manager</h1><p className="mut mb-2">Plan your day, one task at a time.</p>
<input type="email" required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
<PasswordField required minLength={6} placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
<button className="btn">Log in</button>
<button type="button" className="ghost" onClick={e => { if (e.currentTarget.form!.reportValidity()) go(true) }}>Sign up</button>
<button type="button" className="mut underline" onClick={async () => {
if (!email) return setMsg('Enter your email above first.')
const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: AUTH_LINK })
setMsg(error ? error.message : 'If an account exists for this email, a reset link is on its way.')
}}>Forgot password?</button>
<p role="alert">{msg}</p>
</form>
}
export default function Main({ uid }: { uid: string }) {
const store = useData(uid)
useReminders(store.data)
const [date, setDate] = useState(''), [time, setTime] = useState('')
const [more, setMore] = useState(false)
const { lists, task_groups, tasks } = store.data
const [view, setView] = useState('myday')
const [search, setSearch] = useState(''), [openId, setOpenId] = useState<string | null>(null)
const [closed, setClosed] = useState<Record<string, boolean>>({})
const [undo, setUndo] = useState<null | (() => void)>(null)
const [today, setToday] = useState(iso())
const [target, setTarget] = useState(''), [group, setGroup] = useState('')
const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark')
useEffect(() => { document.documentElement.dataset.theme = theme; document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'dark' ? '#0f171c' : '#f2f5f6'); localStorage.setItem('theme', theme); window.desktop.theme(theme) }, [theme])
useEffect(() => { const t = setInterval(() => setToday(iso()), 30000); return () => clearInterval(t) }, [])
useEffect(() => { if (!undo) return; const t = setTimeout(() => setUndo(null), 8000); return () => clearTimeout(t) }, [undo])
const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }))
const home = lists.find(l => l.is_my_day), others = lists.filter(l => !l.is_my_day)
const list = view === 'myday' ? home : lists.find(l => l.id === view)
const smart: Record<string, [string, (t: Task) => boolean]> = {
myday: ['My Day', t => t.my_day_date === today], report: ['Weekly report', () => false], calendar: ['Calendar', () => false], trash: ['Trash', () => false], important: ['Important', t => t.is_important],
planned: ['Planned', t => !!t.due_date], search: ['Search', t => !!search && t.title.toLowerCase().includes(search.toLowerCase())],
}
const shown = tasks.filter(view === 'myday' ? t => t.list_id === home?.id || t.my_day_date === today : list ? t => t.list_id === list.id : smart[view]?.[1] ?? (() => false)).sort((a, b) =>
view === 'myday' ? +b.is_current - +a.is_current || a.position - b.position
: view === 'planned' ? (a.due_date! + (a.due_time ?? '')).localeCompare(b.due_date! + (b.due_time ?? '')) : a.position - b.position)
const active = shown.filter(t => !t.is_completed), done = shown.filter(t => t.is_completed)
const groups = task_groups.filter(g => g.list_id === list?.id)
const suggestions = view === 'myday' ? tasks.filter(t => !t.is_completed && t.my_day_date !== today && t.list_id !== home?.id && (t.my_day_date === shift(-1) || t.due_date === today)) : []
const open = tasks.find(t => t.id === openId)
const doneToday = done.filter(t => t.completed_at && iso(new Date(t.completed_at)) === today).length
const total = active.length + doneToday
const accent = view === 'myday' ? '#ffc857' : view === 'important' ? '#ff8fab' : view === 'planned' ? '#5eead4' : lists.some(l => l.id === view) ? hue(view) : '#a78bfa'
function dragEnd({ active: a, over }: DragEndEvent) {
const task = tasks.find(t => t.id === a.id), to = over?.data.current as any
const from = String(a.id), dest = String(over?.id)
if (from.startsWith('list:')) {
const i = others.findIndex(l => 'list:' + l.id === from), j = others.findIndex(l => 'list:' + l.id === dest)
if (i < 0 || j < 0 || i === j) return
arrayMove(others, i, j).forEach((l, n) => { if (l.position !== n) store.edit('lists', l.id, { position: n }) })
return
}
if (!task || !to || a.id === over!.id) return
const other: Task | undefined = to.task
if (other && (!list || (view === 'myday' && other.list_id !== home?.id))) return
const list_id = other?.list_id ?? to.list_id, group_id = other ? other.group_id : to.group_id
let position = Date.now()
if (other) {
const rows = tasks.filter(t => t.list_id === list_id && t.group_id === group_id && t.id !== task.id).sort((x, y) => x.position - y.position)
let i = rows.findIndex(t => t.id === other.id)
if (task.group_id === group_id && task.position < other.position) i++
const prev = rows[i - 1]?.position, next = rows[i]?.position
position = prev == null ? next - 1000 : next == null ? prev + 1000 : (prev + next) / 2
} else if (task.list_id === list_id && task.group_id === group_id) return
store.edit('tasks', task.id, { list_id, group_id, position })
}
const addTask = (title: string) => {
const list_id = list?.id ?? (lists.some(l => l.id === target) ? target : home?.id)
if (!list_id) return alert('Create a list first.')
store.newTask({ title, list_id, group_id: groups.some(g => g.id === group) ? group : null,
my_day_date: view === 'myday' ? today : null, is_important: view === 'important', due_date: date || (time || view === 'planned' ? today : null), due_time: time || null })
setDate(''); setTime('')
}
const remove = (t: Task) => { store.remove('tasks', t.id); setUndo(() => () => store.edit('tasks', t.id, { deleted_at: null })); setOpenId(null) }
const rename = (t: 'lists' | 'task_groups', id: string, old: string) => ask('Rename', old).then(v => { if (v?.trim()) store.edit(t, id, { name: v.trim() }) })
useEffect(() => {
const keys = (e: KeyboardEvent) => {
if (e.key === 'Escape') return setOpenId(null)
if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest('input,textarea,select')) return
const views: Record<string, string> = { '1': 'myday', '2': 'important', '3': 'planned', r: 'report' }
if (views[e.key]) setView(views[e.key])
else if (e.key === 't') setTheme(v => v === 'dark' ? 'light' : 'dark')
else if (e.key === 'n') { e.preventDefault(); document.querySelector('textarea')?.focus() }
else if (e.key === '/') { e.preventDefault(); document.querySelector<HTMLInputElement>('#search')?.focus() }
}
addEventListener('keydown', keys)
return () => removeEventListener('keydown', keys)
}, [])
const newList = () => ask('New list').then(v => { if (v?.trim()) setView(store.add('lists', { name: v.trim() })) })
const rows = (items: Task[]) => <SortableContext items={items.map(t => t.id)} strategy={rectSortingStrategy}>
<div className="tasks">{items.map(t => <Row key={t.id} task={t} store={store} showList={t.list_id !== list?.id} open={() => setOpenId(t.id)} />)}</div></SortableContext>
const nav = (id: string) => `item nav ${view === id ? 'on' : ''}`
if (store.loading) return <p className="p-6">Loading your tasks…</p>
if (store.error) return <p className="p-6">Could not load tasks: {store.error.message}. Check that supabase/schema.sql has been run.</p>
return <DndContext sensors={sensors} collisionDetection={args => pointerWithin({ ...args, droppableContainers: args.droppableContainers.filter(c => !String(args.active.id).startsWith('list:') || String(c.id).startsWith('list:')) })} onDragEnd={dragEnd}>
<div className="shell" style={{ '--acc': accent } as React.CSSProperties}>
<nav className="side">
<h2 className="brand flex items-center gap-2 !text-base whitespace-nowrap"><img src={logo} alt="" className="w-7 h-7 rounded-lg" />Personal Task Manager</h2>
<input id="search" type="search" placeholder="Search tasks" value={search} onChange={e => { setSearch(e.target.value); setView('search') }} />
<Zone id="myday" data={{ list_id: home?.id, group_id: null }}><button className={nav('myday')} onClick={() => setView('myday')}><Icon name="sun" /> My Day</button></Zone>
{['important', 'planned', 'calendar', 'report', 'trash'].map(k => <button key={k} className={nav(k)} onClick={() => setView(k)}><Icon name={k} /> {smart[k][0]}</button>)}
<h3 className="side-title">My lists</h3>
<SortableContext items={others.map(l => 'list:' + l.id)} strategy={verticalListSortingStrategy}>
{others.map(l => <ListItem key={l.id} list={l} active={view === l.id} open={() => setView(l.id)} />)}</SortableContext>
<button className="ghost" onClick={newList}><Icon name="plus" /> New list</button>
{!others.length && <button className="btn" onClick={() => ['Work', 'Personal', 'Grocery', 'Learning', 'Entertainment'].forEach((name, i) => store.add('lists', { name, position: i }))}>Add default lists</button>}
<div className="side-foot">
<NotifyButton />
<button className="ghost" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /> {theme === 'dark' ? 'Light mode' : 'Dark mode'}</button>
<button className="ghost" onClick={() => sb.auth.signOut()}>Log out</button>
<details><summary>Backup and cleanup</summary>
<Backup store={store} uid={uid} />
<button className="danger" onClick={() => ask('Delete completed tasks from all lists?', '', true).then(v => { if (v) { store.wipeDone(); setOpenId(null); setUndo(null) } })}>Delete completed</button>
<button className="danger mt-1" onClick={() => ask('Type DELETE to remove every task in all lists').then(v => { if (v?.trim() === 'DELETE') { store.wipe(); setOpenId(null); setUndo(null) } })}>Delete all tasks</button>
<button className="danger mt-1" onClick={() => ask('Type DELETE to remove all tasks, groups and lists').then(v => { if (v?.trim() === 'DELETE') { store.wipeData(); setView('myday'); setOpenId(null); setUndo(null) } })}>Delete all data</button>
</details>
</div>
</nav>
<main>
<header className="top">
<div className="top-title">
<h1>{list?.name ?? smart[view]?.[0]}</h1>
{list && <div className="actions">
<button className="ghost" onClick={() => ask('New group').then(v => { if (v?.trim()) store.add('task_groups', { name: v.trim(), list_id: list.id }) })}>+ Group</button>
{!list.is_my_day && <><button className="ghost" onClick={() => rename('lists', list.id, list.name)}>Rename</button>
<button className="danger" onClick={() => ask('Move this list and its tasks to Trash?', '', true).then(v => { if (v) { store.remove('lists', list.id); setView('myday') } })}>Delete</button></>}
</div>}
</div>
{view === 'myday' && <>
<p className="mut">{weekday(today, true)}, {formatDate(today)}. {total ? `${doneToday} of ${total} done today.` : 'Nothing planned yet.'}</p>
<div className="bar"><i style={{ width: `${total ? doneToday / total * 100 : 0}%` }} /></div>
</>}
</header>
{view === 'report' && <Report data={store.data} />}
{view === 'calendar' && <Calendar tasks={tasks} open={setOpenId} />}
{view === 'trash' && <Trash store={store} />}
{!['search', 'report', 'calendar', 'trash'].includes(view) && <div className="box composer">
<Composer onSave={addTask} placeholder="Add a task" />
<button type="button" className="toggle" aria-expanded={more} onClick={() => setMore(!more)}><Icon name="planned" /> {date || time ? 'Schedule set' : 'Set date and time'}</button>
{(more || date || time) && <div className="schedule">
<DateChips value={date} set={setDate} />
<DateField label="Due date" value={date} onChange={setDate} />
<TimeField label="Due time" value={time} onChange={setTime} />
</div>}
{((!list && lists.length > 0) || groups.length > 0) && <div className="schedule">
{!list && lists.length > 0 && <select value={target} onChange={e => setTarget(e.target.value)} aria-label="List">{lists.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}</select>}
{groups.length > 0 && <select value={group} onChange={e => setGroup(e.target.value)} aria-label="Group"><option value="">No group</option>{groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}</select>}
</div>}
</div>}
{list ? <>
<Zone id="none" data={{ list_id: list.id, group_id: null }} className={groups.length ? 'min-h-2' : ''}>{rows(active.filter(t => !t.group_id && t.list_id === list.id))}</Zone>
<div className="groups">{groups.map(g => {
const all = shown.filter(t => t.group_id === g.id)
return <Zone key={g.id} id={'g:' + g.id} data={{ list_id: list.id, group_id: g.id }} className="box">
<div className="bar mb-3"><i style={{ width: `${all.length ? all.filter(t => t.is_completed).length / all.length * 100 : 0}%` }} /></div>
<div className="flex gap-3 mb-2">
<button className="flex-1 text-left font-semibold" onClick={() => setClosed({ ...closed, [g.id]: !closed[g.id] })}>{closed[g.id] ? '▸' : '▾'} <span className="group-name">{g.name}</span> <span className="mut font-normal">{all.filter(t => t.is_completed).length}/{all.length} done</span></button>
<button className="ghost sm" onClick={() => rename('task_groups', g.id, g.name)}>Rename</button>
<button className="danger sm" onClick={() => ask('Delete group? Its tasks stay in the list.', '', true).then(v => { if (v) store.remove('task_groups', g.id) })}>Delete</button>
</div>
{!closed[g.id] && rows(all.filter(t => !t.is_completed))}
</Zone>
})}</div>
{view === 'myday' && active.some(t => t.list_id !== home?.id) && <section className={groups.length || active.some(t => t.list_id === home?.id) ? 'mt-3' : ''}><h2 className="font-semibold mb-2">From your lists</h2>{rows(active.filter(t => t.list_id !== home?.id))}</section>}
</> : rows(active)}
{!['report', 'calendar', 'trash'].includes(view) && !shown.length && <div className="text-center mut py-10"><Icon name={view === 'search' ? 'search' : 'sun'} className="big" />{view === 'search' ? 'Type to find a task.' : 'All clear. Add a task to get started.'}</div>}
{done.length > 0 && <div className="flex items-start gap-3 mt-4">
<details className="flex-1 min-w-0"><summary className="mut mb-2">Completed ({done.length})</summary>{rows(done)}</details>
<button className="danger sm shrink-0" onClick={() => ask(`Delete ${done.length} completed task(s) shown here? You can restore them from Trash for 7 days.`, '', true).then(v => { if (v) { store.removeTasks(done.map(t => t.id)); setOpenId(null) } })}>Clear completed</button>
</div>}
{suggestions.length > 0 && <section className="mt-6">
<div className="flex justify-between mb-2"><h2 className="font-semibold">Suggestions</h2><button className="ghost sm" onClick={() => suggestions.forEach(t => store.edit('tasks', t.id, { my_day_date: today }))}>Add all</button></div>
{suggestions.map(t => <button key={t.id} className="suggest" onClick={() => store.edit('tasks', t.id, { my_day_date: today })}>+ {t.title}</button>)}
</section>}
</main>
</div>
<Dialogs />
{open && <Detail key={open.id} task={open} store={store} close={() => setOpenId(null)} onDelete={() => remove(open)} />}
{undo && <div className="toast" role="status">Task deleted <button className="ml-3 btn sm" onClick={() => { undo(); setUndo(null) }}>Undo</button></div>}
</DndContext>
}
