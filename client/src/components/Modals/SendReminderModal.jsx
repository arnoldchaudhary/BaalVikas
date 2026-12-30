import { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import { formatNPR } from '../../utils/nepal';

export default function SendReminderModal({ open, onClose, data }) {
  const { fees, submitSendReminder } = useApp();
  const [selectedId, setSelectedId] = useState(data?.id || '');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setError('');
      if (data?.id) setSelectedId(data.id);
    }
  }, [open, data]);

  if (!open) return null;

  const unpaidFees = fees.filter(f => f.status !== 'paid');
  const selectedFee = fees.find(f => f.id === selectedId);
  const missingParent = selectedFee && !selectedFee.parentEmail;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!selectedId) {
      setError('Please select a fee record.');
      return;
    }
    setSaving(true);
    try {
      await submitSendReminder(selectedId, message.trim());
      setSelectedId(''); setMessage('');
    } catch (err) {
      setError(err.message || 'Could not send reminder.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop open" onClick={e => { if (e.target === e.currentTarget && !saving) onClose(); }}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="send-rem-title">
        <div className="modal-title" id="send-rem-title">Send In-App Fee Reminder</div>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 12, fontWeight: 600 }}>
          Delivered directly inside BaalVikas notifications (no phone/email sharing needed).
        </p>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group-m">
            <label className="form-label-m" htmlFor="rem-fee">Fee Record</label>
            <select id="rem-fee" className="form-select-m" value={selectedId} onChange={e => { setSelectedId(e.target.value); setError(''); }}>
              <option value="">— Select fee —</option>
              {unpaidFees.map(f => <option key={f.id} value={f.id}>{f.title} ({f.studentName}) — {formatNPR(f.balance)} outstanding</option>)}
            </select>
          </div>
          {missingParent && (
            <div style={{ background: 'var(--gold-pale)', color: '#7A4E00', padding: '9px 12px', borderRadius: 8, fontSize: 12, fontWeight: 700, marginBottom: 12 }}>
              This student has no linked parent account yet. Link a parent first to send an in-app reminder.
            </div>
          )}
          <div className="form-group-m">
            <label className="form-label-m" htmlFor="rem-msg">Reminder Message (optional)</label>
            <textarea id="rem-msg" className="form-textarea-m" style={{ minHeight: 80 }} placeholder="Leave blank for default NPR reminder message..." value={message} onChange={e => setMessage(e.target.value)} />
          </div>
          {error && <div role="alert" style={{ background: 'var(--coral-pale)', color: 'var(--coral)', padding: '9px 12px', borderRadius: 8, fontSize: 12, fontWeight: 700, marginBottom: 12 }}>{error}</div>}
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={saving}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving || !selectedId || missingParent}>
              {saving ? 'Sending...' : 'Send Reminder'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
