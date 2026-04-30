import styles from './MetricCards.module.css';

export default function MetricCards({ stats, loading }) {
  const fmt = (val) => (loading || val === null || val === undefined ? '—' : val);

  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <div className={styles.label}>Total students</div>
        <div className={styles.value}>{fmt(stats?.total)}</div>
      </div>
      <div className={styles.card}>
        <div className={styles.label}>Passed</div>
        <div className={`${styles.value} ${styles.pass}`}>{fmt(stats?.passed)}</div>
      </div>
      <div className={styles.card}>
        <div className={styles.label}>Failed</div>
        <div className={`${styles.value} ${styles.fail}`}>{fmt(stats?.failed)}</div>
      </div>
      <div className={styles.card}>
        <div className={styles.label}>Pass rate</div>
        <div className={styles.value}>{stats?.pass_rate !== null && stats?.pass_rate !== undefined && !loading ? `${stats.pass_rate}%` : '—'}</div>
      </div>
      <div className={styles.card}>
        <div className={styles.label}>Class avg</div>
        <div className={styles.value}>{fmt(stats?.average)}</div>
      </div>
    </div>
  );
}
