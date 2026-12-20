import { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import { formatNPR } from '../../utils/nepal';

export default function RecordPaymentModal({ open, onClose, data }) {
  const { fees, submitRecordPayment } = useApp();
  const [selectedId, setSelectedId] = useState(data?.id || '');
  const [amountPaid, setAmountPaid] = useState(data ? String(data.balance || data.amount || '') : '');
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (open && data?.id) {
      setSelectedId(data.id);
      setAmountPaid(String(data.balance || data.amount || ''));
    }
  }, [open, data]);

  if (!open) return null;

  const unpaidFees = fees.filter(f => f.status !== 'paid');

  const handleSubmit = () => {
    if (!selectedId || !amountPaid) return;
    submitRecordPayment(selectedId, parseFloat(amountPaid), note.trim() || undefined, paymentMethod);
    setSelectedId(''); setAmountPaid(''); setNote(''); setPaymentMethod('CASH');
  };

  return (
    <div className="modal-backdrop open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">
        <div className="modal-title">Record Payment (NPR)</div>
        <div className="form-group-m">
          <label className="form-label-m">Fee Record</label>
          <select className="form-select-m" value={selectedId} onChange={e => {
            setSelectedId(e.target.value);
            const f = fees.find(x => x.id === e.target.value);
            if (f) setAmountPaid(String(f.balance || f.amount));
          }}>
            <option value="">— Select fee record —</option>
            {unpaidFees.map(f => <option key={f.id} value={f.id}>{f.title} ({f.studentName}) — {formatNPR(f.balance)} remaining</option>)}
          </select>
        </div>
        <div className="form-row-2">
          <div className="form-group-m">
            <label className="form-label-m">Amount Paid (Rs.)</label>
            <input className="form-input-m" type="number" min="1" step="1" placeholder="0" value={amountPaid} onChange={e => setAmountPaid(e.target.value)} />
          </div>
          <div className="form-group-m">
            <label className="form-label-m">Payment Method</label>
            <select className="form-select-m" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
              <option value="CASH">Cash</option>
              <option value="BANK_TRANSFER">Bank / QR Transfer</option>
              <option value="CHEQUE">Cheque</option>
              <option value="ONLINE">Online (eSewa / Khalti / Fonepay)</option>
            </select>
          </div>
        </div>
        <div className="form-group-m">
          <label className="form-label-m">Note (optional)</label>
          <input className="form-input-m" placeholder="e.g. Receipt #104 / Fonepay QR" value={note} onChange={e => setNote(e.target.value)} />
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={!selectedId || !amountPaid} style={{ background: '#15803d', borderColor: '#16a34a' }}>Record Payment</button>
        </div>
      </div>
    </div>
  );
}
