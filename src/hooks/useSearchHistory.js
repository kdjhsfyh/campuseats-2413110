import { useEffect, useState } from "react";

export function useSearchHistory(uid) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!uid) {
      setHistory([]);
      return;
    }

    const key = `ce-searches-${uid}`;

    try {
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      setHistory(Array.isArray(saved) ? saved : []);
    } catch {
      setHistory([]);
    }
  }, [uid]);

  function addSearch(term) {
    if (!uid || !term.trim()) return;

    const key = `ce-searches-${uid}`;
    const search = term.trim();

    setHistory((previous) => {
      const updated = [
        search,
        ...previous.filter(
          (item) => item.toLowerCase() !== search.toLowerCase(),
        ),
      ].slice(0, 5);

      localStorage.setItem(key, JSON.stringify(updated));
      return updated;
    });
  }

  return { history, addSearch };
}
