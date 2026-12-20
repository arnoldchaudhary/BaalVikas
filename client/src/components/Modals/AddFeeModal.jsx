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

  if (!open) return null;

  const handleSubmit = () => {
    if (!title || !amount || !studentId) return;
    submitAddFee({
      title: title.trim(),
      amount: parseFloat(amount),
      studentId,
      term,
      dueDate: dueDate || undefined,
      description: description.trim() || undefined,
    });
    setTitle(''); setAmount(''); setStudentId(''); setTerm('MONTHLY'); setDueDate(''); setDescription('');
  };

  return (
    <div className="modal-backdrop open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">
        <div className="modal-title">Add Fee Record (NPR)</div>
        <div className="form-group-m">
          <label className="form-label-m">Fee Title</label>
          <input className="form-input-m" placeholder="e.g. Monthly Tuition Fee" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div className="form-row-2">
          <div className="form-group-m">
            <label className="form-label-m">Amount (Rs.)</label>
            <input className="form-input-m" type="number" min="1" step="1" placeholder="5000" value={amount} onChange={e => setAmount(e.target.value)} />
          </div>
          <div className="form-group-m">
            <label className="form-label-m">Term</label>
            <select className="form-select-m" value={term} onChange={e => setTerm(e.target.value)}>
              <option value="MONTHLY">Monthly</option>
              <option value="QUARTERLY">Quarterly</option>
              <option value="ANNUAL">Annual</option>
              <option value="ONE_TIME">One-Time</option>
            </select>
          </div>
        </div>
        <div className="form-group-m">
          <label className="form-label-m">Student</label>
          <select className="form-select-m" value={studentId} onChange={e => setStudentId(e.target.value)}>
            <option value="">— Select student —</option>
            {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.class})</option>)}
          </select>
        </div>
        <div className="form-group-m">
          <label className="form-label-m">Due Date (AD — shown with BS)</label>
          <input className="form-input-m" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
        </div>
        <div className="form-group-m">
          <label className="form-label-m">Description (optional)</label>
          <textarea className="form-textarea-m" placeholder="Additional details..." value={description} onChange={e => setDescription(e.target.value)} />
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={!title || !amount || !studentId}>Add Fee Record</button>
        </div>
      </div>
    </div>
  );
}
