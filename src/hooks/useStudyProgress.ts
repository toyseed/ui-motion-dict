import { useState, useCallback } from 'react';

const STORAGE_KEY = 'ui-motion-dict:learned';

function loadLearned(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useStudyProgress() {
  const [learnedIds, setLearnedIds] = useState<string[]>(() => loadLearned());

  const toggleLearned = useCallback((id: string) => {
    setLearnedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return {
    learnedIds,
    isLearned: (id: string) => learnedIds.includes(id),
    toggleLearned,
  };
}
