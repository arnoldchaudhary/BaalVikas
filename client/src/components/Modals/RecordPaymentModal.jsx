import { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import { formatNPR } from '../../utils/nepal';

export default function RecordPaymentModal({ open, onClose, data }) {
  const { fees, submitRecordPayment } = useApp();
  const [selectedId, setSelectedId] = useState(data?.id || '');
  const [amountPaid, setAmountPaid] = useState(data ? String(data.balance || data.amount || '') : '');
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setError('');
      if (data?.id) {
        setSelectedId(data.id);
        setAmountPaid(String(data.balance ?? data.amount ?? ''));
      }
    }
  }, [open, data]);

  if (!open) return null;

  const unpaidFees = fees.filter(f => f.status !== 'paid');
  const selectedFee = fees.find(f => f.id === selectedId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const parsed = parseFloat(amountPaid);
    if (!selectedId) {
      setError('Please select a fee record.');
      return;
    }
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError('Payment amount must be greater than 0.');
      return;
    }
    if (selectedFee && parsed > selectedFee.balance + 0.001) {
      setError(`Amount cannot exceed remaining balance of ${formatNPR(selectedFee.balance)}.`);
      return;
    }
    setSaving(true);
    try {
      await submitRecordPayment(selectedId, parsed, note.trim() || undefined, paymentMethod);
      setSelectedId(''); setAmountPaid(''); setNote(''); setPaymentMethod('CASH');
    } catch (err) {
      setError(err.message || 'Could not record payment.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop open" onClick={e => { if (e.target === e.currentTarget && !saving) onClose(); }}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="rec-pay-title">
        <div className="modal-title" id="rec-pay-title">Record Payment (NPR)</div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group-m">
            <label className="form-label-m" htmlFor="pay-fee">Fee Record</label>
            <select id="pay-fee" className="form-select-m" value={selectedId} onChange={e => {
              setSelectedId(e.target.value);
              setError('');
              const f = fees.find(x => x.id === e.target.value);
              if (f) setAmountPaid(String(f.balance ?? f.amount));
            }}>
              <option value="">— Select fee record —</option>
              {unpaidFees.map(f => <option key={f.id} value={f.id}>{f.title} ({f.studentName}) — {formatNPR(f.balance)} remaining</option>)}
            </select>
          </div>
          <div className="form-row-2">
            <div className="form-group-m">
              <label className="form-label-m" htmlFor="pay-amount">Amount Paid (Rs.)</label>
              <input id="pay-amount" className="form-input-m" type="number" min="1" step="any" max={selectedFee ? selectedFee.balance : undefined} placeholder="0" value={amountPaid} onChange={e => setAmountPaid(e.target.value)} />
            </div>
            <div className="form-group-m">
              <label className="form-label-m" htmlFor="pay-method">Payment Method</label>
              <select id="pay-method" className="form-select-m" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
                <option value="CASH">Cash</option>
                <option value="BANK_TRANSFER">Bank / eSewa / Khalti / Fonepay QR</option>
                <option value="CHEQUE">Cheque</option>
              </select>
            </div>
          </div>
          <div className="form-group-m">
            <label className="form-label-m" htmlFor="pay-note">Receipt / Reference Note (optional)</label>
            <input id="pay-note" className="form-input-m" placeholder="e.g. Receipt #104 / Fonepay QR ref" value={note} onChange={e => setNote(e.target.value)} />
          </div>
          {error && <div role="alert" style={{ background: 'var(--coral-pale)', color: 'var(--coral)', padding: '9px 12px', borderRadius: 8, fontSize: 12, fontWeight: 700, marginBottom: 12 }}>{error}</div>}
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={saving}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving || !selectedId || !amountPaid} style={{ background: '#15803d', borderColor: '#16a34a' }}>
              {saving ? 'Saving...' : 'Record Payment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
