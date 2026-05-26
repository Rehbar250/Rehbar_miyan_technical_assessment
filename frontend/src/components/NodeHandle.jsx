// components/NodeHandle.jsx
// Styled React Flow handle with tooltip label and position-aware placement.

import { Handle } from 'reactflow';

/**
 * A styled handle component with a hoverable label tooltip.
 *
 * @param {string}  type       — 'source' or 'target'
 * @param {string}  position   — React Flow Position constant
 * @param {string}  id         — unique handle id
 * @param {string}  label      — tooltip label text
 * @param {object}  style      — additional inline styles (e.g. { top: '33%' })
 * @param {string}  accentHex  — accent color for hover effects
 */
export function NodeHandle({ type, position, id, label, style = {}, accentHex }) {
  return (
    <div className="handle-wrapper" style={{ ...style, position: 'absolute' }}>
      <Handle
        type={type}
        position={position}
        id={id}
        style={{
          ...style,
          borderColor: accentHex ? `${accentHex}40` : undefined,
        }}
      />
      {/* Tooltip label */}
      {label && (
        <div
          className={`handle-tooltip ${type === 'target' ? 'target' : 'source'}`}
        >
          {label}
        </div>
      )}
    </div>
  );
}
