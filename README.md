# Monitoring Nilai Kelas 5

Dashboard monitoring perkembangan nilai siswa kelas 5 dengan upload Excel dan tracking nilai real-time.

## 📋 Fitur

✅ **Authentication**
- Login Guru (admin) dan Orang Tua
- Role-based access control

✅ **Dashboard Orang Tua**
- Lihat rata-rata nilai anak
- Grafik perkembangan nilai (Recharts)
- Nilai per mata pelajaran dengan indikator status
- Catatan guru terbaru

✅ **Upload Nilai (Guru)**
- Download template Excel
- Upload file .xlsx
- Preview data dengan validasi
- Highlight error (merah) dan warning (kuning)
- Simpan setelah preview

✅ **Database Firestore**
```
kelas5/
 └─ murid/
    └─ {muridId}/
       ├─ nama
       ├─ orangTuaEmail
       ├─ nilai/
       │   ├─ matematika
       │   ├─ ipa
       │   └─ b_indonesia
       ├─ grafik (array)
       └─ catatanGuru
```

## 🚀 Setup & Run

### 1. Clone & Install
```bash
cd /home/vanus/git-vns/monitoring-nilai-kelas5
npm install
```

### 2. Firebase Setup
- Buat project di https://firebase.google.com
- Aktifkan Authentication (Email/Password)
- Buat Firestore Database
- Copy credentials ke `.env.local` (dari `.env.local.example`)

### 3. Run Lokal
```bash
npm run dev
# http://localhost:3000
```

### 4. Deploy ke Vercel
```bash
npm install -g vercel
vercel
# Login dan follow instruksi
```

## 📁 Project Structure

```
monitoring-nilai-kelas5/
├── app/
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── DashboardOrangTua.jsx
│   │   └── UploadExcel.jsx
│   ├── lib/
│   │   └── firebase.js
│   ├── dashboard/
│   │   └── page.js
│   ├── layout.js
│   ├── page.js
│   └── globals.css
├── public/
├── .env.local (git-ignored)
├── next.config.js
├── tsconfig.json
└── package.json
```

## 🔐 Firebase Rules

Paste ke Firebase Console → Firestore → Rules (lihat `firebase-rules.txt`)

## 🧪 Demo Credentials

- **Guru**: guru@sekolah.com / password123
- **Orang Tua**: orangtua@email.com / password123

(Setup manual di Firebase Console)

## 📌 Next Steps

1. Setup Firebase project dan credentials
2. Create sample users di Firebase Auth
3. Test login flow
4. Upload Excel dari guru
5. Deploy ke Vercel

## 💡 Notes

- File Excel harus format: NIS, Nama, Matematika, IPA, B.Indonesia, Catatan
- Nilai harus 0-100
- Orang tua hanya lihat data anaknya (uid match)
- Guru bisa upload & edit semua nilai

---

**Tech Stack**: Next.js 14 + React 18 + Firebase + Recharts + SheetJS
**Hosting**: Vercel (free tier)
