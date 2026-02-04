// app/layout.js
import './globals.css';

export const metadata = {
  title: 'Monitoring Nilai Kelas 5',
  description: 'Dashboard monitoring perkembangan nilai siswa kelas 5',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
