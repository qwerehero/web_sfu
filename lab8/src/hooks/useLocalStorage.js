import { useEffect, useState } from "react";

// Как useState, но значение сохраняется в localStorage (переживает перезагрузку)
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* localStorage недоступен — работаем только в памяти */
    }
  }, [key, value]);

  return [value, setValue];
}
