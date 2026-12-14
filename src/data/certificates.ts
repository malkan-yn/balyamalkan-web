import type { Certificate } from '../types';

/**
 * SUMBER DATA TUNGGAL SERTIFIKAT
 * ------------------------------
 * Diurutkan dari terbaru ke terlama.
 */
export const certificates: Certificate[] = [
  {
    id: 'cert-dicoding-industri',
    title: 'Sertifikat Industri — Junior Front-End Engineer',
    issuer: 'Dicoding Indonesia',
    level: 'Sangat Kompeten',
    category: 'Web',
    issuedAt: '07 Oktober 2026',
    expiresAt: '07 Oktober 2029',
    credentialId: 'DCD-SMK/2026/X/036',
    image: '/images/certs/sertifikat-4.jpg',
    url: 'https://drive.google.com/file/d/1qubuoe3pbQkt2cE_C3rlMud8Dc0kiMPt/view',
  },
  {
    id: 'cert-dicoding-frontend',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    issuer: 'Dicoding Indonesia',
    level: 'Pemula',
    category: 'Web',
    issuedAt: '27 September 2026',
    expiresAt: '27 September 2029',
    credentialId: 'ERZR72VVMZYV',
    image: '/images/certs/sertifikat-1.jpg',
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
    image: '/images/certs/sertifikat-2.jpg',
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
    image: '/images/certs/sertifikat-3.jpg',
    url: 'https://www.dicoding.com/certificates/81P2K8KYOXOY',
  },
  {
    id: 'cert-bakaran',
    title: 'CodeXcelleration — The IT Software Training Program',
    issuer: 'Bakaran Project',
    level: 'Level Init',
    category: 'Software',
    issuedAt: '07 Februari 2026',
    credentialId: 'BP/CX/IS/005',
    image: '/images/certs/sertifikat-5.jpg',
    url: 'https://certificate.bakaranproject.com?certification_code=BP/CX/IS/005',
  },
];
