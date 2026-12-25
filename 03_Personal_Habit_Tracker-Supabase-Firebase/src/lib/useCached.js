'use client';
import { useState, useCallback } from 'react';
import { getSupabase, isConfigured } from './supabase';

// Keeps the last data in memory so a page shows instantly when you return to it.
const cache = new Map();
let watching = false;
export const isCached = (key) => cache.has(key);

export function useCached(key, initial) {
  if (!watching && isConfigured && typeof window !== 'undefined') {
    watching = true;
    getSupabase().auth.onAuthStateChange((event) => event === 'SIGNED_OUT' && cache.clear());
  }
  const [value, setValue] = useState(() => (cache.has(key) ? cache.get(key) : initial));
  const set = useCallback((next) => {
    setValue((prev) => {
      const result = typeof next === 'function' ? next(prev) : next;
      cache.set(key, result);
      return result;
    });
  }, [key]);
  return [value, set];
}
