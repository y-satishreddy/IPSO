import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

function chunkItems(items, size) {
  const chunks = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

/**
 * Responsive card slider hook:
 * - Mobile (<768px): 2 cards per slide (stacked vertically)
 * - Desktop (>=768px): 3 cards per slide (grid row)
 * Supports optional auto-advance (paused on hover/focus) and touch swipe.
 */
export function useCardSlider(items = [], { autoPlayMs = 0, isPaused = false } = {}) {
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleChange = (e) => setIsDesktop(e.matches);

    setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const cardsPerSlide = isDesktop ? 3 : 2;
  const slides = chunkItems(items, cardsPerSlide);
  const totalSlides = slides.length;
  const safeSlideIndex = totalSlides > 0 ? Math.min(slideIndex, totalSlides - 1) : 0;
  const currentCards = slides[safeSlideIndex] ?? [];

  const goToSlide = useCallback(
    (nextIdx) => {
      if (totalSlides <= 1) return;
      const wrapped = ((nextIdx % totalSlides) + totalSlides) % totalSlides;
      setDirection(nextIdx >= safeSlideIndex ? 1 : -1);
      setSlideIndex(wrapped);
    },
    [safeSlideIndex, totalSlides]
  );

  useEffect(() => {
    if (!autoPlayMs || totalSlides <= 1 || isPaused || shouldReduceMotion) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setSlideIndex((prev) => (prev + 1) % totalSlides);
    }, autoPlayMs);

    return () => window.clearInterval(timer);
  }, [autoPlayMs, totalSlides, isPaused, shouldReduceMotion, safeSlideIndex]);

  const handleDragEnd = useCallback(
    (_, info) => {
      if (totalSlides <= 1) return;
      if (info.offset.x < -50) {
        goToSlide(safeSlideIndex + 1);
      } else if (info.offset.x > 50) {
        goToSlide(safeSlideIndex - 1);
      }
    },
    [goToSlide, safeSlideIndex, totalSlides]
  );

  return {
    cardsPerSlide,
    slides,
    totalSlides,
    safeSlideIndex,
    currentCards,
    direction,
    shouldReduceMotion,
    goToSlide,
    handleDragEnd,
  };
}
