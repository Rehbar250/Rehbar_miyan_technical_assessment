// nodes/TextNode.jsx
// Text template node with dynamic {{variable}} parsing and auto-resizing textarea.
// Automatically generates input handles for each detected variable.

import { useState, useEffect } from 'react';
import { BaseNode } from '../components/BaseNode';
import { useVariableParser } from '../hooks/useVariableParser';
import { useAutoResize } from '../hooks/useAutoResize';
import { useStore } from '../store';

export function TextNode({ id, data, selected }) {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const updateNodeField = useStore((s) => s.updateNodeField);

  // Parse variables from template text
  const variables = useVariableParser(currText);

  // Auto-resize textarea
  const { textareaRef, triggerResize } = useAutoResize({ minHeight: 60, maxHeight: 200 });

  // Trigger resize on initial render and when text changes
  useEffect(() => {
    triggerResize();
  }, [currText, triggerResize]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
    updateNodeField(id, 'text', e.target.value);
    triggerResize();
  };

  // Build dynamic input handles from parsed variables
  const dynamicInputs = variables.map((varName) => ({
    id: varName,
    label: varName,
  }));

  return (
    <BaseNode
      id={id}
      title="Text"
      icon="📝"
      accentHex="#3b82f6"
      inputs={dynamicInputs}
      outputs={[{ id: 'output', label: 'Output' }]}
      selected={selected}
      minWidth={240}
    >
      <div className="node-field-group">
        <div>
          <label className="node-field-label">
            Template
          </label>
          <textarea
            ref={textareaRef}
            className="node-textarea"
            value={currText}
            onChange={handleTextChange}
            placeholder="Type text with {{variables}}..."
          />
        </div>

        {/* Variable pills — visual feedback */}
        {variables.length > 0 && (
          <div className="variable-pills">
            {variables.map((v) => (
              <span key={v} className="variable-pill">
                <span className="variable-pill-dot" />
                {v}
              </span>
            ))}
          </div>
        )}
      </div>
    </BaseNode>
  );
}
