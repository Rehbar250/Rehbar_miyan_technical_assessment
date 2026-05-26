// nodes/ImageNode.jsx
// Image processing node for resize, crop, and filter operations.

import { useState } from 'react';
import { BaseNode } from '../components/BaseNode';
import { useStore } from '../store';

export function ImageNode({ id, data, selected }) {
  const [operation, setOperation] = useState(data?.operation || 'resize');
  const updateNodeField = useStore((s) => s.updateNodeField);

  const handleOperationChange = (e) => {
    setOperation(e.target.value);
    updateNodeField(id, 'operation', e.target.value);
  };

  const opDescriptions = {
    resize: 'Scale image dimensions',
    crop: 'Trim image boundaries',
    filter: 'Apply visual effects',
    compress: 'Reduce file size',
  };

  return (
    <BaseNode
      id={id}
      title="Image"
      icon="🖼️"
      accentHex="#ec4899"
      inputs={[{ id: 'image', label: 'Image' }]}
      outputs={[{ id: 'processed', label: 'Processed' }]}
      selected={selected}
    >
      <div className="node-field-group">
        <div>
          <label className="node-field-label">
            Operation
          </label>
          <select
            className="node-select"
            value={operation}
            onChange={handleOperationChange}
          >
            <option value="resize">Resize</option>
            <option value="crop">Crop</option>
            <option value="filter">Filter</option>
            <option value="compress">Compress</option>
          </select>
        </div>
        {/* Operation description */}
        <div className="node-status-badge pink">
          <span className="node-status-text">
            {opDescriptions[operation]}
          </span>
        </div>
        {/* Preview placeholder */}
        <div className="image-preview-placeholder">
          <span>No preview</span>
        </div>
      </div>
    </BaseNode>
  );
}
