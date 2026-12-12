import type { Certificate } from '../types';

/**
 * SUMBER DATA TUNGGAL SERTIFIKAT
 * ------------------------------
 * Diurutkan dari terbaru ke terlama (sertifikat tanpa tanggal diletakkan di akhir).
 * Gambar sertifikat ditempatkan di public/images/certs/ (sertifikat-1.webp dst),
 * atau menggunakan aset gambar yang sudah tersedia di public/images/.
 */
export const certificates: Certificate[] = [
  {
    id: 'cert-dicoding-frontend',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    issuer: 'Dicoding Indonesia',
    level: 'Pemula',
    category: 'Web',
    issuedAt: '27 September 2026',
    expiresAt: '27 September 2029',
    credentialId: 'ERZR72VVMZYV',
    image: '/images/certs/sertifikat-1.webp',
    url: 'https://www.dicoding.com/certificates/ERZR72VVMZYV',
  },
  {
    id: 'cert-dicoding-js',
    title: 'Belajar Dasar Pemrograman JavaScript',
    issuer: 'Dicoding Indonesia',
    level: 'Dasar',
    category: 'Web',
    issuedAt: '27 September 2026',
    expiresAt: '27 September 2029',
    credentialId: '2VX3V5774PYQ',
    image: '/images/certs/sertifikat-2.webp',
    url: 'https://www.dicoding.com/certificates/2VX3V5774PYQ',
  },
  {
    id: 'cert-basket-ketua',
    title: 'Sertifikat Ketua Ekstrakurikuler Basket (Basketball Smecone SMKN 1 Purwokerto, 2025/2026)',
    issuer: 'SMK Negeri 1 Purwokerto',
    category: 'Organisasi',
    issuedAt: '07 September 2026',
    credentialId: '400.3.8/0972-011/2026',
    image: '/images/organisasi/basket/basket-sertifikat.jpg',
  },
  {
    id: 'cert-dicoding-web',
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding Indonesia',
    level: 'Dasar',
    category: 'Web',
    issuedAt: '31 Agustus 2026',
    expiresAt: '31 Agustus 2029',
    credentialId: '81P2K8KYOXOY',
    image: '/images/certs/sertifikat-3.webp',
    url: 'https://www.dicoding.com/certificates/81P2K8KYOXOY',
  },
  {
    id: 'cert-gdrive',
    // TODO: isi judul, penerbit, tanggal, dan kategori asli sertifikat Google Drive
    title: '[TODO: ISI JUDUL]',
    issuer: '[TODO]',
    category: '[TODO]',
    issuedAt: '[TODO]',
    image: '/images/certs/sertifikat-4.webp',
    url: 'https://drive.google.com/file/d/1qubuoe3pbQkt2cE_C3rlMud8Dc0kiMPt/view',
  },
  {
    id: 'cert-bakaran',
    // TODO: isi judul, tanggal, dan kategori asli sertifikat Bakaran Project
    title: '[TODO: ISI JUDUL]',
    issuer: 'Bakaran Project',
    category: '[TODO]',
    issuedAt: '[TODO]',
    credentialId: 'BP/CX/IS/005',
    image: '/images/certs/sertifikat-5.webp',
    url: 'https://certificate.bakaranproject.com?certification_code=BP/CX/IS/005',
  },
];
