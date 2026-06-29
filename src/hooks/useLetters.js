import { useCallback, useState } from "react";
import { loadLetters, newId, saveLetters } from "../lib/storage";

const byNewest = (a, b) => b.createdAt - a.createdAt;

/**
 * Letters store backed by localStorage.
 * Letters are always exposed newest-first. Released letters are never
 * persisted by this hook (removeLetter drops them entirely).
 */
export default function useLetters() {
  const [letters, setLetters] = useState(() => [...loadLetters()].sort(byNewest));

  const addLetter = useCallback(({ name, body }) => {
    const letter = {
      id: newId(),
      name: name ?? "",
      body: body ?? "",
      createdAt: Date.now(),
    };
    let next;
    setLetters((prev) => {
      next = [letter, ...prev].sort(byNewest);
      saveLetters(next);
      return next;
    });
    return letter;
  }, []);

  const removeLetter = useCallback((id) => {
    setLetters((prev) => {
      const next = prev.filter((l) => l.id !== id);
      saveLetters(next);
      return next;
    });
  }, []);

  return { letters, addLetter, removeLetter };
}
