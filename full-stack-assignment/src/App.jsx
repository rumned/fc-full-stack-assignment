import { useState, useEffect, useCallback } from 'react';
import { getStudents, getSubjects, getStats, addStudent, updateStudent, deleteStudent, getPassMark, setPassMark } from './api';
import MetricCards from './components/MetricCards';
import AddStudentForm from './components/AddStudentForm';
import StudentTable from './components/StudentTable';
import Toast from './components/Toast';
import styles from './App.module.css';

export default function App() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [passMark, setPassMarkState] = useState(50);
  const [statusFilter, setStatusFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'info') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const refresh = useCallback(async () => {
    try {
      const [studentsData, subjectsData, statsData, pmData] = await Promise.all([
        getStudents({ subject: subjectFilter, status: statusFilter }),
        getSubjects(),
        getStats(subjectFilter),
        getPassMark(),
      ]);
      setStudents(studentsData.students);
      setSubjects(subjectsData.subjects);
      setStats(statsData);
      setPassMarkState(pmData.pass_mark);
    } catch (e) {
      showToast('Failed to load data. Is the server running?', 'error');
    } finally {
      setLoading(false);
    }
  }, [subjectFilter, statusFilter]);

  useEffect(() => { refresh(); }, [refresh]);

  const handleAdd = async (data) => {
    try {
      await addStudent(data);
      await refresh();
      showToast(`${data.name} added.`, 'success');
    } catch (e) {
      showToast(e.message, 'error');
    }
  };

  const handleDelete = async (id, name) => {
    try {
      await deleteStudent(id);
      await refresh();
      showToast(`${name} removed.`);
    } catch (e) {
      showToast(e.message, 'error');
    }
  };

  const handleEdit = async (id, data) => {
    try {
      await updateStudent(id, data);
      await refresh();
      showToast('Student updated.', 'success');
    } catch (e) {
      showToast(e.message, 'error');
    }
  };

  const handlePassMarkChange = async (val) => {
    try {
      await setPassMark(val);
      await refresh();
    } catch (e) {
      showToast('Failed to update pass mark', 'error');
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Grade management</h1>
            <p className={styles.subtitle}>Track student scores, pass/fail results, and class performance.</p>
          </div>
        </header>

        <MetricCards stats={stats} loading={loading} />

        <AddStudentForm onAdd={handleAdd} passMark={passMark} onPassMarkChange={handlePassMarkChange} />

        <StudentTable
          students={students}
          subjects={subjects}
          statusFilter={statusFilter}
          subjectFilter={subjectFilter}
          onStatusFilter={setStatusFilter}
          onSubjectFilter={setSubjectFilter}
          onDelete={handleDelete}
          onEdit={handleEdit}
          passMark={passMark}
          loading={loading}
        />
      </div>
      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </div>
  );
}
