// components/TopBar.jsx
// Top navigation bar with app branding and submit button.

import { useState } from 'react';
import { useStore } from '../store';
import { submitPipeline } from '../services/api';
import { shallow } from 'zustand/shallow';

/**
 * @param {function} onSubmitResult — callback with { data } or { error }
 */
export function TopBar({ onSubmitResult }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { nodes, edges } = useStore(
    (s) => ({ nodes: s.nodes, edges: s.edges }),
    shallow
  );

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const result = await submitPipeline(nodes, edges);
      onSubmitResult({ data: result });
    } catch (err) {
      onSubmitResult({ error: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="topbar">
      {/* ── Left: Branding ── */}
      <div className="topbar-brand">
        {/* Logo mark with ambient glow */}
        <div className="topbar-logo">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div>
          <h1 className="topbar-title">
            VectorShift
          </h1>
          <p className="topbar-subtitle">
            Pipeline Builder
          </p>
        </div>
      </div>

      {/* ── Center: Pipeline name ── */}
      <div className="topbar-center">
        <div className="topbar-status-dot" />
        <div className="pipeline-name">
          <span>Untitled Pipeline</span>
        </div>
      </div>

      {/* ── Right: Actions ── */}
      <div className="topbar-actions">
        {/* Node/Edge count */}
        <div className="node-edge-count">
          <span>{nodes.length} nodes</span>
          <span className="count-divider" />
          <span>{edges.length} edges</span>
        </div>

        {/* Submit button */}
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin" fill="none" viewBox="0 0 24 24">
                <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Validating...
            </>
          ) : (
            <>
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span style={{ position: 'relative', zIndex: 1 }}>Submit Pipeline</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
