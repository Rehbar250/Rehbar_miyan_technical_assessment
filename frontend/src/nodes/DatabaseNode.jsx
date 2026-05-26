// nodes/DatabaseNode.jsx
// Database query node for SQL/NoSQL databases.

import { useState } from 'react';
import { BaseNode } from '../components/BaseNode';
import { useStore } from '../store';

export function DatabaseNode({ id, data, selected }) {
  const [dbType, setDbType] = useState(data?.dbType || 'PostgreSQL');
  const [connectionString, setConnectionString] = useState(data?.connectionString || '');
  const updateNodeField = useStore((s) => s.updateNodeField);

  const handleDbTypeChange = (e) => {
    setDbType(e.target.value);
    updateNodeField(id, 'dbType', e.target.value);
  };

  const handleConnectionChange = (e) => {
    setConnectionString(e.target.value);
    updateNodeField(id, 'connectionString', e.target.value);
  };

  const dbIcons = {
    PostgreSQL: '🐘',
    MySQL: '🐬',
    MongoDB: '🍃',
    Redis: '🔴',
  };

  return (
    <BaseNode
      id={id}
      title="Database"
      icon="🗄️"
      accentHex="#059669"
      inputs={[{ id: 'query', label: 'Query' }]}
      outputs={[{ id: 'results', label: 'Results' }]}
      selected={selected}
    >
      <div className="node-field-group">
        <div>
          <label className="node-field-label">
            Database Type
          </label>
          <select
            className="node-select"
            value={dbType}
            onChange={handleDbTypeChange}
          >
            {Object.keys(dbIcons).map((db) => (
              <option key={db} value={db}>
                {dbIcons[db]} {db}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="node-field-label">
            Connection
          </label>
          <input
            className="node-input font-mono text-11"
            type="text"
            value={connectionString}
            onChange={handleConnectionChange}
            placeholder="host:port/dbname"
          />
        </div>
        {/* Status indicator */}
        <div className="node-status-badge emerald">
          <span className="node-status-dot" />
          <span className="node-status-text">Disconnected</span>
        </div>
      </div>
    </BaseNode>
  );
}
