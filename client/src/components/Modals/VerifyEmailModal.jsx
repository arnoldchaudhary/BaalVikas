import { useEffect, useState } from 'react';
import { MailCheck } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { verifyEmail, resendVerification } from '../../api';
import OtpInput from '../OtpInput';

export default function VerifyEmailModal({ open, onClose }) {
  const { user, setUser, showToast } = useApp();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const id = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(id);
  }, [cooldown]);

  if (!open || !user?.email) return null;

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (code.length !== 6) {
      setError('Enter the 6-digit code from your email.');
      return;
    }
    setBusy(true);
    try {
      await verifyEmail(user.email, code);
      const updatedUser = { ...user, emailVerified: true };
      setUser(updatedUser);
      try {
        const stored = JSON.parse(localStorage.getItem('axion_profile') || '{}');
        if (stored.user) {
          stored.user = updatedUser;
          localStorage.setItem('axion_profile', JSON.stringify(stored));
        }
      } catch { /* ignore storage errors */ }
      setCode('');
      showToast('Email verified');
      onClose();
    } catch (err) {
      setError(err.message || 'Invalid or expired code.');
    } finally {
      setBusy(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0) return;
    setError('');
    setInfo('');
    try {
      const res = await resendVerification(user.email);
      setInfo(res.message || 'Verification code sent.');
      setCooldown(30);
    } catch (err) {
      setError(err.message || 'Could not send verification code.');
    }
  };

  return (
    <div className="modal-backdrop open" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="verify-email-title">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--primary-pale)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MailCheck size={20} />
          </div>
          <div className="modal-title" id="verify-email-title" style={{ marginBottom: 0 }}>Verify your email</div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 18, lineHeight: 1.5 }}>
          Enter the 6-digit code sent to <strong>{user.email}</strong>.
        </p>
        <form onSubmit={handleVerify} noValidate>
          <div style={{ marginBottom: 16 }}>
            <OtpInput value={code} onChange={setCode} disabled={busy} label="Email verification code" />
          </div>
          {error && (
            <div role="alert" style={{ background: 'var(--coral-pale)', color: 'var(--coral)', padding: '9px 12px', borderRadius: 8, fontSize: 12, fontWeight: 700, marginBottom: 12 }}>
              {error}
            </div>
          )}
          {info && (
            <div aria-live="polite" style={{ background: 'var(--primary-pale)', color: 'var(--primary)', padding: '9px 12px', borderRadius: 8, fontSize: 12, fontWeight: 700, marginBottom: 12 }}>
              {info}
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <button type="button" className="login-link-btn" onClick={handleResend} disabled={cooldown > 0}>
              {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Resend code'}
            </button>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={busy}>Later</button>
            <button type="submit" className="btn btn-primary" disabled={busy || code.length !== 6}>
              {busy ? 'Verifying...' : 'Verify Email'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
