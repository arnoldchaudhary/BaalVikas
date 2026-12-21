import { useEffect, useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { requestJSON } from '../api';
import { API_BASE } from '../config';

const MONTESSORI_AREAS = [
  { area: 'Practical Life', skills: ['Pouring & Transferring', 'Self-Care & Tidying', 'Grace & Courtesy'] },
  { area: 'Sensorial', skills: ['Color & Size Sorting', 'Shape Recognition', 'Sound & Texture'] },
  { area: 'Language', skills: ['Story Listening', 'Sound Letters', 'Drawing & Expression'] },
  { area: 'Math', skills: ['Counting 1–10', 'Pattern Matching', 'Number Rods'] },
];

const STATUS_META = {
  INTRODUCED: { label: 'Introduced', cls: 'tag-blue' },
  PRACTICING: { label: 'Practicing', cls: 'tag-gold' },
  MASTERED: { label: 'Mastered', cls: 'tag-green' },
};

const NEXT_STATUS = {
  '': 'INTRODUCED',
  INTRODUCED: 'PRACTICING',
  PRACTICING: 'MASTERED',
  MASTERED: 'INTRODUCED',
};

export default function MilestonesPanel({ studentId, editable = false }) {
  const { showToast } = useApp();
  const [byKey, setByKey] = useState({});
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState(null);

  useEffect(() => {
    if (!studentId) return;
    let active = true;
    setLoading(true);
    requestJSON(`${API_BASE}/milestones/${studentId}`)
      .then((res) => {
        if (!active) return;
        const map = {};
        for (const item of res?.items || []) {
          map[`${item.area}::${item.skill}`] = item.status;
        }
        setByKey(map);
      })
      .catch(() => {
        if (active) setByKey({});
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [studentId]);

  const cycleStatus = async (area, skill) => {
    if (!editable || savingKey) return;
    const key = `${area}::${skill}`;
    const prev = byKey[key] || '';
    const next = NEXT_STATUS[prev] || 'INTRODUCED';
    setByKey((m) => ({ ...m, [key]: next }));
    setSavingKey(key);
    try {
      await requestJSON(`${API_BASE}/milestones/${studentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ area, skill, status: next }),
      });
      showToast(`✓ ${skill}: ${STATUS_META[next].label}`);
    } catch (e) {
      setByKey((m) => ({ ...m, [key]: prev }));
      showToast(e.message || 'Could not save milestone');
    } finally {
      setSavingKey(null);
    }
  };

  if (loading) {
    return <div style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 600 }}>Loading Montessori milestones...</div>;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
      {MONTESSORI_AREAS.map((m) => (
        <div key={m.area} style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>{m.area}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {m.skills.map((skill) => {
              const key = `${m.area}::${skill}`;
              const status = byKey[key] || '';
              const meta = STATUS_META[status];
              return editable ? (
                <button
                  key={skill}
                  type="button"
                  onClick={() => cycleStatus(m.area, skill)}
                  disabled={savingKey === key}
                  title="Click to cycle: Introduced → Practicing → Mastered"
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
                    padding: '8px 10px', borderRadius: 8, border: '1px solid var(--border)',
                    background: '#fff', cursor: 'pointer', textAlign: 'left', minHeight: 40,
                    fontFamily: 'inherit', fontSize: 12, fontWeight: 600, color: 'var(--text)',
                  }}
                >
                  <span>{skill}</span>
                  <span className={`stat-tag ${meta ? meta.cls : ''}`} style={{ marginTop: 0, flexShrink: 0, background: meta ? undefined : 'var(--surface2)', color: meta ? undefined : 'var(--text3)' }}>
                    {meta ? meta.label : 'Set'}
                  </span>
                </button>
              ) : (
                <div key={skill} style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: meta ? 'var(--primary)' : 'var(--border2)', flexShrink: 0 }} />
                    {skill}
                  </span>
                  {meta ? (
                    <span className={`stat-tag ${meta.cls}`} style={{ marginTop: 0, fontSize: 10 }}>{meta.label}</span>
                  ) : (
                    <span style={{ fontSize: 10, color: 'var(--text3)', fontWeight: 600 }}>Upcoming</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
