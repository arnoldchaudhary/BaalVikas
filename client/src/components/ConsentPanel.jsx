import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { requestJSON } from '../api';
import { API_BASE } from '../config';

const DEFAULT_CONSENT = { photoConsent: false, cctvConsent: false, aiConsent: false };

export default function ConsentPanel({ studentId, studentName, readOnly = false }) {
  const { showToast } = useApp();
  const [consent, setConsent] = useState(DEFAULT_CONSENT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!studentId) return;
    let active = true;
    setLoading(true);
    requestJSON(`${API_BASE}/consent`)
      .then((res) => {
        if (!active) return;
        const found = (res?.items || []).find((x) => x.studentId === studentId);
        setConsent(found
          ? { photoConsent: !!found.photoConsent, cctvConsent: !!found.cctvConsent, aiConsent: !!found.aiConsent }
          : DEFAULT_CONSENT);
      })
      .catch(() => {
        if (active) setConsent(DEFAULT_CONSENT);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [studentId]);

  const toggle = async (key) => {
    if (readOnly || saving || !studentId) return;
    const next = { ...consent, [key]: !consent[key] };
    setConsent(next);
    setSaving(true);
    try {
      await requestJSON(`${API_BASE}/consent/${studentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      });
      showToast('✓ Consent preferences saved');
    } catch (e) {
      setConsent(consent);
      showToast(e.message || 'Could not update consent');
    } finally {
      setSaving(false);
    }
  };

  const fields = [
    { key: 'photoConsent', label: 'Classroom Photo Sharing', desc: 'Allow teachers to share photos of your child inside BaalVikas.' },
    { key: 'cctvConsent', label: 'Live Classroom View (CCTV)', desc: 'Enable authorized live classroom view access for this profile.' },
    { key: 'aiConsent', label: 'AI Assistant Summary', desc: 'Allow the parent AI assistant to summarize your child’s daily updates.' },
  ];

  return (
    <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>
        <ShieldCheck size={16} /> Privacy &amp; Consent — {studentName}
      </div>
      {loading ? (
        <div style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 600 }}>Loading consent preferences...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          {fields.map((f) => (
            <label
              key={f.key}
              style={{
                display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px', borderRadius: 10,
                background: consent[f.key] ? 'var(--primary-pale)' : 'var(--surface2)',
                border: `1px solid ${consent[f.key] ? 'var(--primary-light)' : 'var(--border)'}`,
                cursor: readOnly ? 'default' : 'pointer', minHeight: 48,
              }}
            >
              <input
                type="checkbox"
                checked={consent[f.key]}
                disabled={readOnly || saving}
                onChange={() => toggle(f.key)}
                style={{ width: 18, height: 18, marginTop: 2, accentColor: '#2E7D6B', flexShrink: 0 }}
              />
              <span>
                <span style={{ display: 'block', fontSize: 12, fontWeight: 800, color: 'var(--text)' }}>{f.label}</span>
                <span style={{ display: 'block', fontSize: 11, color: 'var(--text2)', marginTop: 2, lineHeight: 1.35 }}>{f.desc}</span>
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
