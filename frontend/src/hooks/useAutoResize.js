// hooks/useAutoResize.js
// Auto-resizes a textarea element based on its content.

import { useCallback, useRef } from 'react';

/**
 * Custom hook for auto-resizing a textarea.
 * Returns a ref to attach to the textarea and a resize trigger function.
 *
 * Usage:
 *   const { textareaRef, triggerResize } = useAutoResize();
 *   <textarea ref={textareaRef} onChange={(e) => { setText(e.target.value); triggerResize(); }} />
 */
export function useAutoResize({ minHeight = 60, maxHeight = 300 } = {}) {
  const textareaRef = useRef(null);

  const triggerResize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;

    // Reset height to auto so scrollHeight recalculates
    el.style.height = 'auto';
    // Clamp between min and max
    const newHeight = Math.min(Math.max(el.scrollHeight, minHeight), maxHeight);
    el.style.height = `${newHeight}px`;

    // If content exceeds maxHeight, allow scrolling
    el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden';
  }, [minHeight, maxHeight]);

  return { textareaRef, triggerResize };
}
