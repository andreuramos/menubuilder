import {useCallback, useEffect, useState} from "react";

function read(key: string): Set<string> {
  try {
    const stored = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return new Set(Array.isArray(stored) ? stored : []);
  } catch {
    return new Set();
  }
}

/**
 * A set of strings persisted in localStorage under `key`.
 */
export function useStoredSet(key: string): [Set<string>, (value: string) => void] {
  const [values, setValues] = useState<Set<string>>(() => read(key));

  useEffect(() => {
    setValues(read(key));
  }, [key]);

  const toggle = useCallback((value: string) => {
    setValues((current) => {
      const next = new Set(current);
      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }
      window.localStorage.setItem(key, JSON.stringify([...next]));
      return next;
    });
  }, [key]);

  return [values, toggle];
}
