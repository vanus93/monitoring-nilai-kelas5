// app/dashboard/page.js
'use client';
import { useEffect, useState } from 'react';
import { auth } from '@/app/lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import UploadExcel from '@/app/components/UploadExcel';
import DashboardOrangTua from '@/app/components/DashboardOrangTua';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(null);
  const [previewData, setPreviewData] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Determine role (ideally from database, ini demo)
        setRole(currentUser.email.includes('guru') ? 'guru' : 'orangtua');
      } else {
        router.push('/');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const handlePreview = (data) => {
    setPreviewData(data);
  };

  if (loading) return <p>Loading...</p>;
  if (!user) return null;

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h1>Monitoring Nilai Kelas 5</h1>
        <div className="user-info">
          <span>{user.email}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <main className="container">
        {role === 'guru' ? (
          <>
            <h2>Dashboard Guru</h2>
            {!previewData ? (
              <UploadExcel onPreview={handlePreview} />
            ) : (
              <PreviewTable data={previewData} onBack={() => setPreviewData(null)} />
            )}
          </>
        ) : (
          <>
            <h2>Dashboard Orang Tua</h2>
            <DashboardOrangTua muridId={user.uid} />
          </>
        )}
      </main>

      <style jsx>{`
        .dashboard {
          min-height: 100vh;
          background: #f5f5f5;
        }
        .navbar {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        h1 {
          margin: 0;
          font-size: 1.5rem;
        }
        .user-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        button {
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.2);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 4px;
          cursor: pointer;
          font-weight: 600;
        }
        button:hover {
          background: rgba(255, 255, 255, 0.3);
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem 1rem;
        }
        h2 {
          color: #333;
          margin-bottom: 1.5rem;
        }
      `}</style>
    </div>
  );
}

function PreviewTable({ data, onBack }) {
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    // TODO: Save to Firestore
    setTimeout(() => {
      alert('Data nilai berhasil disimpan!');
      setSaving(false);
      onBack();
    }, 1000);
  };

  return (
    <div className="preview-container">
      <h3>Preview Data Nilai</h3>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>NIS</th>
            <th>Nama</th>
            <th>Matematika</th>
            <th>IPA</th>
            <th>B.Indonesia</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.rowNum} className={row.error ? 'error' : ''}>
              <td>{row.rowNum - 1}</td>
              <td>{row.NIS}</td>
              <td>{row.Nama}</td>
              <td>{row.Matematika || '-'}</td>
              <td>{row.IPA || '-'}</td>
              <td>{row['B.Indonesia'] || '-'}</td>
              <td className={row.error ? 'status-error' : 'status-ok'}>
                {row.error ? '❌ ' + row.error : '✅ OK'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="actions">
        <button onClick={onBack}>❌ Batal</button>
        <button onClick={handleSave} disabled={saving} className="btn-save">
          {saving ? 'Menyimpan...' : '✅ Simpan Nilai'}
        </button>
      </div>

      <style jsx>{`
        .preview-container {
          background: white;
          padding: 2rem;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          overflow-x: auto;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 2rem;
        }
        th, td {
          padding: 0.75rem;
          text-align: left;
          border-bottom: 1px solid #eee;
        }
        th {
          background: #f5f5f5;
          font-weight: 600;
        }
        tr.error {
          background: #ffebee;
        }
        .status-error {
          color: #d32f2f;
          font-weight: 600;
        }
        .status-ok {
          color: #388e3c;
          font-weight: 600;
        }
        .actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
        }
        button {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 600;
          font-size: 1rem;
        }
        button:first-child {
          background: #f5f5f5;
          color: #333;
        }
        .btn-save {
          background: #388e3c;
          color: white;
        }
        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}
