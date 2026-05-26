// nodes/PdfNode.jsx
// PDF processing node for text extraction and table parsing.

import { useState } from 'react';
import { BaseNode } from '../components/BaseNode';
import { useStore } from '../store';

export function PdfNode({ id, data, selected }) {
  const [mode, setMode] = useState(data?.mode || 'extract');
  const updateNodeField = useStore((s) => s.updateNodeField);

  const handleModeChange = (e) => {
    setMode(e.target.value);
    updateNodeField(id, 'mode', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="PDF"
      icon="📄"
      accentHex="#d97706"
      inputs={[{ id: 'file', label: 'PDF File' }]}
      outputs={[
        { id: 'text', label: 'Extracted Text' },
        { id: 'metadata', label: 'Metadata' },
      ]}
      selected={selected}
    >
      <div className="node-field-group">
        <div>
          <label className="node-field-label">
            Mode
          </label>
          <select
            className="node-select"
            value={mode}
            onChange={handleModeChange}
          >
            <option value="extract">Extract Text</option>
            <option value="tables">Parse Tables</option>
            <option value="ocr">OCR Scan</option>
          </select>
        </div>
        {/* File drop area */}
        <div className="pdf-drop-area">
          <span>📎</span>
          <span>Drop PDF here</span>
        </div>
      </div>
    </BaseNode>
  );
}
