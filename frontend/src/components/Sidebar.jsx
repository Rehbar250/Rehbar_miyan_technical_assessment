// components/Sidebar.jsx
// Left sidebar with categorized, searchable, draggable node cards.

import { useState, useMemo } from 'react';
import { NODE_REGISTRY, NODE_CATEGORIES } from '../constants/nodeRegistry';
import { DraggableNodeCard } from './DraggableNodeCard';

export function Sidebar() {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter nodes by search query
  const filteredNodes = useMemo(() => {
    if (!searchQuery.trim()) return NODE_REGISTRY;
    const q = searchQuery.toLowerCase();
    return NODE_REGISTRY.filter(
      (node) =>
        node.label.toLowerCase().includes(q) ||
        node.description.toLowerCase().includes(q) ||
        node.type.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Group filtered nodes by category
  const groupedNodes = useMemo(() => {
    const groups = {};
    filteredNodes.forEach((node) => {
      if (!groups[node.category]) {
        groups[node.category] = [];
      }
      groups[node.category].push(node);
    });
    return groups;
  }, [filteredNodes]);

  // Sort categories by order
  const sortedCategories = Object.keys(groupedNodes).sort(
    (a, b) => (NODE_CATEGORIES[a]?.order ?? 99) - (NODE_CATEGORIES[b]?.order ?? 99)
  );

  return (
    <div className="sidebar">
      {/* ── Header ── */}
      <div className="sidebar-header">
        <h2 className="sidebar-title">
          Components
          <span className="sidebar-count-badge">{NODE_REGISTRY.length}</span>
        </h2>

        {/* Search input */}
        <div className="search-wrapper">
          <svg
            className="search-icon"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search nodes..."
            className="search-input"
          />
          {searchQuery ? (
            <button
              onClick={() => setSearchQuery('')}
              className="search-clear-btn"
            >
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          ) : (
            <span className="search-kbd">⌘K</span>
          )}
        </div>
      </div>

      {/* ── Node list ── */}
      <div className="sidebar-node-list">
        {sortedCategories.length === 0 ? (
          <div className="empty-state">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>No nodes found</span>
          </div>
        ) : (
          sortedCategories.map((categoryKey) => (
            <div key={categoryKey}>
              <h3 className="category-title">
                {NODE_CATEGORIES[categoryKey]?.label || categoryKey}
              </h3>
              <div className="category-nodes">
                {groupedNodes[categoryKey].map((node) => (
                  <DraggableNodeCard
                    key={node.type}
                    type={node.type}
                    label={node.label}
                    icon={node.icon}
                    description={node.description}
                    accentHex={node.accentHex}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* ── Footer hint ── */}
      <div className="sidebar-footer">
        <p>
          Drag & drop nodes onto the canvas
        </p>
      </div>
    </div>
  );
}
