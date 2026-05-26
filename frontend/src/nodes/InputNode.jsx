// nodes/InputNode.jsx
// Pipeline input node — receives data (Text or File) into the pipeline.

import { useState } from 'react';
import { BaseNode } from '../components/BaseNode';
import { useStore } from '../store';

export function InputNode({ id, data, selected }) {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );
  const [inputType, setInputType] = useState(data?.inputType || 'Text');
  const updateNodeField = useStore((s) => s.updateNodeField);

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
    updateNodeField(id, 'inputName', e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
    updateNodeField(id, 'inputType', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Input"
      icon="📥"
      accentHex="#10b981"
      outputs={[{ id: 'value', label: 'Value' }]}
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
            value={inputType}
            onChange={handleTypeChange}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
}
