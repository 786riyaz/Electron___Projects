import React, { useState, useEffect } from 'react';
import './styles/ToDo.css';
import { save } from './sync';
import { normalizeTask, toDate } from './due';
const STORAGE_KEY = 'personal-tracker-todos';
const CATEGORIES = ['Learning', 'Notes', 'Doubt', 'Work', 'Personal'];
const ICONS = { Learning: '📚', Notes: '📄', Doubt: '❓', Work: '💼', Personal: '👤' };
export default function TodoPage() {
const [todos, setTodos] = useState([]);
const [taskInput, setTaskInput] = useState('');
const [categoryInput, setCategoryInput] = useState('Learning');
const [isLoaded, setIsLoaded] = useState(false);
const [view, setView] = useState('all');
const [selectedId, setSelectedId] = useState(null);
const [search, setSearch] = useState('');
const [showDone, setShowDone] = useState(true);
const [newDue, setNewDue] = useState('');
const [newTime, setNewTime] = useState('');
// Load from localStorage on mount
useEffect(() => {
const loadTodos = () => {
try {
const stored = localStorage.getItem(STORAGE_KEY);
if (stored) {
const parsed = JSON.parse(stored);
setTodos(parsed.map(normalizeTask));
console.log('✅ Loaded todos:', parsed);
}
} catch (error) {
console.error('❌ Error loading todos:', error);
} finally {
setIsLoaded(true);
}
};
loadTodos();
}, []);
// Save to localStorage whenever todos change
useEffect(() => {
if (isLoaded) {
try {
save(STORAGE_KEY, todos);
console.log('💾 Saved to localStorage:', todos);
} catch (error) {
console.error('❌ Error saving todos:', error);
}
}
}, [todos, isLoaded]);
const LISTS = [
  { id: 'all', name: 'Tasks', icon: '🏠' },
  { id: 'important', name: 'Important', icon: '☆' },
  { id: 'planned', name: 'Planned', icon: '📅' },
  ...CATEGORIES.map((c) => ({ id: c, name: c, icon: ICONS[c] })),
];
const inList = (t, id) =>
  id === 'all' || (id === 'important' ? t.important : id === 'planned' ? t.due : t.category === id);

const addTodo = (e) => {
  e.preventDefault();
  if (!taskInput.trim()) return;
  const category = CATEGORIES.includes(view) ? view : categoryInput;
  setTodos((prev) => [...prev, {
    id: Date.now(),
    task: taskInput.trim(),
    category,
    completed: false,
    important: view === 'important',
    due: newDue || (newTime || view === 'planned' ? toDate(new Date()) : ''),
    dueTime: newTime,
    createdAt: new Date().toISOString(),
  }]);
  setTaskInput('');
  setNewDue('');
  setNewTime('');
};
const update = (id, changes) =>
  setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));
const remove = (id) => {
  setTodos((prev) => prev.filter((t) => t.id !== id));
  setSelectedId(null);
};

// clearing the date clears the time; picking a time without a date means today
const setDate = (t, due) => update(t.id, { due, dueTime: due ? t.dueTime : '' });
const setTime = (t, dueTime) => update(t.id, { dueTime, due: t.due || (dueTime ? toDate(new Date()) : '') });
const dueInputs = (t) => (
  <>
    <input type="date" className="td-date" title="Due date" value={t.due || ''}
      onChange={(e) => setDate(t, e.target.value)} />
    <input type="time" className="td-date td-time" title="Due time (optional)" value={t.dueTime || ''}
      onChange={(e) => setTime(t, e.target.value)} />
  </>
);

// drag and drop: onto a row = reorder, onto a sidebar list = move there
const [dragId, setDragId] = useState(null);
const [overKey, setOverKey] = useState(null);
const endDrag = () => { setDragId(null); setOverKey(null); };
const dropTarget = (key, onDrop) => ({
  onDragOver: (e) => { if (dragId === null) return; e.preventDefault(); setOverKey(key); },
  onDragLeave: () => setOverKey((k) => (k === key ? null : k)),
  onDrop: (e) => { e.preventDefault(); onDrop(); endDrag(); },
});
const reorder = (targetId) => setTodos((prev) => {
  const from = prev.findIndex((t) => t.id === dragId);
  const to = prev.findIndex((t) => t.id === targetId);
  if (from < 0 || to < 0 || from === to) return prev;
  const next = [...prev];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
});
const moveTo = (list) => {
  const t = todos.find((x) => x.id === dragId);
  if (!t) return;
  if (CATEGORIES.includes(list)) update(t.id, { category: list });
  else if (list === 'important') update(t.id, { important: true });
  else if (list === 'planned' && !t.due) update(t.id, { due: toDate(new Date()) });
};

