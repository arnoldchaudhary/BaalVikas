import { useState } from 'react';
import { useApp } from '../../contexts/AppContext';

export default function AddFeeModal({ open, onClose }) {
  const { students, submitAddFee } = useApp();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [studentId, setStudentId] = useState('');
  const [term, setTerm] = useState('MONTHLY');
  const [dueDate, setDueDate] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const parsedAmount = parseFloat(amount);
    if (!title.trim() || !studentId) {
      setError('Fee title and student are required.');
      return;
    }
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('Amount must be greater than 0.');
      return;
    }
    setSaving(true);
    try {
      await submitAddFee({
        title: title.trim(),
        amount: parsedAmount,
        studentId,
        term,
        dueDate: dueDate || undefined,
        description: description.trim() || undefined,
      });
      setTitle(''); setAmount(''); setStudentId(''); setTerm('MONTHLY'); setDueDate(''); setDescription('');
    } catch (err) {
      setError(err.message || 'Could not add fee.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop open" onClick={e => { if (e.target === e.currentTarget && !saving) onClose(); }}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="add-fee-title">
        <div className="modal-title" id="add-fee-title">Add Fee Record (NPR)</div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group-m">
            <label className="form-label-m" htmlFor="fee-title">Fee Title</label>
            <input id="fee-title" className="form-input-m" placeholder="e.g. Monthly Tuition Fee" value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div className="form-row-2">
            <div className="form-group-m">
              <label className="form-label-m" htmlFor="fee-amount">Amount (Rs.)</label>
              <input id="fee-amount" className="form-input-m" type="number" min="1" step="any" placeholder="5000" value={amount} onChange={e => setAmount(e.target.value)} />
            </div>
            <div className="form-group-m">
              <label className="form-label-m" htmlFor="fee-term">Term</label>
              <select id="fee-term" className="form-select-m" value={term} onChange={e => setTerm(e.target.value)}>
                <option value="MONTHLY">Monthly</option>
                <option value="QUARTERLY">Quarterly</option>
                <option value="ANNUAL">Annual</option>
                <option value="ONE_TIME">One-Time</option>
              </select>
            </div>
          </div>
          <div className="form-group-m">
            <label className="form-label-m" htmlFor="fee-student">Student</label>
            <select id="fee-student" className="form-select-m" value={studentId} onChange={e => setStudentId(e.target.value)}>
              <option value="">— Select student —</option>
              {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.class})</option>)}
            </select>
          </div>
          <div className="form-group-m">
            <label className="form-label-m" htmlFor="fee-due">Due Date (AD — shown with BS)</label>
            <input id="fee-due" className="form-input-m" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
          </div>
          <div className="form-group-m">
            <label className="form-label-m" htmlFor="fee-desc">Description (optional)</label>
            <textarea id="fee-desc" className="form-textarea-m" placeholder="Additional details..." value={description} onChange={e => setDescription(e.target.value)} />
          </div>
          {error && <div role="alert" style={{ background: 'var(--coral-pale)', color: 'var(--coral)', padding: '9px 12px', borderRadius: 8, fontSize: 12, fontWeight: 700, marginBottom: 12 }}>{error}</div>}
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={saving}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving || !title.trim() || !amount || !studentId}>
              {saving ? 'Saving...' : 'Add Fee Record'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
