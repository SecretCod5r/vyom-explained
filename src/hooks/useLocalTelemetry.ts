import { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTERS } from '../data/siteConfig';
import { analytics } from '../utils/analytics';

export function useLocalTelemetry() {
  const [activeSeconds, setActiveSeconds] = useState(0);
  const [reachedChapters, setReachedChapters] = useState<string[]>([]);
  const [openedExhibits, setOpenedExhibits] = useState<string[]>([]);
  const [currentChapterId, setCurrentChapterId] = useState<string>('cold-open');
  const lastActivityRef = useRef<number>(Date.now());
  const timerHoldRef = useRef<Record<string, number>>({});

  // Track real active engagement time (pauses when tab hidden, window unfocused, or idle > 45s)
  useEffect(() => {
    let windowFocused = document.hasFocus();
    const bumpActivity = () => {
      lastActivityRef.current = Date.now();
    };
    const onFocus = () => {
      windowFocused = true;
      bumpActivity();
    };
    const onBlur = () => {
      windowFocused = false;
    };

    window.addEventListener('scroll', bumpActivity, { passive: true });
    window.addEventListener('pointerdown', bumpActivity, { passive: true });
    window.addEventListener('keydown', bumpActivity, { passive: true });
    window.addEventListener('focus', onFocus);
    window.addEventListener('blur', onBlur);

    const interval = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      if (!windowFocused) return;
      if (Date.now() - lastActivityRef.current > 45000) return;
      setActiveSeconds((s) => s + 1);
    }, 1000);

    return () => {
      window.removeEventListener('scroll', bumpActivity);
      window.removeEventListener('pointerdown', bumpActivity);
      window.removeEventListener('keydown', bumpActivity);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('blur', onBlur);
      window.clearInterval(interval);
    };
  }, []);

  // Honest chapter reach tracking via IntersectionObserver (counts after 900ms sustained visibility)
  useEffect(() => {
    const chapterIds = CHAPTERS.map((c) => c.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (!id) return;
          if (entry.isIntersecting) {
            setCurrentChapterId(id);
            const meta = CHAPTERS.find((c) => c.id === id);
            if (meta?.countsTowardsProgress && !timerHoldRef.current[id]) {
              timerHoldRef.current[id] = window.setTimeout(() => {
                setReachedChapters((prev) => {
                  if (prev.includes(id)) return prev;
                  analytics.track('chapter_reach', id);
                  return [...prev, id];
                });
              }, 900);
            }
          } else if (timerHoldRef.current[id]) {
            window.clearTimeout(timerHoldRef.current[id]);
            delete timerHoldRef.current[id];
          }
        });
      },
      { threshold: 0.2 }
    );

    chapterIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      Object.values(timerHoldRef.current).forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const recordExhibit = useCallback((exhibitId: string) => {
    setOpenedExhibits((prev) => {
      if (prev.includes(exhibitId)) return prev;
      analytics.track('exhibit_open', exhibitId);
      return [...prev, exhibitId];
    });
  }, []);

  const totalQuestions = CHAPTERS.filter((c) => c.countsTowardsProgress).length;

  return {
    activeSeconds,
    reachedChapters,
    totalQuestions,
    openedExhibits,
    currentChapterId,
    recordExhibit,
  };
}
