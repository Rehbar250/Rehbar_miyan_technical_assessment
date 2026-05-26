// components/BaseNode.jsx
// The core reusable node wrapper. All node types compose from this.
// Handles: glassmorphic card, header, dynamic handle positioning, children slot.

import { Position } from 'reactflow';
import { NodeHeader } from './NodeHeader';
import { NodeHandle } from './NodeHandle';

/**
 * BaseNode — universal node container.
 *
 * @param {string}   id        — React Flow node id
 * @param {string}   title     — display name (e.g. "LLM")
 * @param {string}   icon      — emoji icon
 * @param {string}   accentHex — hex accent color
 * @param {Array}    inputs    — [{ id, label }] input handle definitions
 * @param {Array}    outputs   — [{ id, label }] output handle definitions
 * @param {boolean}  selected  — whether the node is currently selected
 * @param {number}   minWidth  — minimum width in px (default 220)
 * @param {React.ReactNode} children — custom body content
 */
export function BaseNode({
  id,
  title = 'Node',
  icon = '⚡',
  accentHex = '#8b5cf6',
  inputs = [],
  outputs = [],
  selected = false,
  minWidth = 220,
  children,
}) {
  return (
    <div
      className={`base-node ${selected ? 'shadow-selected' : 'shadow-default'}`}
      style={{
        minWidth: `${minWidth}px`,
        background: 'rgba(14, 14, 22, 0.94)',
        backdropFilter: 'blur(20px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
        border: `1px solid ${selected ? `${accentHex}35` : 'rgba(255,255,255,0.05)'}`,
      }}
    >
      {/* ── Ambient glow behind node ── */}
      <div
        className="node-ambient-glow"
        style={{ background: accentHex }}
      />

      {/* ── Input handles (left side) ── */}
      {inputs.map((handle, index) => {
        const topPercent = ((index + 1) / (inputs.length + 1)) * 100;
        return (
          <NodeHandle
            key={handle.id}
            type="target"
            position={Position.Left}
            id={`${id}-${handle.id}`}
            label={handle.label}
            accentHex={accentHex}
            style={{ top: `${topPercent}%`, left: '-5px' }}
          />
        );
      })}

      {/* ── Output handles (right side) ── */}
      {outputs.map((handle, index) => {
        const topPercent = ((index + 1) / (outputs.length + 1)) * 100;
        return (
          <NodeHandle
            key={handle.id}
            type="source"
            position={Position.Right}
            id={`${id}-${handle.id}`}
            label={handle.label}
            accentHex={accentHex}
            style={{ top: `${topPercent}%`, right: '-5px' }}
          />
        );
      })}

      {/* ── Header ── */}
      <NodeHeader icon={icon} title={title} accentHex={accentHex} />

      {/* ── Body (children slot) ── */}
      <div className="node-body">
        {children}
      </div>
    </div>
  );
}
