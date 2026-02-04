// app/components/UploadExcel.jsx
'use client';
import { useState } from 'react';
import * as XLSX from 'xlsx';

export default function UploadExcel({ onPreview }) {
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    setError('');
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Pilih file terlebih dahulu');
      return;
    }

    try {
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: 'array' });
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(worksheet);

      // Validasi
      const errors = [];
      const validData = data.map((row, idx) => {
        let rowError = null;
        if (!row.NIS || !row.Nama) {
          rowError = 'NIS dan Nama harus terisi';
        }
        if (row.Matematika && (row.Matematika < 0 || row.Matematika > 100)) {
          rowError = 'Nilai harus antara 0-100';
        }
        if (row.IPA && (row.IPA < 0 || row.IPA > 100)) {
          rowError = 'Nilai harus antara 0-100';
        }
        if (row['B.Indonesia'] && (row['B.Indonesia'] < 0 || row['B.Indonesia'] > 100)) {
          rowError = 'Nilai harus antara 0-100';
        }
        return {
          ...row,
          error: rowError,
          rowNum: idx + 2
        };
      });

      onPreview(validData);
    } catch (err) {
      setError('Error membaca file: ' + err.message);
    }
  };

  return (
    <div className="upload-container">
      <h2>Upload Nilai dari Excel</h2>
      
      <div className="template-download">
        <p>📥 Download template Excel terlebih dahulu</p>
        <button onClick={() => downloadTemplate()}>Download Template</button>
      </div>

      <div className="file-input-group">
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileChange}
        />
        {file && <p>File: {file.name}</p>}
      </div>

      {error && <p className="error">{error}</p>}

      <button onClick={handleUpload} className="btn-primary">
        Preview Data
      </button>

      <style jsx>{`
        .upload-container {
          max-width: 600px;
          margin: 2rem auto;
          padding: 2rem;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        h2 {
          color: #333;
          margin-bottom: 1.5rem;
        }
        .template-download {
          background: #f0f8ff;
          padding: 1rem;
          border-radius: 4px;
          margin-bottom: 1.5rem;
          text-align: center;
        }
        .file-input-group {
          margin-bottom: 1.5rem;
        }
        input[type="file"] {
          display: block;
          margin-bottom: 0.5rem;
          padding: 0.5rem;
          width: 100%;
          box-sizing: border-box;
        }
        button {
          padding: 0.75rem 1.5rem;
          background: #667eea;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
        }
        button:hover {
          background: #764ba2;
        }
        .error {
          color: #d32f2f;
          margin: 1rem 0;
        }
      `}</style>
    </div>
  );
}

function downloadTemplate() {
  const template = [
    { NIS: '001', Nama: 'Ahmad Rizki', Matematika: 85, IPA: 80, 'B.Indonesia': 78, Catatan: '' },
    { NIS: '002', Nama: 'Budi Santoso', Matematika: 90, IPA: 88, 'B.Indonesia': 85, Catatan: '' }
  ];
  
  const ws = XLSX.utils.json_to_sheet(template);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Nilai');
  XLSX.writeFile(wb, 'template-nilai-kelas5.xlsx');
}
