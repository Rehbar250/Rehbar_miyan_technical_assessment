// components/Toast.jsx
// Animated toast notification for showing pipeline validation results.

import { useState, useEffect, useCallback } from 'react';

/**
 * Toast notification component.
 *
 * @param {object}   data       — { num_nodes, num_edges, is_dag }
 * @param {boolean}  isVisible  — controls visibility
 * @param {function} onClose    — callback when toast dismisses
 * @param {boolean}  isError    — whether to show error styling
 * @param {string}   errorMessage — optional error message
 */
export function Toast({ data, isVisible, onClose, isError = false, errorMessage = '' }) {
  const [isExiting, setIsExiting] = useState(false);

  const handleClose = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      setIsExiting(false);
      onClose();
    }, 300);
  }, [onClose]);

  // Auto-dismiss after 6 seconds
  useEffect(() => {
    if (isVisible && !isExiting) {
      const timer = setTimeout(handleClose, 6000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, isExiting, handleClose]);

  if (!isVisible) return null;

  const dagStatus = data?.is_dag ? 'dag-true' : 'dag-false';

  return (
    <div className="toast-container">
      {/* Subtle backdrop blur */}
      <div className="toast-backdrop" onClick={handleClose} />

      <div
        className={`toast-card ${isExiting ? 'animate-toast-out' : 'animate-toast-in'} ${isError ? 'toast-error' : 'toast-success'}`}
      >
        {/* Top accent bar with shimmer */}
        <div
          className={`toast-accent-bar ${isError ? 'error' : dagStatus}`}
        />

        <div className="toast-body">
          {isError ? (
            /* ── Error state ── */
            <div className="toast-content">
              <div className="toast-icon-box error">
                <span>❌</span>
              </div>
              <div className="toast-text">
                <h4 className="toast-title error">
                  Pipeline Error
                </h4>
                <p className="toast-error-msg">
                  {errorMessage || 'Failed to validate pipeline'}
                </p>
              </div>
              <button onClick={handleClose} className="toast-close-btn">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ) : (
            /* ── Success state ── */
            <div className="toast-content">
              <div className={`toast-icon-box ${dagStatus}`}>
                <span>{data?.is_dag ? '✅' : '⚠️'}</span>
              </div>

              <div className="toast-text">
                <h4 className={`toast-title ${dagStatus}`}>
                  {data?.is_dag ? 'Pipeline Valid' : 'Pipeline Has Cycles'}
                </h4>
                <div className="toast-stats">
                  <div className="toast-stat">
                    <span className="toast-dot blue" />
                    <span className="toast-stat-label">
                      Nodes: <span className="toast-stat-value">{data?.num_nodes}</span>
                    </span>
                  </div>
                  <div className="toast-stat">
                    <span className="toast-dot purple" />
                    <span className="toast-stat-label">
                      Edges: <span className="toast-stat-value">{data?.num_edges}</span>
                    </span>
                  </div>
                  <div className="toast-stat">
                    <span className={`toast-dot ${data?.is_dag ? 'emerald' : 'amber'}`} />
                    <span className="toast-stat-label">
                      DAG: <span className={`toast-stat-value ${dagStatus}`}>
                        {data?.is_dag ? 'True' : 'False'}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <button onClick={handleClose} className="toast-close-btn">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
