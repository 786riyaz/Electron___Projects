'use client';
import { apiFetch } from '@/lib/store';
import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import AuthGate from './AuthGate';
import HeaderLinks from './HeaderLinks';
import Reminders from './Reminders';
import { disablePush } from '@/lib/push';
import { getSupabase, isConfigured } from '@/lib/supabase';
const THEMES = ['dark', 'light', 'purple'];
export default function AppShell({ children }) {
  const [theme, setTheme] = useState('theme-dark');
  // restore the last theme (after mount, so server and client HTML match)
  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (THEMES.includes(saved)) setTheme(`theme-${saved}`);
    } catch {}
  }, []);
  // the page background and native controls follow the theme too
  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);
  function cycleTheme() {
    const name = theme.replace('theme-', '');
    const next = THEMES[(THEMES.indexOf(name) + 1) % THEMES.length];
    setTheme(`theme-${next}`);
    try {
      localStorage.setItem('theme', next);
    } catch {}
  }
  const [themeIcon, themeName] = {
    'theme-dark': ['🌙', 'Dark'],
    'theme-light': ['☀️', 'Light'],
    'theme-purple': ['🟣', 'Purple'],
  }[theme];
  // match the Windows caption buttons to the theme
  useEffect(() => {
    const css = getComputedStyle(document.documentElement);
    const v = (n) => css.getPropertyValue(n).trim();
    window.desktop?.theme(v('--side'), v('--text'));
  }, [theme]);
  return (
    <div className={`${theme} win`}>
      <div className="titlebar">
        <img src="/icons/icon-32.png" alt="" width={16} height={16} />
        Personal Habit Tracker
      </div>
      <aside className="sidebar">
        <Navbar />
        <div className="side-actions">
          {isConfigured && <AccountActions />}
          <HeaderLinks />
          <button className="btn-small ghost" onClick={cycleTheme} aria-label={`Theme: ${themeName}. Change theme`}>
            {themeIcon} {themeName} theme
          </button>
          {isConfigured && <SignOutButton />}
        </div>
      </aside>
      <main className="content">
        <div className="app-shell">
          <AuthGate>{children}</AuthGate>
        </div>
      </main>
    </div>
  );
}
function useSignedIn() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    const { data } = getSupabase().auth.onAuthStateChange((_e, s) => setSignedIn(!!s));
    return () => data.subscription.unsubscribe();
  }, []);
  return signedIn;
}
function AccountActions() {
  if (!useSignedIn()) return null;
  return (
    <>
      <Reminders />
      <ExportImportButtons />
    </>
  );
}
function SignOutButton() {
  if (!useSignedIn()) return null;
  async function signOut() {
    // this browser must not keep receiving this account's reminders
    await disablePush().catch(() => {});
    await getSupabase().auth.signOut({ scope: 'local' });
  }
  return (
    <button className="btn-small ghost signout-btn" onClick={signOut}>
      Sign out
    </button>
  );
}
function ExportImportButtons() {
  async function exportBackup() {
    const res = await apiFetch('/api/backup');
    const data = await res.json();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
  async function importBackup(e) {
    const file = e.target.files[0];
    if (!file) return;
    const text = await file.text();
    try {
      const data = JSON.parse(text);
      if (!confirm('This will overwrite all current data. Continue?')) return;
      await apiFetch('/api/backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      window.location.reload();
    } catch {
      alert('Invalid backup file');
    }
    e.target.value = '';
  }
  return (
    <>
      <button className="btn-small" onClick={exportBackup}>
        ↓ Export
      </button>
      <label className="btn-small import-btn" style={{ cursor: 'pointer' }}>
        ↑ Import
        <input type="file" accept=".json" style={{ display: 'none' }} onChange={importBackup} />
      </label>
    </>
  );
}
