// app/components/DashboardOrangTua.jsx
'use client';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/app/lib/firebase';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function DashboardOrangTua({ muridId }) {
  const [murid, setMurid] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const docRef = doc(db, 'kelas5', 'murid', muridId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setMurid(docSnap.data());
        }
      } catch (error) {
        console.error('Error fetching murid data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [muridId]);

  if (loading) return <p>Loading...</p>;
  if (!murid) return <p>Data tidak ditemukan</p>;

  const rataRata = murid.nilai ? 
    Object.values(murid.nilai).reduce((a, b) => a + b, 0) / Object.keys(murid.nilai).length 
    : 0;

  const chartData = murid.grafik || [];

  return (
    <div className="dashboard-container">
      <h1>Nilai {murid.nama}</h1>
      
      <div className="stats">
        <div className="stat-card">
          <h3>Rata-rata Nilai</h3>
          <p className="big-number">{rataRata.toFixed(1)}</p>
        </div>
      </div>

      <div className="chart-container">
        <h2>Grafik Perkembangan</h2>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="tanggal" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="matematika" stroke="#8884d8" />
              <Line type="monotone" dataKey="ipa" stroke="#82ca9d" />
              <Line type="monotone" dataKey="b_indonesia" stroke="#ffc658" />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p>Belum ada data grafik</p>
        )}
      </div>

      <div className="nilai-detail">
        <h2>Nilai Per Mata Pelajaran</h2>
        <table>
          <thead>
            <tr>
              <th>Mata Pelajaran</th>
              <th>Nilai</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {murid.nilai && Object.entries(murid.nilai).map(([mapel, nilai]) => (
              <tr key={mapel}>
                <td>{mapel.replace(/_/g, ' ')}</td>
                <td>{nilai}</td>
                <td className="status">
                  {nilai >= 75 ? '✓ Baik' : nilai >= 60 ? '~ Cukup' : '✗ Perlu Belajar'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {murid.catatanGuru && (
        <div className="catatan">
          <h2>Catatan Guru</h2>
          <p>{murid.catatanGuru}</p>
        </div>
      )}

      <style jsx>{`
        .dashboard-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 1rem;
        }
        h1 {
          color: #333;
          margin-bottom: 2rem;
        }
        .stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }
        .stat-card {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 1.5rem;
          border-radius: 8px;
          text-align: center;
        }
        .big-number {
          font-size: 2.5rem;
          font-weight: bold;
          margin: 0.5rem 0 0 0;
        }
        .chart-container {
          background: white;
          padding: 1.5rem;
          border-radius: 8px;
          margin-bottom: 2rem;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        .nilai-detail {
          background: white;
          padding: 1.5rem;
          border-radius: 8px;
          margin-bottom: 2rem;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        table {
          width: 100%;
          border-collapse: collapse;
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
        .status {
          font-weight: 600;
        }
        .catatan {
          background: #f0f8ff;
          padding: 1.5rem;
          border-radius: 8px;
          border-left: 4px solid #667eea;
        }
      `}</style>
    </div>
  );
}
