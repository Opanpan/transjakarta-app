import { useState, useLayoutEffect, RefObject } from 'react';

interface ElementPosition {
  top: number;
  left: number;
  width: number;
  height: number;
}

export function useElementPosition(
  elementRef: RefObject<HTMLElement | null>,
  isActive: boolean
): ElementPosition {
  const [position, setPosition] = useState<ElementPosition>({
    top: 0,
    left: 0,
    width: 0,
    height: 0,
  });

  useLayoutEffect(() => {
    if (!isActive) {
      // No need to reset state when closed - values don't matter when not active
      return;
    }

    if (!elementRef.current) {
      console.warn('useElementPosition: elementRef.current is null');
      return;
    }

    const updatePosition = () => {
      if (!elementRef.current) return;
      const rect = elementRef.current.getBoundingClientRect();
      setPosition({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      });
    };

    // Initial measurement - SYNCHRONOUS (immediate)
    // This provides initial values so portal can render immediately
    updatePosition();

    // Deferred measurement - ASYNC (accurate after layout settles)
    // This updates position after browser completes layout calculations
    const rafId1 = requestAnimationFrame(() => {
      const rafId2 = requestAnimationFrame(() => {
        updatePosition();
      });
      rafIds.push(rafId2);
    });

    const rafIds: number[] = [rafId1];

    // Subsequent updates (scroll/resize)
    let scrollResizeRafId: number;
    const handleUpdate = () => {
      if (scrollResizeRafId) {
        cancelAnimationFrame(scrollResizeRafId);
      }
      scrollResizeRafId = requestAnimationFrame(updatePosition);
    };

    window.addEventListener('scroll', handleUpdate, true); // useCapture for all scrolls
    window.addEventListener('resize', handleUpdate);

    return () => {
      window.removeEventListener('scroll', handleUpdate, true);
      window.removeEventListener('resize', handleUpdate);

      // Cancel all pending RAF callbacks
      rafIds.forEach(id => cancelAnimationFrame(id));
      if (scrollResizeRafId) {
        cancelAnimationFrame(scrollResizeRafId);
      }
    };
  }, [isActive, elementRef]);

  return position;
}
