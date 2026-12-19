import { useCallback, useState } from 'react';

export interface HighlightItem {
  id: string;
  text: string;
  chapter: string;
}

export function useHighlightCollector() {
  const [highlights, setHighlights] = useState<HighlightItem[]>([]);
  const [highlighterMode, setHighlighterMode] = useState(false);

  const toggleHighlight = useCallback((id: string, text: string, chapter: string) => {
    setHighlights((prev) => {
      const exists = prev.some((item) => item.id === id);
      if (exists) {
        return prev.filter((item) => item.id !== id);
      }
      return [...prev, { id, text, chapter }];
    });
  }, []);

  const isHighlighted = useCallback(
    (id: string) => highlights.some((item) => item.id === id),
    [highlights]
  );

  const clearHighlights = useCallback(() => setHighlights([]), []);

  return {
    highlights,
    highlighterMode,
    setHighlighterMode,
    toggleHighlight,
    isHighlighted,
    clearHighlights,
  };
}
