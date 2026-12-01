"use client";

import { createContext, useCallback, useContext, useSyncExternalStore, type SetStateAction } from "react";

const prefix = "algorithm-adventure:v1:";
const changed = "algorithm-adventure-change";
const fallback = new Map<string, string | null>();

export const LessonState = createContext("");
export const resumeKey = "resume";

function read(key: string) {
  if (fallback.has(key)) return fallback.get(key) ?? null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
    fallback.delete(key);
  } catch {
    fallback.set(key, value);
  }
  window.dispatchEvent(new CustomEvent(changed, { detail: key }));
}

function decode<T>(raw: string | null, initial: T): T {
  try {
    if (raw === null) return initial;
    const parsed: unknown = JSON.parse(raw);
    if (initial != null && (parsed === null || typeof parsed !== typeof initial || Array.isArray(parsed) !== Array.isArray(initial))) {
      return initial;
    }
    return parsed as T;
  } catch {
    return initial;
  }
}

export function useLearningState<T>(name: string, initial: T) {
  const key = prefix + name;
  const subscribe = useCallback((update: () => void) => {
    const onChange = (event: Event) => {
      if ((event as CustomEvent<string>).detail === key) update();
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) update();
    };
    window.addEventListener(changed, onChange);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(changed, onChange);
      window.removeEventListener("storage", onStorage);
    };
  }, [key]);
  const snapshot = useSyncExternalStore(subscribe, () => read(key), () => null);

  const set = useCallback((update: SetStateAction<T>) => {
    const next = typeof update === "function"
      ? (update as (previous: T) => T)(decode(read(key), initial))
      : update;
    write(key, JSON.stringify(next) ?? null);
  }, [initial, key]);

  return [decode(snapshot, initial), set] as const;
}

function labPrefix(lesson: string) {
  return `lesson:${lesson}:lab:`;
}

export function useLabState<T>(name: string, initial: T) {
  const lesson = useContext(LessonState);
  return useLearningState(labPrefix(lesson) + name, initial);
}

export function resetLab(lesson: string) {
  const start = prefix + labPrefix(lesson);
  const keys = new Set(fallback.keys());
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) keys.add(key);
    }
  } catch {
    // The local fallback still covers the current session.
  }
  keys.forEach(key => {
    if (key.startsWith(start)) write(key, null);
  });
}

export function rememberSlide(lesson: number, slide: string) {
  write(prefix + resumeKey, JSON.stringify({ lesson, slide }));
}
