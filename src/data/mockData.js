// Data Ringkasan Mata Kuliah (.map)
export const summaryData = [
  { id: 'mk1', code: 'IF101', name: 'Pemrograman Mobile', sks: 3, lecturer: 'Dr. Ahmad Fauzi' },
  { id: 'mk2', code: 'IF102', name: 'Basis Data Lanjut', sks: 3, lecturer: 'Siti Aminah, M.T.' },
  { id: 'mk3', code: 'IF103', name: 'Jaringan Komputer', sks: 2, lecturer: 'Budi Santoso, M.Kom.' },
  { id: 'mk4', code: 'IF104', name: 'Kecerdasan Buatan', sks: 3, lecturer: 'Dr. Indah Permata' },
  { id: 'mk5', code: 'IF105', name: 'Interaksi Manusia & Komputer', sks: 2, lecturer: 'Rian Hidayat, M.Sc.' },
];

// Data Daftar Pertemuan (FlatList)
export const meetingsData = [
  { id: 'm1', course: 'Pemrograman Mobile', session: 1, topic: 'Pengenalan React Native & Expo', date: '2026-09-01' },
  { id: 'm2', course: 'Basis Data Lanjut', session: 1, topic: 'Review Normalisasi Database', date: '2026-09-01' },
  { id: 'm3', course: 'Jaringan Komputer', session: 1, topic: 'Konfigurasi VLAN & Trunking', date: '2026-09-02' },
  { id: 'm4', course: 'Kecerdasan Buatan', session: 1, topic: 'Pengenalan Agent & Lingkungan', date: '2026-09-03' },
  { id: 'm5', course: 'Pemrograman Mobile', session: 2, topic: 'React Native Component & Props', date: '2026-09-08' },
];

// Data Jadwal Harian (SectionList)
export const scheduleSections = [
  {
    title: 'Senin',
    data: [
      { id: 's1', course: 'Pemrograman Mobile', room: 'Lab Komputer 3', time: '08:00 - 10:30' },
      { id: 's2', course: 'Basis Data Lanjut', room: 'Ruang R301', time: '11:00 - 13:30' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 's3', course: 'Jaringan Komputer', room: 'Lab Jaringan', time: '09:00 - 11:30' },
    ],
  },
];