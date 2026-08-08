import { Project, Skill, TimelineItem } from '../types';

export const profile = {
  name: 'Daffa Firzatullah',
  role: 'Mahasiswa Teknik Informatika',
  bio: 'Saya adalah mahasiswa Teknik Informatika di Universitas Indraprasta PGRI (2023–sekarang). Berfokus pada pengembangan web modern, saya aktif mempelajari ekosistem Laravel dan React untuk membangun aplikasi yang fungsional dan responsif. Dengan dasar logika pemrograman yang kuat, saya percaya bahwa teknologi adalah alat terbaik untuk menciptakan solusi digital yang berdampak.',
  email: 'daffafirzatullah03@gmail.com',
  github: 'https://github.com/Daffa37',
  linkedin: 'https://www.linkedin.com/in/daffa-firzatullah-833213267',
  location: 'Indonesia',
};

export const skills: Skill[] = [
  { name: 'Laravel', category: 'Backend' },
  { name: 'PHP', category: 'Backend' },
  { name: 'MySQL', category: 'Backend' },
  { name: 'Supabase', category: 'Backend' },
  { name: 'React JS', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'HTML5', category: 'Frontend' },
  { name: 'CSS3', category: 'Frontend' },
  { name: 'Vite', category: 'Tools' },
  { name: 'Git', category: 'Tools' },
  { name: 'XAMPP', category: 'Tools' },
  { name: 'VS Code', category: 'Tools' },
];

// Fallback data — shown instantly and while Supabase loads / if it's unreachable.
export const fallbackProjects: Project[] = [
  {
    id: 'ppob',
    title: 'Sistem Website PPOB',
    description:
      'Platform Payment Point Online Bank untuk pembayaran tagihan (pulsa, listrik, game, voucher) secara cepat, aman, dan real-time.',
    long_description:
      'Platform pembayaran tagihan online yang memungkinkan transaksi cepat, aman, dan real-time untuk berbagai produk seperti pulsa, listrik, game, dan voucher. Dilengkapi fitur pencarian produk, simulasi harga sebelum checkout, dan riwayat transaksi yang tercatat rapi per pengguna.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    demo_url: null,
    github_url: null,
    image_url: null,
    featured: true,
  },
  {
    id: 'portofolio',
    title: 'Website Portofolio Pribadi',
    description:
      'Website ini sendiri — menampilkan data diri, skill, dan project dengan tampilan colorful dan interaktif.',
    long_description:
      'Website portofolio pribadi yang dibangun dengan arsitektur Laravel sebagai backend dan React sebagai antarmuka. Menyajikan profil, daftar skill, daftar project, timeline pendidikan bergaya git-log, dan form kontak yang tersambung langsung ke Supabase.',
    tech: ['Laravel 11', 'React', 'Vite', 'TypeScript', 'Tailwind CSS'],
    demo_url: null,
    github_url: 'https://github.com/Daffa37',
    image_url: null,
    featured: true,
  },
];

export const timeline: TimelineItem[] = [
  {
    id: 't1',
    title: 'Mahasiswa S1 Teknik Informatika',
    place: 'Universitas Indraprasta PGRI',
    period: '2023 — Sekarang',
    description:
      'Mempelajari dasar-dasar rekayasa perangkat lunak, struktur data, basis data, hingga pengembangan web full-stack dengan Laravel dan React.',
    branch: 'main',
  },
  {
    id: 't2',
    title: 'Terbuka untuk Magang / Kolaborasi',
    place: 'Open to work',
    period: 'Sekarang',
    description:
      'Belum memiliki pengalaman kerja formal, namun aktif membangun project pribadi dan terbuka untuk kesempatan magang atau kolaborasi di bidang web development.',
    branch: 'dev',
  },
];
