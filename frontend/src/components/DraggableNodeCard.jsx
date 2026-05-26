// components/DraggableNodeCard.jsx
// Draggable card shown in the sidebar — initiates drag-and-drop to canvas.

/**
 * @param {string} type        — React Flow node type key
 * @param {string} label       — display name
 * @param {string} icon        — emoji icon
 * @param {string} description — short description
 * @param {string} accentHex   — accent color
 */
export function DraggableNodeCard({ type, label, icon, description, accentHex }) {
  const onDragStart = (event) => {
    const appData = { nodeType: type };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      onDragStart={onDragStart}
      draggable
      className="draggable-card"
    >
      {/* Accent dot */}
      <div
        className="draggable-card-icon"
        style={{
          background: `${accentHex}10`,
          border: `1px solid ${accentHex}18`,
          boxShadow: `0 0 12px -4px ${accentHex}15`,
        }}
      >
        {icon}
      </div>

      {/* Text */}
      <div className="draggable-card-text">
        <div className="draggable-card-label">
          {label}
        </div>
        <div className="draggable-card-desc">
          {description}
        </div>
      </div>

      {/* Drag hint */}
      <div className="draggable-card-hint">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
        </svg>
      </div>
    </div>
  );
}
