# Langkah-Langkah Setup Firebase & Deployment

## 📌 1. Setup Firebase Project

### A. Buat Project
1. Buka https://firebase.google.com
2. Klik "Go to console"
3. Klik "Create a project"
4. Masukkan nama: "Monitoring-Nilai-Kelas5"
5. Ikuti wizard hingga selesai

### B. Setup Authentication
1. Pilih Authentication (menu kiri)
2. Klik "Get started"
3. Pilih "Email/Password"
4. Enable, klik Save
5. Tab "Users" → tambah user manual (guru & orangtua)

### C. Buat Firestore Database
1. Pilih Firestore Database (menu kiri)
2. Klik "Create database"
3. Pilih region: asia-southeast1 (Indonesia)
4. Pilih "Start in test mode"
5. Create

### D. Copy Credentials
1. Klik ⚙️ (Settings) → Project settings
2. Tab "Service accounts"
3. Di bagian "Firebase SDK snippet", pilih "Web"
4. Copy config object
5. Paste ke `.env.local`:

```
NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
```

---

## 🚀 2. Deploy ke Vercel

### A. Setup GitHub
1. Buat repo GitHub baru (private atau public)
2. Push project:
   ```bash
   git init
   git add .
   git commit -m "Initial monitoring-nilai-kelas5"
   git remote add origin https://github.com/USERNAME/monitoring-nilai-kelas5.git
   git branch -M main
   git push -u origin main
   ```

### B. Deploy via Vercel
1. Buka https://vercel.com
2. Login (atau signup dengan GitHub)
3. Klik "New Project"
4. Pilih repo yang baru dibuat
5. Environment Variables → isi `.env.local` keys
6. Klik Deploy

### C. Vercel akan auto-deploy
- Setiap push ke `main` branch auto-deploy
- URL: https://YOUR-PROJECT-NAME.vercel.app

---

## ✅ Checklist Setup

- [ ] Firebase project dibuat
- [ ] Authentication (Email/Password) enabled
- [ ] Firestore Database dibuat
- [ ] Credentials di `.env.local`
- [ ] Sample users (guru & orangtua) dibuat di Firebase
- [ ] `.env.local` di `.gitignore` (jangan commit!)
- [ ] Push ke GitHub
- [ ] Deploy di Vercel
- [ ] Test login & upload Excel

---

## 🧪 Test Credentials

Setelah setup Firebase, add users di Auth:

| Email | Password | Role |
|-------|----------|------|
| guru@sekolah.com | password123 | Guru |
| orangtua1@email.com | password123 | Orang Tua |

(Role ditentukan dari email domain, bisa di-customize di custom claims)

---

## 📱 Mobile First Tips

Project sudah responsive, tapi untuk PWA install:
1. Tambahkan `manifest.json` di `public/`
2. Tambahkan Service Worker (lihat Next.js docs)
3. Users bisa "install" app dari browser

---

## 🆘 Troubleshooting

| Error | Solusi |
|-------|--------|
| "Cannot find module 'firebase'" | Jalankan `npm install firebase` |
| "NEXT_PUBLIC_* undefined" | Restart dev server setelah `.env.local` |
| "Firestore permission denied" | Update Firestore rules (lihat `firebase-rules.txt`) |
| Login tidak jalan | Check Firebase Auth enabled & credentials benar |

