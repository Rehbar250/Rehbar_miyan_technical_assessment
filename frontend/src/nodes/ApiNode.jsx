// nodes/ApiNode.jsx
// HTTP API request node for making REST calls.

import { useState } from 'react';
import { BaseNode } from '../components/BaseNode';
import { useStore } from '../store';

export function ApiNode({ id, data, selected }) {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || '');
  const updateNodeField = useStore((s) => s.updateNodeField);

  const handleUrlChange = (e) => {
    setUrl(e.target.value);
    updateNodeField(id, 'url', e.target.value);
  };

  // Method color mapping
  const methodClassMap = {
    GET: 'active-get',
    POST: 'active-post',
    PUT: 'active-put',
    DELETE: 'active-delete',
  };

  return (
    <BaseNode
      id={id}
      title="API"
      icon="🔗"
      accentHex="#06b6d4"
      inputs={[
        { id: 'url', label: 'URL' },
        { id: 'headers', label: 'Headers' },
        { id: 'body', label: 'Body' },
      ]}
      outputs={[{ id: 'response', label: 'Response' }]}
      selected={selected}
      minWidth={240}
    >
      <div className="node-field-group">
        <div>
          <label className="node-field-label">
            Method
          </label>
          <div className="method-btn-group">
            {['GET', 'POST', 'PUT', 'DELETE'].map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMethod(m);
                  updateNodeField(id, 'method', m);
                }}
                className={`method-btn ${method === m ? methodClassMap[m] : ''}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="node-field-label">
            Endpoint URL
          </label>
          <input
            className="node-input font-mono text-11"
            type="text"
            value={url}
            onChange={handleUrlChange}
            placeholder="https://api.example.com/v1/..."
          />
        </div>
      </div>
    </BaseNode>
  );
}
