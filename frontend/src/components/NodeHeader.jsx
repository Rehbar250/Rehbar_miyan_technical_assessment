// components/NodeHeader.jsx
// Renders the icon + title row for a node, with an accent-colored top bar.

/**
 * @param {string} icon      — emoji or text icon
 * @param {string} title     — node display name
 * @param {string} accentHex — hex color for the accent bar
 */
export function NodeHeader({ icon, title, accentHex }) {
  return (
    <div className="node-header-wrapper">
      {/* Accent gradient bar at top with spread glow */}
      <div
        className="node-header-accent"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentHex}, transparent)`,
        }}
      />

      {/* Header content */}
      <div className="node-header-content">
        {/* Icon with enhanced glow */}
        <span
          className="node-header-icon"
          style={{ filter: `drop-shadow(0 0 6px ${accentHex}50)` }}
        >
          {icon}
        </span>

        {/* Title */}
        <span
          className="node-header-title"
          style={{ color: accentHex }}
        >
          {title}
        </span>
      </div>
    </div>
  );
}
