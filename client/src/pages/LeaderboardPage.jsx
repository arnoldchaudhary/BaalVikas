import { useState, useMemo } from 'react';
import { useApp } from '../contexts/AppContext';
import { School, Award, Sparkles, ShieldCheck } from 'lucide-react';
import Podium from '../components/Leaderboard/Podium';
import LeaderboardRow from '../components/Leaderboard/LeaderboardRow';
import MilestonesPanel from '../components/MilestonesPanel';
import ConsentPanel from '../components/ConsentPanel';

export default function LeaderboardPage() {
  const { students, currentLBFilter, setCurrentLBFilter, getScaledLeaderboard, currentRole, user, getTeacherClassrooms, hasAssignedClasses } = useApp();
  const [classFilter, setClassFilter] = useState('all');
  const [selectedStudentId, setSelectedStudentId] = useState('');

  // Privacy Act 2075 + Montessori pedagogy: parents only see their own child's growth & consent (never peer rankings)
  if (currentRole === 'parent') {
    const email = (user?.email || '').toLowerCase();
    const myChildren = students.filter(s => (s.parentEmail || '').toLowerCase() === email);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ background: 'var(--primary-pale)', border: '1px solid var(--primary-light)', borderRadius: 14, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <ShieldCheck size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} />
          <div style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 700 }}>
            Private Child Growth View — live Montessori milestones and consent controls for your child only.
          </div>
        </div>

        {myChildren.length === 0 ? (
          <div className="empty-state">
            <Award size={44} style={{ color: 'var(--primary)', opacity: 0.6 }} />
            <p>Ask your school Admin to link your child&apos;s profile to see growth badges and milestones.</p>
          </div>
        ) : myChildren.map(child => {
          const pts = child.pts || child.behaviorScore || 0;
          const badge = pts >= 80 ? 'Sprouting Leader' : pts >= 40 ? 'Curious Explorer' : 'Little Seed';
          const name = child.name || child.fullName;
          return (
            <div key={child.id} className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">{name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 600 }}>{child.class || child.className}</div>
                </div>
                <span className="stat-tag tag-green" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 0 }}>
                  <Sparkles size={13} /> {badge} · {pts} pts
                </span>
              </div>
              <div className="card-body">
                <MilestonesPanel studentId={child.id} editable={false} />
                <ConsentPanel studentId={child.id} studentName={name} readOnly={false} />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  let visibleStudents = students;
  if (currentRole === 'teacher') {
    const assigned = getTeacherClassrooms(user?.email);
    visibleStudents = assigned.length > 0 ? students.filter(s => assigned.includes(s.class)) : [];
  }

  const allClasses = useMemo(() => {
    const set = new Set(visibleStudents.map(s => s.class).filter(Boolean));
    return ['all', ...Array.from(set).sort()];
  }, [visibleStudents]);

  const filtered = classFilter === 'all' ? visibleStudents : visibleStudents.filter(s => s.class === classFilter);
  const lbList = getScaledLeaderboard(currentLBFilter).filter(s => filtered.find(f => f.id === s.id));
  const maxPts = lbList[0]?.pts || 1;
  const activeStudent = visibleStudents.find(s => s.id === selectedStudentId) || visibleStudents[0] || null;

  const chips = [
    { key: 'today', label: 'Today' },
    { key: 'week', label: 'This Week' },
    { key: 'month', label: 'This Month' },
  ];

  const showClassFilter = currentRole === 'admin' || (currentRole === 'teacher' && allClasses.length > 2);

  if (currentRole === 'teacher' && !hasAssignedClasses(user?.email)) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><Award size={44} style={{ color: 'var(--text3)', opacity: 0.4 }} /></div>
        <p>You must be assigned to a class by the admin to access this feature.</p>
      </div>
    );
  }

  return (
    <>
      {activeStudent && (
        <div className="card" style={{ marginBottom: 18 }}>
          <div className="card-header">
            <div>
              <div className="card-title">Montessori Milestones &amp; Consent</div>
              <div style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 600 }}>
                Click any skill to cycle status (saved &amp; audited automatically).
              </div>
            </div>
            <select
              aria-label="Select student for milestones"
              className="form-input"
              style={{ width: 'auto', minWidth: 200 }}
              value={activeStudent.id}
              onChange={(e) => setSelectedStudentId(e.target.value)}
            >
              {visibleStudents.map(s => (
                <option key={s.id} value={s.id}>{s.name || s.fullName} ({s.class || s.className})</option>
              ))}
            </select>
          </div>
          <div className="card-body">
            <MilestonesPanel studentId={activeStudent.id} editable={true} />
            <ConsentPanel
              studentId={activeStudent.id}
              studentName={activeStudent.name || activeStudent.fullName}
              readOnly={currentRole !== 'admin'}
            />
          </div>
        </div>
      )}

      <div style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 700, marginBottom: 12 }}>
        Internal staff view only — parents see only their own child&apos;s private growth &amp; badges.
      </div>
      <div className="filter-row" style={{ marginBottom: 16 }}>
        {chips.map(c => (
          <div key={c.key} className={`filter-chip${currentLBFilter === c.key ? ' active' : ''}`} onClick={() => setCurrentLBFilter(c.key)}>
            {c.label}
          </div>
        ))}
        {showClassFilter && allClasses.filter(c => c !== 'all').map(cls => (
          <div key={cls} className={`filter-chip${classFilter === cls ? ' active' : ''}`} onClick={() => setClassFilter(cls)}>
            <School size={12} style={{ marginRight: 3 }} /> {cls.includes('—') ? cls.split('—')[1]?.trim() || cls : cls}
          </div>
        ))}
        {showClassFilter && allClasses.length > 2 && (
          <div className={`filter-chip${classFilter === 'all' ? ' active' : ''}`} onClick={() => setClassFilter('all')}>
            All Classes
          </div>
        )}
      </div>
      <div className="card mb-16">
        <Podium list={lbList} />
        <div>
          {lbList.map(s => (
            <LeaderboardRow key={s.id} student={s} maxPts={maxPts} />
          ))}
        </div>
      </div>
    </>
  );
}
