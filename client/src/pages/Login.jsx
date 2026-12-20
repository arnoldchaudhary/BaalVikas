import { useState } from 'react';
import { LogIn, Loader, X, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { register } from '../api';

const ROLE_COLORS = {
  admin: { bg: 'var(--primary-pale)', col: 'var(--primary)', label: 'Administrator' },
  teacher: { bg: 'var(--sky-pale)', col: 'var(--sky)', label: 'Teacher' },
  parent: { bg: 'var(--coral-pale)', col: 'var(--coral)', label: 'Parent' },
};

export default function Login() {
  const { doLogin, setCurrentRole, setUser, setIsLoggedIn, setCurrentMsgId, refreshData, addSavedProfile, setAllEligibleUsers } = useApp();
  const [mode, setMode] = useState('login');
  const [role] = useState('parent');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);

  const savedProfiles = (() => {
    try { return JSON.parse(localStorage.getItem('axion_saved_profiles')) || []; } catch { return []; }
  })();

  const handleLogin = async () => {
    setError('');
    if (!email || !password) { setError('Email and password required'); return; }
    setBusy(true);
    try {
      await doLogin(email, password);
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };

  const handleQuickLogin = (p) => {
    if (!p.email) return;
    setError('');
    setEmail(p.email);
    setPassword('');
    setSuccess('Email filled — enter your password to sign in.');
  };

  const removeProfile = (email, e) => {
    e.stopPropagation();
    try {
      const list = JSON.parse(localStorage.getItem('axion_saved_profiles')) || [];
      const filtered = list.filter(p => p.email !== email);
      localStorage.setItem('axion_saved_profiles', JSON.stringify(filtered));
      window.location.reload();
    } catch {}
  };

  const clearAllProfiles = () => {
    localStorage.removeItem('axion_saved_profiles');
    localStorage.removeItem('axion_token');
    localStorage.removeItem('axion_profile');
    localStorage.removeItem('axion_last_email');
    localStorage.removeItem('axion_last_pass');
    localStorage.removeItem('axion_seed_done');
    window.location.reload();
  };

  const handleRegister = async () => {
    setError('');
    if (!name || !email || !password) { setError('All fields are required'); return; }
    try {
      await register(name, email, password, role.toUpperCase());
      setSuccess('Account created! Please sign in.');
      setMode('login');
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div id="login-screen">
      <div className="login-card" style={{ display: mode === 'login' ? 'block' : 'none', padding: '40px 40px 32px' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <img src="/favicon.svg" alt="BaalVikas logo" width={52} height={52} style={{ borderRadius: 14, display: 'block', margin: '0 auto 12px' }} />
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 800, color: 'var(--text)', letterSpacing: -0.5 }}><span style={{ color: 'var(--primary)' }}>Baal</span><span style={{ color: 'var(--gold)' }}>Vikas</span></div>
          <div style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 600, marginTop: 2 }}>Montessori Management · Nepal</div>
        </div>

        {savedProfiles.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10, paddingLeft: 2 }}>
              Quick Access
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {savedProfiles.map((p, i) => {
                const rc = ROLE_COLORS[p.role] || ROLE_COLORS.admin;
                return (
                  <div key={p.email + i} onClick={() => handleQuickLogin(p)}
                    style={{
                      cursor: busy ? 'default' : 'pointer', padding: '10px 12px', borderRadius: 12,
                      background: rc.bg, border: '1px solid transparent',
                      display: 'flex', alignItems: 'center', gap: 10,
                      opacity: busy ? 0.5 : 1, transition: 'all .15s',
                    }}
                    onMouseEnter={e => { if (!busy) { e.currentTarget.style.borderColor = rc.col; } }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'transparent'; }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: rc.col, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
                      {p.avi || p.name?.substring(0, 2).toUpperCase() || '??'}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--text)' }}>{p.name}</div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text3)' }}>{p.email}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <div style={{ width: 28, height: 28, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: rc.col }}>
                        {busy ? <Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> : <LogIn size={14} />}
                      </div>
                      <div onClick={(e) => removeProfile(p.email, e)}
                        style={{ width: 24, height: 24, borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'all .12s' }}
                        onMouseEnter={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.background = 'rgba(232,97,74,0.12)'; }}
                        onMouseLeave={e => { e.currentTarget.style.opacity = '0'; e.currentTarget.style.background = 'transparent'; }}>
                        <X size={12} style={{ color: 'var(--coral)' }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ position: 'relative', marginBottom: 20 }}>
          <div style={{ borderTop: '1px solid var(--border)', height: 1 }} />
          <div style={{ position: 'absolute', top: -7, left: '50%', transform: 'translateX(-50%)', background: '#fff', padding: '0 10px', fontSize: 11, fontWeight: 600, color: 'var(--text3)' }}>
            {savedProfiles.length > 0 ? 'or sign in manually' : 'sign in'}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@school.edu" style={{ background: 'var(--surface2)', border: '1px solid var(--border)', fontSize: 13 }} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <div style={{ position: 'relative' }}>
            <input className="form-input" type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" style={{ background: 'var(--surface2)', border: '1px solid var(--border)', fontSize: 13, paddingRight: 36 }} />
            <span onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'var(--text3)', display: 'flex', alignItems: 'center' }}>
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </span>
          </div>
        </div>
        {error && <div style={{ marginBottom: 12, padding: '10px 14px', borderRadius: 10, fontSize: 12, fontWeight: 600, textAlign: 'center', background: 'var(--coral-pale)', color: 'var(--coral)' }}>{error}</div>}
        {success && <div style={{ marginBottom: 12, padding: '10px 14px', borderRadius: 10, fontSize: 12, fontWeight: 600, textAlign: 'center', background: 'var(--primary-pale)', color: 'var(--primary)' }}>{success}</div>}
        <button className="btn-login" onClick={handleLogin} disabled={busy} style={{ opacity: busy ? 0.6 : 1, borderRadius: 12, padding: '12px', fontSize: 14 }}>
          {busy ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Signing in...</span> : 'Sign In'}
        </button>
        <div style={{ textAlign: 'center', marginTop: 14, fontSize: 12, fontWeight: 600, color: 'var(--text3)' }}>
          Don't have an account? <span style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 700 }} onClick={() => { setMode('register'); setError(''); setSuccess(''); }}>Create one</span>
        </div>
        {savedProfiles.length > 0 && (
          <div style={{ marginTop: 12, textAlign: 'center' }}>
            <span style={{ color: 'var(--text3)', fontSize: 11, cursor: 'pointer', fontWeight: 600, opacity: 0.5, transition: 'opacity .15s' }}
              onMouseEnter={e => e.currentTarget.style.opacity = '1'}
              onMouseLeave={e => e.currentTarget.style.opacity = '0.5'}
              onClick={clearAllProfiles}>
              Clear saved accounts
            </span>
          </div>
        )}
      </div>

      <div className="login-card" style={{ display: mode === 'register' ? 'block' : 'none', padding: '40px 40px 32px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <img src="/favicon.svg" alt="BaalVikas logo" width={52} height={52} style={{ borderRadius: 14, display: 'block', margin: '0 auto 12px' }} />
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 800, color: 'var(--text)', letterSpacing: -0.5 }}><span style={{ color: 'var(--primary)' }}>Baal</span><span style={{ color: 'var(--gold)' }}>Vikas</span></div>
          <div style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 600, marginTop: 2 }}>Create your parent account</div>
        </div>
        <div style={{ marginBottom: 16, padding: '10px 12px', borderRadius: 10, background: 'var(--primary-pale)', color: 'var(--primary)', fontSize: 12, fontWeight: 700, textAlign: 'center' }}>
          Parent self-signup · Staff accounts are created by your school Admin.
        </div>
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input className="form-input" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" style={{ background: 'var(--surface2)', border: '1px solid var(--border)', fontSize: 13 }} />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@school.edu" style={{ background: 'var(--surface2)', border: '1px solid var(--border)', fontSize: 13 }} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <div style={{ position: 'relative' }}>
            <input className="form-input" type={showRegPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" style={{ background: 'var(--surface2)', border: '1px solid var(--border)', fontSize: 13, paddingRight: 36 }} />
            <span onClick={() => setShowRegPassword(!showRegPassword)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'var(--text3)', display: 'flex', alignItems: 'center' }}>
              {showRegPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </span>
          </div>
        </div>
        {error && <div style={{ marginBottom: 12, padding: '10px 14px', borderRadius: 10, fontSize: 12, fontWeight: 600, textAlign: 'center', background: 'var(--coral-pale)', color: 'var(--coral)' }}>{error}</div>}
        {success && <div style={{ marginBottom: 12, padding: '10px 14px', borderRadius: 10, fontSize: 12, fontWeight: 600, textAlign: 'center', background: 'var(--primary-pale)', color: 'var(--primary)' }}>{success}</div>}
        <button className="btn-login" onClick={handleRegister} style={{ borderRadius: 12, padding: '12px', fontSize: 14 }}>Create Account</button>
        <div style={{ textAlign: 'center', marginTop: 14, fontSize: 12, fontWeight: 600, color: 'var(--text3)' }}>
          Already have an account? <span style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 700 }} onClick={() => { setMode('login'); setError(''); setSuccess(''); }}>Sign In</span>
        </div>
      </div>
    </div>
  );
}
