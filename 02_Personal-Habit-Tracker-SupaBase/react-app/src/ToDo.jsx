import React, { useState, useEffect } from 'react';
import './styles/ToDo.css';
import { save } from './sync';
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
// Load from localStorage on mount
useEffect(() => {
const loadTodos = () => {
try {
const stored = localStorage.getItem(STORAGE_KEY);
if (stored) {
const parsed = JSON.parse(stored);
setTodos(parsed);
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
    due: view === 'planned' ? new Date().toLocaleDateString('en-CA') : '',
    createdAt: new Date().toISOString(),
  }]);
  setTaskInput('');
};
const update = (id, changes) =>
  setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));
const remove = (id) => {
  setTodos((prev) => prev.filter((t) => t.id !== id));
  setSelectedId(null);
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
  <li key={t.id} className={`td-row ${t.completed ? 'done' : ''} ${t.id === selectedId ? 'active' : ''}`}>
    {circle(t)}
    <button type="button" className="td-title" onClick={() => setSelectedId(t.id)}>
      <span>{t.task}</span>
      <small>{t.category}{t.due && ` · Due ${t.due}`}{t.note && ' · 📝'}</small>
    </button>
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
          <button type="button" className={view === l.id ? 'active' : ''}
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
        {!CATEGORIES.includes(view) && (
          <select value={categoryInput} onChange={(e) => setCategoryInput(e.target.value)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        )}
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
        <label>Due date
          <input type="date" value={selected.due || ''}
            onChange={(e) => update(selected.id, { due: e.target.value })} />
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