import { useState } from 'react';
import styles from './StudentTable.module.css';

function Chip({ label, active, onClick }) {
  return (
    <button className={`${styles.chip} ${active ? styles.chipActive : ''}`} onClick={onClick}>
      {label}
    </button>
  );
}

function EditRow({ student, onSave, onCancel }) {
  const [name, setName] = useState(student.name);
  const [subject, setSubject] = useState(student.subject);
  const [score, setScore] = useState(student.score);

  const save = () => {
    const s = parseInt(score);
    if (!name.trim() || isNaN(s) || s < 0 || s > 100) return;
    onSave({ name: name.trim(), subject: subject.trim() || 'General', score: s });
  };

  return (
    <tr className={styles.editRow}>
      <td><input className={styles.editInput} value={name} onChange={e => setName(e.target.value)} /></td>
      <td><input className={styles.editInput} value={subject} onChange={e => setSubject(e.target.value)} /></td>
      <td><input className={styles.editInput} type="number" min={0} max={100} value={score} onChange={e => setScore(e.target.value)} style={{width:64}} /></td>
      <td colSpan={3}>
        <div style={{display:'flex',gap:6}}>
          <button className={styles.saveBtn} onClick={save}>Save</button>
          <button className={styles.cancelBtn} onClick={onCancel}>Cancel</button>
        </div>
      </td>
    </tr>
  );
}

export default function StudentTable({
  students, subjects, statusFilter, subjectFilter,
  onStatusFilter, onSubjectFilter, onDelete, onEdit, loading
}) {
  const [editingId, setEditingId] = useState(null);

  const handleSave = async (id, data) => {
    await onEdit(id, data);
    setEditingId(null);
  };

  return (
    <div className={styles.section}>
      <div className={styles.topRow}>
        <div className={styles.title}>Students</div>
      </div>

      <div className={styles.filters}>
        <span className={styles.filterLabel}>Status</span>
        <div className={styles.chipGroup}>
          {['all', 'pass', 'fail'].map(f => (
            <Chip key={f} label={f.charAt(0).toUpperCase() + f.slice(1)} active={statusFilter === f} onClick={() => onStatusFilter(f)} />
          ))}
        </div>
        <div className={styles.divider} />
        <span className={styles.filterLabel}>Subject</span>
        <div className={styles.chipGroup}>
          <Chip label="All" active={subjectFilter === 'all'} onClick={() => onSubjectFilter('all')} />
          {subjects.map(s => (
            <Chip key={s} label={s} active={subjectFilter === s} onClick={() => onSubjectFilter(s)} />
          ))}
        </div>
      </div>

      <div className={styles.count}>
        {!loading && students.length > 0 && `Showing ${students.length} student${students.length !== 1 ? 's' : ''}`}
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Subject</th>
              <th>Score</th>
              <th>Status</th>
              <th>Bar</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={6} className={styles.empty}>Loading…</td></tr>
            )}
            {!loading && students.length === 0 && (
              <tr><td colSpan={6} className={styles.empty}>No students match the selected filters.</td></tr>
            )}
            {!loading && students.map(s => (
              editingId === s.id
                ? <EditRow key={s.id} student={s} onSave={d => handleSave(s.id, d)} onCancel={() => setEditingId(null)} />
                : (
                  <tr key={s.id}>
                    <td className={styles.nameCell}>{s.name}</td>
                    <td className={styles.subjectCell}>{s.subject}</td>
                    <td>{s.score}</td>
                    <td>
                      <span className={`${styles.badge} ${s.passed ? styles.pass : styles.fail}`}>
                        {s.passed ? 'Pass' : 'Fail'}
                      </span>
                    </td>
                    <td>
                      <span className={styles.barTrack}>
                        <span
                          className={styles.barFill}
                          style={{ width: `${s.score}%`, background: s.passed ? 'var(--pass-bar)' : 'var(--fail-bar)' }}
                        />
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className={styles.editBtn} onClick={() => setEditingId(s.id)}>Edit</button>
                        <button className={styles.deleteBtn} onClick={() => onDelete(s.id, s.name)}>Remove</button>
                      </div>
                    </td>
                  </tr>
                )
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
