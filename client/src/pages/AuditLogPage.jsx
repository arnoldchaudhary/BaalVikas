import { useEffect, useState, useCallback } from 'react';
import { ShieldCheck, RefreshCw } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { requestJSON } from '../api';
import { API_BASE } from '../config';
import { formatDualDate } from '../utils/nepal';

const ACTION_TAG = {
  FEE_PAYMENT: 'tag-green',
  FEE_DELETED: 'tag-red',
  STUDENT_DELETED: 'tag-red',
  COMPLAINT_RESOLVED: 'tag-green',
  COMPLAINT_ESCALATED: 'tag-orange',
  CONSENT_UPDATED: 'tag-blue',
  MILESTONE_UPDATED: 'tag-gold',
  PASSWORD_CHANGED: 'tag-blue',
  PASSWORD_RESET: 'tag-orange',
  EMAIL_VERIFIED: 'tag-green',
};

export default function AuditLogPage() {
  const { currentRole, lang } = useApp();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await requestJSON(`${API_BASE}/audit?limit=100`);
      setItems(Array.isArray(res?.items) ? res.items : []);
    } catch (e) {
      setError(e.message || 'Could not load audit log');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (currentRole === 'admin') load();
  }, [currentRole, load]);

  if (currentRole !== 'admin') {
    return (
      <div className="empty-state">
        <ShieldCheck size={44} style={{ color: 'var(--text3)', opacity: 0.5 }} />
        <p>Only school administrators can view the audit log.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ShieldCheck size={18} style={{ color: 'var(--primary)' }} />
          <span className="card-title">Security &amp; Change Audit Log</span>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={load} disabled={loading} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 40 }}>
          <RefreshCw size={14} /> Refresh
        </button>
      </div>
      <div className="card-body">
        {error && (
          <div style={{ padding: '10px 14px', borderRadius: 10, background: 'var(--coral-pale)', color: 'var(--coral)', fontSize: 13, fontWeight: 700, marginBottom: 12 }}>
            {error}
          </div>
        )}
        {loading ? (
          <div style={{ padding: 24, textAlign: 'center', color: 'var(--text3)', fontWeight: 600 }}>Loading audit records...</div>
        ) : items.length === 0 ? (
          <div style={{ padding: 24, textAlign: 'center', color: 'var(--text3)', fontWeight: 600 }}>
            No audit events recorded yet. Fee payments, deletions, consent updates, and milestone changes will appear here.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {items.map((ev) => (
              <div key={ev.id} className="activity-item" style={{ alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <span className={`stat-tag ${ACTION_TAG[ev.action] || 'tag-blue'}`} style={{ marginTop: 0, flexShrink: 0 }}>
                  {ev.action}
                </span>
                <div style={{ flex: 1, minWidth: 220 }}>
                  <div className="act-title">{ev.summary}</div>
                  <div className="act-time">
                    {ev.actorName} ({ev.actorRole}) · {formatDualDate(ev.createdAt, lang)} {new Date(ev.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
