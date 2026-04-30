import { useState } from 'react';
import styles from './AddStudentForm.module.css';

export default function AddStudentForm({ onAdd, passMark, onPassMarkChange }) {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');
  const [subject, setSubject] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [localPassMark, setLocalPassMark] = useState(passMark);

  const handlePassMarkBlur = () => {
    const val = parseInt(localPassMark);
    if (!isNaN(val) && val >= 0 && val <= 100) onPassMarkChange(val);
    else setLocalPassMark(passMark);
  };

  const handleSubmit = async () => {
    if (!name.trim()) return;
    const s = parseInt(score);
    if (isNaN(s) || s < 0 || s > 100) return;
    setSubmitting(true);
    await onAdd({ name: name.trim(), score: s, subject: subject.trim() || 'General' });
    setName(''); setScore(''); setSubject('');
    setSubmitting(false);
  };

  const handleKey = (e) => { if (e.key === 'Enter') handleSubmit(); };

  return (
    <div className={styles.section}>
      <div className={styles.title}>Add student</div>
      <div className={styles.passRow}>
        <span>Pass mark:</span>
        <input
          type="number"
          className={styles.passInput}
          value={localPassMark}
          min={0} max={100}
          onChange={e => setLocalPassMark(e.target.value)}
          onBlur={handlePassMarkBlur}
        />
        <span>/ 100</span>
      </div>
      <div className={styles.row}>
        <div className={styles.field}>
          <label>Student name</label>
          <input
            type="text"
            placeholder="e.g. Ahmad Farid"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>
        <div className={styles.field}>
          <label>Score (0–100)</label>
          <input
            type="number"
            placeholder="e.g. 78"
            value={score}
            min={0} max={100}
            onChange={e => setScore(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>
        <div className={styles.field}>
          <label>Subject</label>
          <input
            type="text"
            placeholder="e.g. Mathematics"
            value={subject}
            onChange={e => setSubject(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>
        <button className={styles.addBtn} onClick={handleSubmit} disabled={submitting}>
          {submitting ? '...' : 'Add +'}
        </button>
      </div>
    </div>
  );
}
