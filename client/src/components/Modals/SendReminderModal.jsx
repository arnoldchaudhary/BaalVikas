import { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import { formatNPR } from '../../utils/nepal';

export default function SendReminderModal({ open, onClose, data }) {
  const { fees, submitSendReminder } = useApp();
  const [selectedId, setSelectedId] = useState(data?.id || '');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (open && data?.id) setSelectedId(data.id);
  }, [open, data]);

  if (!open) return null;

  const unpaidFees = fees.filter(f => f.status !== 'paid');

  const handleSubmit = () => {
    if (!selectedId) return;
    submitSendReminder(selectedId, message.trim());
    setSelectedId(''); setMessage('');
  };

  return (
    <div className="modal-backdrop open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">
        <div className="modal-title">Send In-App Fee Reminder</div>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 12, fontWeight: 600 }}>
          Delivered directly inside BaalVikas notifications (no phone/email sharing needed).
        </p>
        <div className="form-group-m">
          <label className="form-label-m">Fee Record</label>
          <select className="form-select-m" value={selectedId} onChange={e => setSelectedId(e.target.value)}>
            <option value="">— Select fee —</option>
            {unpaidFees.map(f => <option key={f.id} value={f.id}>{f.title} ({f.studentName}) — {formatNPR(f.balance)} outstanding</option>)}
          </select>
        </div>
        <div className="form-group-m">
          <label className="form-label-m">Reminder Message (optional)</label>
          <textarea className="form-textarea-m" style={{ minHeight: 80 }} placeholder="Leave blank for default NPR reminder message..." value={message} onChange={e => setMessage(e.target.value)} />
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={!selectedId}>Send Reminder</button>
        </div>
      </div>
    </div>
  );
}
