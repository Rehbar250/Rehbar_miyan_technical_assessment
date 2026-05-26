// nodes/OutputNode.jsx
// Pipeline output node — exports data from the pipeline.

import { useState } from 'react';
import { BaseNode } from '../components/BaseNode';
import { useStore } from '../store';

export function OutputNode({ id, data, selected }) {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');
  const updateNodeField = useStore((s) => s.updateNodeField);

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
    updateNodeField(id, 'outputName', e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
    updateNodeField(id, 'outputType', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Output"
      icon="📤"
      accentHex="#f59e0b"
      inputs={[{ id: 'value', label: 'Value' }]}
      selected={selected}
    >
      <div className="node-field-group">
        <div>
          <label className="node-field-label">
            Name
          </label>
          <input
            className="node-input"
            type="text"
            value={currName}
            onChange={handleNameChange}
            placeholder="Enter name..."
          />
        </div>
        <div>
          <label className="node-field-label">
            Type
          </label>
          <select
            className="node-select"
            value={outputType}
            onChange={handleTypeChange}
          >
            <option value="Text">Text</option>
            <option value="Image">Image</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
}
