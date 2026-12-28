import { useEffect, useState } from 'react';
import {
  LogIn, Loader, X, Eye, EyeOff, ArrowLeft, MailCheck, KeyRound,
  MessageSquare, Calendar, Wallet,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import {
  register, forgotPassword, resetPassword, verifyEmail, resendVerification,
} from '../api';
import { t } from '../utils/nepal';
import OtpInput from '../components/OtpInput';

const ROLE_COLORS = {
  admin: { bg: 'var(--primary-pale)', col: 'var(--primary)', label: 'Administrator' },
  teacher: { bg: 'var(--sky-pale)', col: 'var(--sky)', label: 'Teacher' },
  parent: { bg: 'var(--coral-pale)', col: 'var(--coral)', label: 'Parent' },
};

function maskEmail(raw = '') {
  const [local, domain] = String(raw).trim().split('@');
  if (!local || !domain) return raw;
  if (local.length <= 2) return `${local[0]}•@${domain}`;
  return `${local[0]}${'•'.repeat(Math.min(local.length - 2, 4))}${local[local.length - 1]}@${domain}`;
}

export default function Login() {
  const { doLogin, lang, toggleLang } = useApp();
  const [mode, setMode] = useState('login'); // login | register | verify | forgot | reset
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [savedProfiles, setSavedProfiles] = useState(() => {
    try { return JSON.parse(localStorage.getItem('axion_saved_profiles')) || []; } catch { return []; }
  });

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const id = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(id);
  }, [cooldown]);

  const switchMode = (nextMode, { clearAlerts = true, clearCode = true } = {}) => {
    setMode(nextMode);
    if (clearAlerts) {
      setError('');
      setSuccess('');
    }
    if (clearCode) setCode('');
  };

  const handleQuickLogin = (profile) => {
    if (!profile.email || busy) return;
    setError('');
    setEmail(profile.email);
    setPassword('');
    setSuccess('Enter your password.');
  };

  const removeProfile = (targetEmail) => {
    const filtered = savedProfiles.filter((p) => p.email !== targetEmail);
    setSavedProfiles(filtered);
    try { localStorage.setItem('axion_saved_profiles', JSON.stringify(filtered)); } catch { /* ignore */ }
  };

  const clearAllProfiles = () => {
    localStorage.removeItem('axion_saved_profiles');
    localStorage.removeItem('axion_token');
    localStorage.removeItem('axion_profile');
    localStorage.removeItem('axion_last_email');
    localStorage.removeItem('axion_seed_done');
    setSavedProfiles([]);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!email.trim() || !password) {
      setError('Enter both your email and password.');
      return;
    }
    setBusy(true);
    try {
      await doLogin(email.trim(), password);
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
      setBusy(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const cleanEmail = email.trim().toLowerCase();
    if (!name.trim() || !cleanEmail || !password) {
      setError('Fill in your name, email, and password.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      const res = await register(name.trim(), cleanEmail, password, 'PARENT');
      setEmail(cleanEmail);
      setPassword('');
      setConfirmPassword('');
      setCooldown(res.emailSent ? 30 : 0);
      setSuccess(res.message || 'Account created. Enter the 6-digit code sent to your email.');
      switchMode('verify', { clearAlerts: false });
    } catch (err) {
      setError(err.message || 'Could not create account.');
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyEmail = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (code.length !== 6) {
      setError('Enter the 6-digit code from your email.');
      return;
    }
    setBusy(true);
    try {
      await verifyEmail(email.trim().toLowerCase(), code);
      setSuccess('Email verified. Sign in to continue.');
      switchMode('login', { clearAlerts: false });
    } catch (err) {
      setError(err.message || 'Invalid or expired code.');
    } finally {
      setBusy(false);
    }
  };

  const handleResendVerify = async () => {
    if (cooldown > 0 || !email.trim()) return;
    setError('');
    setSuccess('');
    try {
      const res = await resendVerification(email.trim().toLowerCase());
      setSuccess(res.message || 'We sent a new 6-digit verification code.');
      setCooldown(30);
    } catch (err) {
      setError(err.message || 'Could not resend code right now.');
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      setError('Enter your account email.');
      return;
    }
    setBusy(true);
    try {
      const res = await forgotPassword(cleanEmail);
      setEmail(cleanEmail);
      setCooldown(30);
      setSuccess(res.message || 'If an account exists for that email, we sent a 6-digit reset code.');
      switchMode('reset', { clearAlerts: false });
    } catch (err) {
      setError(err.message || 'Could not send reset code.');
    } finally {
      setBusy(false);
    }
  };

  const handleResendReset = async () => {
    if (cooldown > 0 || !email.trim()) return;
    setError('');
    setSuccess('');
    try {
      const res = await forgotPassword(email.trim().toLowerCase());
      setSuccess(res.message || 'If an account exists for that email, we sent a new 6-digit code.');
      setCooldown(30);
    } catch (err) {
      setError(err.message || 'Could not resend reset code.');
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (code.length !== 6) {
      setError('Enter the 6-digit code from your email.');
      return;
    }
    if (password.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      await resetPassword(email.trim().toLowerCase(), code, password);
      setPassword('');
      setConfirmPassword('');
      setSuccess('Password reset. Sign in with your new password.');
      switchMode('login', { clearAlerts: false });
    } catch (err) {
      setError(err.message || 'Invalid or expired code.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-form-pane">
        <div className="auth-topbar">
          <div className="auth-brand-inline">
            <img src="/favicon.svg" alt="BaalVikas" width={30} height={30} style={{ borderRadius: 8 }} />
            <span><span style={{ color: 'var(--primary)' }}>Baal</span><span style={{ color: 'var(--gold)' }}>Vikas</span></span>
          </div>
          <button type="button" className="auth-lang-btn" onClick={toggleLang} aria-label="Switch language">
            {lang === 'en' ? 'ने' : 'EN'}
          </button>
        </div>

        <div className="auth-form-wrap">
          {error && <div className="auth-alert auth-alert-error" role="alert">{error}</div>}
          {success && <div className="auth-alert auth-alert-info" aria-live="polite">{success}</div>}

          {mode === 'login' && (
            <>
              <h1 className="auth-heading">{t('authSignInTitle', lang)}</h1>
              <p className="auth-sub">{t('authSignInSub', lang)}</p>

              {savedProfiles.length > 0 && (
                <div style={{ marginBottom: 18 }}>
                  <div className="form-label" style={{ marginBottom: 8 }}>Quick Access</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {savedProfiles.map((p) => {
                      const rc = ROLE_COLORS[p.role] || ROLE_COLORS.admin;
                      return (
                        <div className="auth-profile-row" key={p.email}>
                          <button
                            type="button"
                            className="auth-profile-btn"
                            style={{ background: rc.bg }}
                            disabled={busy}
                            onClick={() => handleQuickLogin(p)}
                          >
                            <span style={{ width: 34, height: 34, borderRadius: 10, background: rc.col, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, flexShrink: 0 }}>
                              {p.avi || p.name?.substring(0, 2).toUpperCase() || '??'}
                            </span>
                            <span style={{ flex: 1, minWidth: 0 }}>
                              <span style={{ display: 'block', fontSize: 13, fontWeight: 800, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</span>
                              <span style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.email}</span>
                            </span>
                            <LogIn size={15} style={{ color: rc.col, flexShrink: 0 }} />
                          </button>
                          <button
                            type="button"
                            className="auth-profile-remove"
                            aria-label={`Remove ${p.email}`}
                            onClick={() => removeProfile(p.email)}
                          >
                            <X size={14} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  <div className="auth-divider"><span>or sign in with email</span></div>
                </div>
              )}

              <form onSubmit={handleLogin} noValidate>
                <div className="form-group">
                  <label className="form-label" htmlFor="login-email">{t('authEmailLabel', lang)}</label>
                  <input
                    id="login-email"
                    className="auth-input"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@school.edu"
                  />
                </div>
                <div className="form-group">
                  <div className="auth-label-row">
                    <label className="form-label" htmlFor="login-password" style={{ marginBottom: 0 }}>{t('authPasswordLabel', lang)}</label>
                    <button
                      type="button"
                      className="login-link-btn"
                      onClick={() => switchMode('forgot')}
                    >
                      {t('authForgotLink', lang)}
                    </button>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="login-password"
                      className="auth-input"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      style={{ paddingRight: 46 }}
                    />
                    <button
                      type="button"
                      className="auth-pw-toggle"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((v) => !v)}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>
                <button type="submit" className="auth-submit-btn" disabled={busy}>
                  {busy ? <><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Signing in...</> : t('authSignInBtn', lang)}
                </button>
              </form>

              <p style={{ textAlign: 'center', marginTop: 18, fontSize: 13, fontWeight: 600, color: 'var(--text3)' }}>
                {t('authNoAccount', lang)}{' '}
                <button type="button" className="login-link-btn" onClick={() => { setPassword(''); setConfirmPassword(''); switchMode('register'); }}>
                  {t('authCreateOne', lang)}
                </button>
              </p>

              {savedProfiles.length > 0 && (
                <div style={{ marginTop: 10, textAlign: 'center' }}>
                  <button type="button" className="login-link-btn" style={{ color: 'var(--text3)', fontSize: 12 }} onClick={clearAllProfiles}>
                    Clear saved accounts
                  </button>
                </div>
              )}
            </>
          )}

          {mode === 'register' && (
            <>
              <h1 className="auth-heading">{t('authRegisterTitle', lang)}</h1>
              <div className="auth-alert auth-alert-info" style={{ marginTop: 8, marginBottom: 18 }}>
                {t('authRegisterNote', lang)}
              </div>
              <form onSubmit={handleRegister} noValidate>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-name">{t('authFullNameLabel', lang)}</label>
                  <input
                    id="reg-name"
                    className="auth-input"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Sita Shrestha"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-email">{t('authEmailLabel', lang)}</label>
                  <input
                    id="reg-email"
                    className="auth-input"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="parent@example.com"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-password">{t('authPasswordLabel', lang)} (min 8 chars)</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="reg-password"
                      className="auth-input"
                      type={showNewPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 8 characters"
                      style={{ paddingRight: 46 }}
                    />
                    <button
                      type="button"
                      className="auth-pw-toggle"
                      aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowNewPassword((v) => !v)}
                    >
                      {showNewPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-confirm">{t('authConfirmPasswordLabel', lang)}</label>
                  <input
                    id="reg-confirm"
                    className="auth-input"
                    type={showNewPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                  />
                </div>
                <button type="submit" className="auth-submit-btn" disabled={busy}>
                  {busy ? <><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Creating account...</> : t('authCreateBtn', lang)}
                </button>
              </form>
              <p style={{ textAlign: 'center', marginTop: 18, fontSize: 13, fontWeight: 600, color: 'var(--text3)' }}>
                {t('authHaveAccount', lang)}{' '}
                <button type="button" className="login-link-btn" onClick={() => { setPassword(''); setConfirmPassword(''); switchMode('login'); }}>
                  {t('authSignInBtn', lang)}
                </button>
              </p>
            </>
          )}

          {mode === 'verify' && (
            <>
              <div className="auth-icon-circle"><MailCheck size={24} /></div>
              <h1 className="auth-heading">{t('authVerifyTitle', lang)}</h1>
              <p className="auth-sub">
                Enter the 6-digit code sent to <strong>{maskEmail(email)}</strong>.{' '}
                <button type="button" className="login-link-btn" onClick={() => switchMode('register')}>
                  {t('authChangeEmail', lang)}
                </button>
              </p>
              <form onSubmit={handleVerifyEmail} noValidate>
                <div style={{ marginBottom: 18 }}>
                  <OtpInput value={code} onChange={setCode} disabled={busy} label="Email verification code" />
                </div>
                <button type="submit" className="auth-submit-btn" disabled={busy || code.length !== 6}>
                  {busy ? <><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Verifying...</> : t('authVerifyBtn', lang)}
                </button>
              </form>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, gap: 8, flexWrap: 'wrap' }}>
                <button type="button" className="login-link-btn" onClick={handleResendVerify} disabled={cooldown > 0}>
                  {cooldown > 0 ? `Resend in ${cooldown}s` : t('authResendCode', lang)}
                </button>
                <button type="button" className="login-link-btn" style={{ color: 'var(--text3)' }} onClick={() => switchMode('login')}>
                  {t('authSkipVerify', lang)}
                </button>
              </div>
            </>
          )}

          {mode === 'forgot' && (
            <>
              <div className="auth-icon-circle"><KeyRound size={24} /></div>
              <h1 className="auth-heading">{t('authForgotTitle', lang)}</h1>
              <p className="auth-sub">{t('authForgotSub', lang)}</p>
              <form onSubmit={handleForgotSubmit} noValidate>
                <div className="form-group">
                  <label className="form-label" htmlFor="forgot-email">{t('authEmailLabel', lang)}</label>
                  <input
                    id="forgot-email"
                    className="auth-input"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@school.edu"
                    autoFocus
                  />
                </div>
                <button type="submit" className="auth-submit-btn" disabled={busy}>
                  {busy ? <><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Sending...</> : t('authSendCodeBtn', lang)}
                </button>
              </form>
              <div style={{ marginTop: 18 }}>
                <button type="button" className="login-link-btn" onClick={() => switchMode('login')} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <ArrowLeft size={14} /> {t('authBackToSignIn', lang)}
                </button>
              </div>
            </>
          )}

          {mode === 'reset' && (
            <>
              <div className="auth-icon-circle"><KeyRound size={24} /></div>
              <h1 className="auth-heading">{t('authResetTitle', lang)}</h1>
              <p className="auth-sub">
                Sent to <strong>{maskEmail(email)}</strong>.{' '}
                <button type="button" className="login-link-btn" onClick={() => switchMode('forgot')}>
                  {t('authChangeEmail', lang)}
                </button>
              </p>
              <form onSubmit={handleResetSubmit} noValidate>
                <div className="form-group">
                  <label className="form-label">6-digit code</label>
                  <OtpInput value={code} onChange={setCode} disabled={busy} label="Password reset code" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reset-password">New password (min 8 chars)</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="reset-password"
                      className="auth-input"
                      type={showNewPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 8 characters"
                      style={{ paddingRight: 46 }}
                    />
                    <button
                      type="button"
                      className="auth-pw-toggle"
                      aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowNewPassword((v) => !v)}
                    >
                      {showNewPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reset-confirm">{t('authConfirmPasswordLabel', lang)}</label>
                  <input
                    id="reset-confirm"
                    className="auth-input"
                    type={showNewPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                  />
                </div>
                <button type="submit" className="auth-submit-btn" disabled={busy || code.length !== 6}>
                  {busy ? <><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Resetting...</> : t('authResetBtn', lang)}
                </button>
              </form>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, gap: 8, flexWrap: 'wrap' }}>
                <button type="button" className="login-link-btn" onClick={handleResendReset} disabled={cooldown > 0}>
                  {cooldown > 0 ? `Resend in ${cooldown}s` : t('authResendCode', lang)}
                </button>
                <button type="button" className="login-link-btn" onClick={() => { setPassword(''); setConfirmPassword(''); switchMode('login'); }} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text3)' }}>
                  <ArrowLeft size={14} /> {t('authBackToSignIn', lang)}
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <aside className="auth-brand-pane" aria-label="About BaalVikas">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src="/favicon.svg" alt="" width={40} height={40} style={{ borderRadius: 12, boxShadow: '0 6px 18px rgba(0,0,0,0.18)' }} />
            <span style={{ fontFamily: "'Playfair Display','Noto Sans Devanagari',serif", fontSize: 24, fontWeight: 800, letterSpacing: -0.3 }}>
              Baal<span style={{ color: '#F4A91F' }}>Vikas</span>
            </span>
          </div>
          <h2 className="auth-hero-title">{t('authHeroTitle', lang)}</h2>
          <div className="auth-features">
            <div className="auth-feature">
              <div className="auth-feature-icon"><MessageSquare size={18} /></div>
              <div>
                <div className="auth-feature-title">Private in-app messaging</div>
                <div className="auth-feature-desc">No phone numbers or personal emails shared between families and staff.</div>
              </div>
            </div>
            <div className="auth-feature">
              <div className="auth-feature-icon"><Calendar size={18} /></div>
              <div>
                <div className="auth-feature-title">Bikram Sambat &amp; AD dates</div>
                <div className="auth-feature-desc">Daily Montessori logs, attendance, and school notices built for Nepal.</div>
              </div>
            </div>
            <div className="auth-feature">
              <div className="auth-feature-icon"><Wallet size={18} /></div>
              <div>
                <div className="auth-feature-title">Clear NPR fee ledger</div>
                <div className="auth-feature-desc">Track tuition balances and receive in-app fee reminders in one place.</div>
              </div>
            </div>
          </div>
        </div>
        <div className="auth-brand-foot">Montessori Management · Nepal</div>
      </aside>
    </div>
  );
}
