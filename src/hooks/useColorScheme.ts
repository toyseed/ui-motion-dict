import { useEffect, useState, useCallback } from 'react';

type StoredScheme = 'light' | 'dark' | null;

function readStored(): StoredScheme {
  try {
    const v = localStorage.getItem('color-scheme');
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

function getSystemScheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyMeta(stored: StoredScheme) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = stored ?? 'light dark';
  }
}

/**
 * Two-state color-scheme override following Modern Web Guidance:
 * - No stored value = follow system ("light dark")
 * - Toggling picks opposite of currently rendered scheme
 * - If target matches current system preference, removes stored override
 */
export function useColorScheme() {
  const [stored, setStored] = useState<StoredScheme>(() => readStored());
  const [system, setSystem] = useState<'light' | 'dark'>(() => getSystemScheme());

  const resolved: 'light' | 'dark' = stored ?? system;

  useEffect(() => {
    applyMeta(stored);
  }, [stored]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (e: MediaQueryListEvent) => {
      setSystem(e.matches ? 'dark' : 'light');
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        const next = readStored();
        setStored(next);
        applyMeta(next);
      }
    };
    mq.addEventListener('change', onSystemChange);
    window.addEventListener('storage', onStorage);
    return () => {
      mq.removeEventListener('change', onSystemChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggle = useCallback(() => {
    const currentSystem = getSystemScheme();
    const currentRendered = readStored() ?? currentSystem;
    const target: 'light' | 'dark' = currentRendered === 'dark' ? 'light' : 'dark';

    const nextStored: StoredScheme = target === currentSystem ? null : target;
    try {
      if (nextStored === null) {
        localStorage.removeItem('color-scheme');
      } else {
        localStorage.setItem('color-scheme', nextStored);
      }
    } catch {
      // Apply even if storage is blocked
    }
    setStored(nextStored);
    applyMeta(nextStored);
  }, []);

  return { resolved, isOverride: stored !== null, toggle };
}
