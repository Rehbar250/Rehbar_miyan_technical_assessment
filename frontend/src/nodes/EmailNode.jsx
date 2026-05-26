// nodes/EmailNode.jsx
// Email notification node for sending messages.

import { useState } from 'react';
import { BaseNode } from '../components/BaseNode';
import { useStore } from '../store';

export function EmailNode({ id, data, selected }) {
  const [recipient, setRecipient] = useState(data?.recipient || '');
  const [subject, setSubject] = useState(data?.subject || '');
  const updateNodeField = useStore((s) => s.updateNodeField);

  const handleRecipientChange = (e) => {
    setRecipient(e.target.value);
    updateNodeField(id, 'recipient', e.target.value);
  };

  const handleSubjectChange = (e) => {
    setSubject(e.target.value);
    updateNodeField(id, 'subject', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Email"
      icon="✉️"
      accentHex="#e11d48"
      inputs={[
        { id: 'to', label: 'Recipient' },
        { id: 'subject', label: 'Subject' },
        { id: 'body', label: 'Body' },
      ]}
      outputs={[{ id: 'status', label: 'Status' }]}
      selected={selected}
    >
      <div className="node-field-group">
        <div>
          <label className="node-field-label">
            To
          </label>
          <input
            className="node-input"
            type="email"
            value={recipient}
            onChange={handleRecipientChange}
            placeholder="user@example.com"
          />
        </div>
        <div>
          <label className="node-field-label">
            Subject
          </label>
          <input
            className="node-input"
            type="text"
            value={subject}
            onChange={handleSubjectChange}
            placeholder="Email subject..."
          />
        </div>
      </div>
    </BaseNode>
  );
}