const query = search.trim().toLowerCase();
const shown = todos.filter((t) =>
  query ? t.task.toLowerCase().includes(query) : inList(t, view)
);
const open = shown.filter((t) => !t.completed);
const done = shown.filter((t) => t.completed);
const current = LISTS.find((l) => l.id === view);
const selected = todos.find((t) => t.id === selectedId);

const star = (t) => (
  <button type="button" className={`td-star ${t.important ? 'on' : ''}`} title="Important"
    onClick={() => update(t.id, { important: !t.important })}>
    {t.important ? '★' : '☆'}
  </button>
);
const circle = (t) => (
  <button type="button" className={`td-circle ${t.completed ? 'on' : ''}`} title="Toggle complete"
    onClick={() => update(t.id, { completed: !t.completed })}>✓</button>
);
const row = (t) => (
  <li key={t.id} className={`td-row ${t.completed ? 'done' : ''} ${t.id === selectedId ? 'active' : ''} ${overKey === t.id ? 'over' : ''}`}
    draggable onDragStart={(e) => { e.dataTransfer.setData('text/plain', String(t.id)); setDragId(t.id); }}
    onDragEnd={endDrag} {...dropTarget(t.id, () => reorder(t.id))}>
    {circle(t)}
    <button type="button" className="td-title" onClick={() => setSelectedId(t.id)}>
      <span>{t.task}</span>
      <small>{t.category}{t.note && ' · 📝'}</small>
    </button>
    {dueInputs(t)}
    {star(t)}
  </li>
);

return (
  <div className={`td ${selected ? 'with-detail' : ''}`}>
    <aside className="td-side">
      <input type="search" placeholder="Search" value={search}
        onChange={(e) => setSearch(e.target.value)} />
      {LISTS.map((l) => (
        <React.Fragment key={l.id}>
          {l.id === CATEGORIES[0] && <hr />}
          <button type="button" className={`${view === l.id ? 'active' : ''} ${overKey === l.id ? 'over' : ''}`}
            {...dropTarget(l.id, () => moveTo(l.id))}
            onClick={() => { setView(l.id); setSearch(''); setSelectedId(null); }}>
            <span>{l.icon}</span>
            <span className="td-name">{l.name}</span>
            <span>{todos.filter((t) => !t.completed && inList(t, l.id)).length || ''}</span>
          </button>
        </React.Fragment>
      ))}
    </aside>

    <section className="td-main">
      <h2>{query ? 'Search results' : `${current.icon} ${current.name}`}</h2>
      <ul>{open.map(row)}</ul>
      {!shown.length && <p className="muted">No tasks yet</p>}
      {done.length > 0 && (
        <>
          <button type="button" className="td-toggle" onClick={() => setShowDone(!showDone)}>
            {showDone ? '▾' : '▸'} Completed {done.length}
          </button>
          {showDone && <ul>{done.map(row)}</ul>}
        </>
      )}
      <form className="td-add" onSubmit={addTodo}>
        <span>＋</span>
        <input type="text" placeholder="Add a task" value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)} />
        <input type="date" className="td-date" title="Due date (optional)" value={newDue}
          onChange={(e) => setNewDue(e.target.value)} />
        <input type="time" className="td-date td-time" title="Due time (optional)" value={newTime}
          onChange={(e) => setNewTime(e.target.value)} />
        {!CATEGORIES.includes(view) && (
          <select value={categoryInput} onChange={(e) => setCategoryInput(e.target.value)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        )}
        <button type="submit" className="td-submit">Add</button>
      </form>
    </section>

    {selected && (
      <aside className="td-detail">
        <button type="button" className="td-close" title="Close" onClick={() => setSelectedId(null)}>✕</button>
        <div className="td-row">
          {circle(selected)}
          <input value={selected.task} onChange={(e) => update(selected.id, { task: e.target.value })} />
          {star(selected)}
        </div>
        <label>Due date and time (optional)
          <span className="td-row">{dueInputs(selected)}</span>
        </label>
        <label>List
          <select value={selected.category}
            onChange={(e) => update(selected.id, { category: e.target.value })}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <textarea rows={6} placeholder="Add note" value={selected.note || ''}
          onChange={(e) => update(selected.id, { note: e.target.value })} />
        <footer>
          <small>Created {new Date(selected.createdAt).toLocaleDateString()}</small>
          <button type="button" title="Delete task" onClick={() => remove(selected.id)}>🗑</button>
        </footer>
      </aside>
    )}
  </div>
);
}
