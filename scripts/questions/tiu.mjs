// 100 soal TIU variatif berdasarkan kisi-kisi resmi SKD CPNS (KepmenPANRB 674/2026 & 321/2024)
// Mencakup: Penalaran Induktif (12), Silogisme (16), Penalaran Analitis (14),
// Berhitung (20), Deret Angka (18), Perbandingan Kuantitatif (10), Soal Cerita (10).
// Indeks 0 pada array choices selalu merupakan jawaban benar sebelum diacak secara deterministik.

export const tiuQuestions = [
  // =========================================================================
  // 1. PENALARAN INDUKTIF / ANALOGI (12 soal)
  // =========================================================================
  {
    subcategory: 'Penalaran Induktif',
    difficulty: 'easy',
    question_text: 'DOKTER : STETOSKOP = … : …',
    choices: [
      'Montir : Kunci pas',
      'Pasien : Rumah sakit',
      'Obat : Apotek',
      'Guru : Murid',
      'Petani : Panen'
    ],
    explanation: 'Hubungannya adalah profesi dengan alat kerja utamanya. Dokter menggunakan stetoskop; montir menggunakan kunci pas.',
    reference_source: 'Latihan TIU Verbal – Analogi & Hubungan Konsep.'
  },
  {
    subcategory: 'Penalaran Induktif',
    difficulty: 'easy',
    question_text: 'KERING : LEMBAP = … : …',
    choices: [
      'Gelap : Remang',
      'Panas : Api',
      'Basah : Air',
      'Dingin : Salju',
      'Tinggi : Gunung'
    ],
    explanation: 'Hubungannya adalah gradasi sifat dari ekstrem ke sedang. Kering menuju sedikit berair (lembap); gelap menuju sedikit bercahaya (remang).',
    reference_source: 'Latihan TIU Verbal – Analogi.'
  },
  {
    subcategory: 'Penalaran Induktif',
    difficulty: 'medium',
    question_text: 'ARSITEK : BLUEPRINT = … : …',
    choices: [
      'Komponis : Partitur',
      'Penyanyi : Panggung',
      'Pelukis : Kanvas',
      'Penerbit : Toko buku',
      'Sutradara : Bioskop'
    ],
    explanation: 'Hubungannya adalah perancang dengan rancangan tertulis hasil karyanya. Arsitek menghasilkan blueprint (cetak biru); komponis menghasilkan partitur musik.',
    reference_source: 'Latihan TIU Verbal – Analogi.'
  },
  {
    subcategory: 'Penalaran Induktif',
    difficulty: 'medium',
    question_text: 'KULIT : SISIK : IKAN = … : … : …',
    choices: [
      'Tubuh : Bulu : Burung',
      'Pohon : Daun : Hutan',
      'Rumah : Atap : Genteng',
      'Buku : Kertas : Penulis',
      'Jalan : Aspal : Kendaraan'
    ],
    explanation: 'Bagian luar tubuh berupa penutup pelindung pada hewan: kulit ikan ditutupi sisik; tubuh burung ditutupi bulu.',
    reference_source: 'Latihan TIU Verbal – Analogi Tiga Kata.'
  },
  {
    subcategory: 'Penalaran Induktif',
    difficulty: 'medium',
    question_text: 'Dalam 6 bulan terakhir, setiap kali terjadi hujan lebat disertai pasang laut di Kota X, tiga kelurahan pesisir selalu mengalami banjir rob. Bulan ini prakiraan BMKG menyebut hujan lebat dan pasang laut akan terjadi bersamaan selama empat hari. Simpulan induktif yang paling kuat adalah …',
    choices: [
      'Tiga kelurahan pesisir di Kota X berpotensi besar mengalami banjir rob bulan ini',
      'Seluruh wilayah Kota X dipastikan tenggelam selama empat hari',
      'Banjir rob tidak akan pernah terjadi jika hujan turun hanya dua hari',
      'BMKG menjamin tiga kelurahan tersebut tidak akan mengalami kerugian apa pun',
      'Pasang laut tidak memiliki hubungan sama sekali dengan banjir rob'
    ],
    explanation: 'Penalaran induktif menarik simpulan probabilistik berdasarkan pola empiris masa lalu: kombinasi hujan lebat dan pasang laut memicu potensi tinggi banjir rob di tiga kelurahan pesisir.',
    reference_source: 'Latihan TIU Verbal – Penalaran Induktif (KepmenPANRB 674/2026).'
  },
  {
    subcategory: 'Penalaran Induktif',
    difficulty: 'medium',
    question_text: 'Survei terhadap 500 warga dari berbagai kecamatan menunjukkan 84% memilih menggunakan antrean daring karena hemat waktu. Namun, 12% responden lansia mengaku kesulitan memakai aplikasi tanpa bantuan. Generalisasi yang paling tepat dan tidak berlebihan adalah …',
    choices: [
      'Mayoritas warga menyukai antrean daring, tetapi tetap diperlukan dukungan bagi kelompok lansia',
      'Seluruh warga Indonesia sudah tidak membutuhkan layanan tatap muka sama sekali',
      'Layanan antrean daring gagal total karena masih ada responden yang kesulitan',
      'Semua warga lansia di kota tersebut menolak menggunakan ponsel',
      '16% warga menentang semua bentuk inovasi teknologi pemerintah'
    ],
    explanation: 'Generalisasi induktif yang baik mencerminkan proporsi data tanpa mengekstremkan kesimpulan melampaui bukti survei.',
    reference_source: 'Latihan TIU Verbal – Penalaran Induktif.'
  },
  {
    subcategory: 'Penalaran Induktif',
    difficulty: 'hard',
    question_text: 'PENELITI : HIPOTESIS : EKSPERIMEN = … : … : …',
    choices: [
      'Detektif : Dugaan : Investigasi',
      'Hakim : Penjara : Putusan',
      'Koki : Makanan : Restoran',
      'Pilot : Bandara : Tiket',
      'Atlet : Medali : Penonton'
    ],
    explanation: 'Profesi merumuskan pernyataan awal lalu mengujinya melalui proses sistematis: peneliti menguji hipotesis dengan eksperimen; detektif menguji dugaan dengan investigasi.',
    reference_source: 'Latihan TIU Verbal – Analogi.'
  },
  {
    subcategory: 'Penalaran Induktif',
    difficulty: 'easy',
    question_text: 'TULANG : KALSIUM = … : …',
    choices: [
      'Otot : Protein',
      'Paru-paru : Udara',
      'Jantung : Darah',
      'Mata : Kacamata',
      'Telinga : Suara'
    ],
    explanation: 'Hubungannya adalah organ/jaringan tubuh dengan zat gizi utama penyusun/penguatnya. Tulang membutuhkan kalsium; otot membutuhkan protein.',
    reference_source: 'Latihan TIU Verbal – Analogi.'
  },
  {
    subcategory: 'Penalaran Induktif',
    difficulty: 'medium',
    question_text: 'Data lima cabang dinas menunjukkan: cabang yang mengadakan pelatihan komunikasi rutin memiliki indeks kepuasan masyarakat rata-rata 91, sedangkan cabang tanpa pelatihan rutin rata-rata 73. Pernyataan yang PALING melemahkan klaim bahwa pelatihan komunikasi adalah satu-satunya penyebab tingginya kepuasan adalah …',
    choices: [
      'Cabang dengan kepuasan 91 juga memiliki jumlah loket dua kali lebih banyak dan sistem antrean digital baru',
      'Pelatihan komunikasi diselenggarakan pada hari kerja di ruang rapat cabang',
      'Masyarakat menilai layanan melalui kuesioner daring maupun kertas',
      'Kepala cabang menghadiri pembukaan pelatihan setiap awal triwulan',
      'Materi pelatihan disusun oleh tim pengembangan kompetensi daerah'
    ],
    explanation: 'Dalam penalaran induktif kausal, adanya faktor perancu (variabel lain seperti jumlah loket dan sistem digital) melemahkan klaim penyebab tunggal.',
    reference_source: 'Latihan TIU Verbal – Penalaran Induktif Kausal.'
  },
  {
    subcategory: 'Penalaran Induktif',
    difficulty: 'hard',
    question_text: 'KATA : KALIMAT : PARAGRAF = … : … : …',
    choices: [
      'Huruf : Suku kata : Kata',
      'Bab : Judul : Penulis',
      'Daun : Buah : Pohon',
      'Roda : Mobil : Jalan',
      'Menit : Jam : Kalender'
    ],
    explanation: 'Urutan hierarki penyusunan bagian terkecil menuju satuan yang lebih besar secara berjenjang: kata membentuk kalimat lalu paragraf; huruf membentuk suku kata lalu kata.',
    reference_source: 'Latihan TIU Verbal – Analogi.'
  },
  {
    subcategory: 'Penalaran Induktif',
    difficulty: 'medium',
    question_text: 'Pada empat proyek konstruksi jembatan sebelumnya, keterlambatan selalu terjadi saat pengiriman baja terlambat lebih dari 10 hari. Proyek kelima memiliki jadwal ketat dan pemasok baja utama sedang mengalami antrean pengiriman 14 hari. Langkah prediksi induktif paling logis adalah …',
    choices: [
      'Proyek kelima berisiko mengalami keterlambatan sehingga perlu disiapkan rencana mitigasi pasokan baja',
      'Proyek kelima pasti selesai lebih cepat karena tim sudah berpengalaman',
      'Pengiriman baja tidak memengaruhi jadwal konstruksi jembatan sama sekali',
      'Proyek kelima harus dibatalkan karena tidak mungkin dibangun kembali',
      'Antrean 14 hari selalu menghasilkan kualitas baja yang lebih rendah'
    ],
    explanation: 'Berdasarkan pola induktif 4 proyek terdahulu, keterlambatan baja >10 hari memicu risiko keterlambatan pada proyek kelima.',
    reference_source: 'Latihan TIU Verbal – Penalaran Induktif.'
  },
  {
    subcategory: 'Penalaran Induktif',
    difficulty: 'easy',
    question_text: 'KOMPAS : ARAH = … : …',
    choices: [
      'Termometer : Suhu',
      'Jam : Angka',
      'Timbangan : Pasar',
      'Penggaris : Kayu',
      'Kamera : Wisata'
    ],
    explanation: 'Hubungannya adalah alat ukur/penunjuk dengan besaran yang ditunjukkan. Kompas menunjukkan arah; termometer mengukur suhu.',
    reference_source: 'Latihan TIU Verbal – Analogi.'
  },

  // =========================================================================
  // 2. SILOGISME (16 soal)
  // =========================================================================
  {
    subcategory: 'Silogisme',
    difficulty: 'easy',
    question_text: 'Semua peserta SKD wajib membawa kartu ujian. Sebagian peserta SKD adalah lulusan S1. Simpulan yang tepat adalah …',
    choices: [
      'Sebagian lulusan S1 wajib membawa kartu ujian',
      'Semua lulusan S1 adalah peserta SKD',
      'Sebagian peserta SKD tidak membawa kartu ujian',
      'Peserta bukan lulusan S1 tidak wajib membawa kartu ujian',
      'Semua orang yang membawa kartu ujian adalah lulusan S1'
    ],
    explanation: 'Semua A adalah B; sebagian A adalah C ⇒ sebagian C adalah B (sebagian lulusan S1 yang mengikuti SKD wajib membawa kartu ujian).',
    reference_source: 'Latihan TIU Verbal – Silogisme Kategoris.'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'easy',
    question_text: 'Jika hujan turun deras, maka pertandingan ditunda. Hari ini pertandingan tidak ditunda. Simpulan yang sah adalah …',
    choices: [
      'Hari ini hujan tidak turun deras',
      'Hari ini hujan turun deras',
      'Hari ini cuaca pasti cerah tanpa awan',
      'Penonton tidak hadir di stadion',
      'Pertandingan dimulai lebih awal dari jadwal'
    ],
    explanation: 'Aturan modus tollens: (p → q) dan ~q menghasilkan ~p. Karena pertandingan tidak ditunda, maka hujan tidak turun deras.',
    reference_source: 'Latihan TIU Verbal – Silogisme (Modus Tollens).'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'medium',
    question_text: 'Jika nilai TWK ≥ 65 dan nilai TIU ≥ 80, maka pelamar berpeluang lulus ambang batas. Ternyata Raka tidak berpeluang lulus ambang batas. Simpulan yang benar adalah …',
    choices: [
      'Nilai TWK Raka < 65 atau nilai TIU Raka < 80',
      'Nilai TWK Raka < 65 dan nilai TIU Raka < 80',
      'Nilai TWK Raka ≥ 65 tetapi nilai TIU Raka ≥ 80',
      'Nilai TKP Raka pasti 0',
      'Raka tidak mengikuti ujian SKD'
    ],
    explanation: 'Modus tollens + hukum De Morgan: ~ (p ∧ q) ≡ ~p ∨ ~q. Jadi TWK < 65 atau TIU < 80.',
    reference_source: 'Latihan TIU Verbal – Logika Proposisi (De Morgan).'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'medium',
    question_text: 'Tidak ada pegawai berintegritas yang menerima suap. Beberapa panitia lelang menerima suap. Simpulan yang tepat adalah …',
    choices: [
      'Beberapa panitia lelang bukan pegawai berintegritas',
      'Semua panitia lelang bukan pegawai berintegritas',
      'Tidak ada panitia lelang yang berintegritas',
      'Semua pegawai berintegritas adalah panitia lelang',
      'Beberapa pegawai berintegritas menerima suap'
    ],
    explanation: 'A ∩ B = ∅ dan sebagian C ∈ B ⇒ sebagian C ∉ A (beberapa panitia lelang bukan pegawai berintegritas).',
    reference_source: 'Latihan TIU Verbal – Silogisme.'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'easy',
    question_text: 'Jika anggaran disetujui, maka pelatihan dilaksanakan. Jika pelatihan dilaksanakan, maka sertifikat dibagikan. Simpulan yang sah adalah …',
    choices: [
      'Jika anggaran disetujui, maka sertifikat dibagikan',
      'Jika sertifikat dibagikan, maka anggaran disetujui',
      'Jika anggaran tidak disetujui, maka sertifikat dibagikan',
      'Sertifikat dibagikan meskipun pelatihan dibatalkan',
      'Pelatihan dilaksanakan tanpa persetujuan anggaran'
    ],
    explanation: 'Silogisme hipotetis: (p → q) dan (q → r) menghasilkan (p → r).',
    reference_source: 'Latihan TIU Verbal – Silogisme Hipotetis.'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'medium',
    question_text: 'Pernyataan "Jika lampu merah menyala, maka kendaraan berhenti" ekuivalen dengan pernyataan …',
    choices: [
      'Jika kendaraan tidak berhenti, maka lampu merah tidak menyala',
      'Jika kendaraan berhenti, maka lampu merah menyala',
      'Jika lampu merah tidak menyala, maka kendaraan tidak berhenti',
      'Lampu merah menyala dan kendaraan tidak berhenti',
      'Kendaraan tidak berhenti atau lampu merah menyala'
    ],
    explanation: 'Implikasi p → q selalu ekuivalen dengan kontraposisinya ~q → ~p (dan juga dengan ~p ∨ q).',
    reference_source: 'Latihan TIU Verbal – Ekuivalensi Logika.'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'medium',
    question_text: 'Negasi (ingkaran) dari pernyataan "Semua peserta mematuhi tata tertib ujian" adalah …',
    choices: [
      'Ada peserta yang tidak mematuhi tata tertib ujian',
      'Semua peserta tidak mematuhi tata tertib ujian',
      'Tidak ada peserta yang mematuhi tata tertib ujian',
      'Sebagian besar peserta mematuhi tata tertib ujian',
      'Peserta wajib mematuhi tata tertib ujian'
    ],
    explanation: 'Negasi dari kuantor universal "Semua A adalah B" adalah kuantor eksistensial "Ada/Beberapa A yang bukan B".',
    reference_source: 'Latihan TIU Verbal – Negasi Kuantor.'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'hard',
    question_text: 'Setiap karyawan yang mengikuti diklat kepemimpinan mendapat promosi. Sebagian karyawan yang mendapat promosi dipindahkan ke kantor pusat. Simpulan yang PALING tepat adalah …',
    choices: [
      'Tidak dapat disimpulkan apakah ada peserta diklat kepemimpinan yang dipindahkan ke kantor pusat',
      'Semua peserta diklat kepemimpinan pasti dipindahkan ke kantor pusat',
      'Sebagian peserta diklat kepemimpinan pasti dipindahkan ke kantor pusat',
      'Tidak ada peserta diklat kepemimpinan yang dipindahkan ke kantor pusat',
      'Semua karyawan kantor pusat pernah mengikuti diklat kepemimpinan'
    ],
    explanation: 'Diklat ⊂ Promosi, dan sebagian Promosi ∈ Pusat. Irisan antara Promosi dan Pusat mungkin tidak menyentuh himpunan Diklat sama sekali, sehingga tidak dapat disimpulkan pasti.',
    reference_source: 'Latihan TIU Verbal – Diagram Venn / Silogisme.'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'medium',
    question_text: 'Semua bunga di taman A berwarna merah. Tanaman X berada di taman A tetapi bukan bunga. Simpulan yang benar adalah …',
    choices: [
      'Tidak dapat dipastikan apakah tanaman X berwarna merah atau tidak',
      'Tanaman X pasti berwarna merah',
      'Tanaman X pasti tidak berwarna merah',
      'Semua tanaman di taman A adalah bunga',
      'Sebagian bunga di taman A bukan berwarna merah'
    ],
    explanation: 'Premis hanya mengatur warna "bunga" di taman A, bukan tanaman lain yang bukan bunga.',
    reference_source: 'Latihan TIU Verbal – Silogisme.'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'medium',
    question_text: 'Pada akhir pekan, Dina pergi ke perpustakaan atau ke toko buku. Hari ini hari Sabtu dan toko buku tutup sehingga Dina tidak ke toko buku. Simpulan yang tepat adalah …',
    choices: [
      'Hari ini Dina pergi ke perpustakaan',
      'Hari ini Dina tidak pergi ke mana-mana',
      'Hari ini Dina membeli buku di toko daring',
      'Perpustakaan pasti tutup hari ini',
      'Dina tidak suka membaca'
    ],
    explanation: 'Silogisme disjungtif: (p ∨ q) dan ~q menghasilkan p. Karena Dina tidak ke toko buku, maka ia pergi ke perpustakaan.',
    reference_source: 'Latihan TIU Verbal – Silogisme Disjungtif.'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'hard',
    question_text: 'Negasi dari pernyataan "Budi rajin belajar dan lulus seleksi" adalah …',
    choices: [
      'Budi tidak rajin belajar atau tidak lulus seleksi',
      'Budi tidak rajin belajar dan tidak lulus seleksi',
      'Jika Budi rajin belajar maka Budi tidak lulus seleksi',
      'Budi rajin belajar dan tidak lulus seleksi',
      'Budi lulus seleksi walaupun tidak rajin belajar'
    ],
    explanation: 'Hukum De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q.',
    reference_source: 'Latihan TIU Verbal – Negasi Konjungsi.'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'easy',
    question_text: 'Semua mamalia menyusui anaknya. Paus adalah mamalia. Simpulan yang sah adalah …',
    choices: [
      'Paus menyusui anaknya',
      'Paus bernapas dengan insang',
      'Semua hewan laut adalah mamalia',
      'Sebagian paus tidak menyusui anaknya',
      'Mamalia hanya hidup di laut'
    ],
    explanation: 'Penerapan langsung silogisme kategoris: semua A adalah B; x adalah A ⇒ x adalah B.',
    reference_source: 'Latihan TIU Verbal – Silogisme.'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'medium',
    question_text: 'Hanya pelamar yang lolos administrasi yang boleh mengikuti SKD. Sari mengikuti SKD hari ini. Simpulan yang tepat adalah …',
    choices: [
      'Sari lolos seleksi administrasi',
      'Sari pasti lolos SKD',
      'Sari adalah satu-satunya pelamar yang lolos administrasi',
      'Semua pelamar yang lolos administrasi mengikuti SKD hari ini',
      'Sari belum tentu lolos administrasi'
    ],
    explanation: 'Kalimat "Hanya A yang B" bermakna logika "Jika B maka A" (mengikuti SKD → lolos administrasi). Karena Sari mengikuti SKD, pasti ia lolos administrasi.',
    reference_source: 'Latihan TIU Verbal – Logika "Hanya Jika".'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'medium',
    question_text: 'Semua laptop kantor terpasang antivirus resmi. Benda Y tidak terpasang antivirus resmi. Simpulan yang sah adalah …',
    choices: [
      'Benda Y bukan laptop kantor',
      'Benda Y adalah laptop kantor yang rusak',
      'Sebagian laptop kantor tidak terpasang antivirus resmi',
      'Benda Y tidak memiliki sistem operasi',
      'Semua komputer pribadi terpasang antivirus resmi'
    ],
    explanation: 'Modus tollens pada pernyataan universal: ∀x (Lx → Ax), ~Ay ⇒ ~Ly (Benda Y bukan laptop kantor).',
    reference_source: 'Latihan TIU Verbal – Silogisme.'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'hard',
    question_text: 'Sebagian peneliti adalah dosen. Semua dosen memiliki jadwal mengajar. Semua orang yang memiliki jadwal mengajar membuat rencana pembelajaran. Simpulan yang pasti benar adalah …',
    choices: [
      'Sebagian peneliti membuat rencana pembelajaran',
      'Semua peneliti membuat rencana pembelajaran',
      'Semua pembuat rencana pembelajaran adalah peneliti',
      'Sebagian dosen tidak membuat rencana pembelajaran',
      'Tidak ada peneliti yang memiliki jadwal mengajar'
    ],
    explanation: 'Sebagian peneliti ∈ dosen ⊂ jadwal mengajar ⊂ rencana pembelajaran ⇒ sebagian peneliti membuat rencana pembelajaran.',
    reference_source: 'Latihan TIU Verbal – Silogisme Berantai.'
  },
  {
    subcategory: 'Silogisme',
    difficulty: 'medium',
    question_text: 'Negasi dari pernyataan "Jika hari libur, maka layanan loket ditutup" adalah …',
    choices: [
      'Hari libur dan layanan loket tidak ditutup',
      'Jika bukan hari libur, maka layanan loket dibuka',
      'Jika layanan loket dibuka, maka bukan hari libur',
      'Hari libur atau layanan loket ditutup',
      'Bukan hari libur dan layanan loket ditutup'
    ],
    explanation: 'Ingkaran dari implikasi (p → q) adalah (p ∧ ~q): hari libur, tetapi layanan loket tidak ditutup.',
    reference_source: 'Latihan TIU Verbal – Negasi Implikasi.'
  },

  // =========================================================================
  // 3. PENALARAN ANALITIS (14 soal)
  // =========================================================================
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'easy',
    question_text: 'Lima pelari (A, B, C, D, E) menyelesaikan lomba. A finis lebih cepat dari B, tetapi lebih lambat dari C. D finis tepat di belakang B. E finis paling lambat. Siapa yang menempati urutan kedua?',
    choices: [
      'A',
      'C',
      'B',
      'D',
      'E'
    ],
    explanation: 'Urutan dari tercepat ke terlambat: C > A > B > D > E. Jadi peringkat kedua adalah A.',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis (Urutan).'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'medium',
    question_text: 'Enam orang (P, Q, R, S, T, U) duduk berderet dari kursi 1 (paling kiri) sampai 6 (paling kanan). P duduk di kursi 1, S di kursi 4, dan U di kursi 6. Jika T duduk tepat di antara P dan R, siapakah yang duduk di kursi 5?',
    choices: [
      'Q',
      'R',
      'T',
      'S',
      'P'
    ],
    explanation: 'P = 1, S = 4, U = 6. Karena T tepat di antara P dan R, maka T = 2 dan R = 3. Kursi tersisa yaitu kursi 5 pasti ditempati Q (urutan: P–T–R–S–Q–U).',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis (Posisi Duduk).'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'medium',
    question_text: 'Lima jadwal rapat (Arsip, Keuangan, Hukum, IT, Humas) diadakan Senin hingga Jumat, satu rapat per hari. Keuangan harus sebelum IT. Hukum tepat satu hari setelah Arsip. Humas diadakan hari Jumat. Jika Arsip pada hari Rabu, maka rapat hari Senin dan Selasa berturut-turut adalah …',
    choices: [
      'Keuangan dan IT',
      'IT dan Keuangan',
      'Arsip dan Hukum',
      'Keuangan dan Hukum',
      'Hukum dan IT'
    ],
    explanation: 'Humas = Jumat, Arsip = Rabu, Hukum = Kamis (tepat setelah Arsip). Tersisa Senin dan Selasa untuk Keuangan dan IT dengan syarat Keuangan sebelum IT ⇒ Senin = Keuangan, Selasa = IT.',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis (Penjadwalan).'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'medium',
    question_text: 'Nilai ujian lima siswa: Ani lebih tinggi dari Beni. Candra lebih rendah dari Dodi. Beni lebih tinggi dari Dodi. Eka memiliki nilai tertinggi. Urutan nilai dari yang terendah ke tertinggi adalah …',
    choices: [
      'Candra, Dodi, Beni, Ani, Eka',
      'Dodi, Candra, Beni, Ani, Eka',
      'Candra, Beni, Dodi, Ani, Eka',
      'Beni, Candra, Dodi, Ani, Eka',
      'Candra, Dodi, Ani, Beni, Eka'
    ],
    explanation: 'Eka > Ani > Beni > Dodi > Candra. Dari terendah ke tertinggi: Candra, Dodi, Beni, Ani, Eka.',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis.'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'hard',
    question_text: 'Sebuah tim audit berisi 3 orang akan dipilih dari 5 kandidat: K, L, M, N, O. Syaratnya:\n- Jika K dipilih, L juga harus dipilih.\n- M dan N tidak boleh bersama-sama dalam satu tim.\n- O hanya mau dipilih jika M juga dipilih.\nManakah komposisi tim yang MEMENUHI semua syarat?',
    choices: [
      'K, L, M',
      'K, M, N',
      'L, M, N',
      'K, L, O',
      'M, N, O'
    ],
    explanation: 'K, L, M memenuhi semua syarat: ada K sehingga ada L; M tanpa N; tidak ada O sehingga syarat O tidak dilanggar.',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis (Seleksi Tim).'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'medium',
    question_text: 'Empat gedung berjajar dari barat ke timur: Gedung M, N, O, P. Gedung N tepat di sebelah timur O. Gedung M berada di ujung barat. Di manakah posisi Gedung P?',
    choices: [
      'Di ujung timur (sebelah timur N)',
      'Di sebelah barat O',
      'Di antara M dan O',
      'Di antara O dan N',
      'Di sebelah timur M dan barat N'
    ],
    explanation: 'M di ujung barat. Pasangan O–N berurutan ke timur (O lalu N). Satu-satunya posisi tersisa untuk P adalah ujung timur: M – O – N – P.',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis (Spasial).'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'medium',
    question_text: 'Seorang kurir berjalan 3 km ke timur, lalu 4 km ke utara, kemudian 3 km ke barat. Berapa jarak lurus kurir dari titik awal?',
    choices: [
      '4 km ke arah utara',
      '10 km ke arah utara',
      '5 km ke arah timur laut',
      '3 km ke arah timur',
      '7 km ke arah utara'
    ],
    explanation: 'Pergeseran timur (+3) dan barat (−3) saling meniadakan (0 km arah timur-barat). Sisa pergeseran adalah 4 km tepat ke arah utara.',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis (Arah & Jarak).'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'hard',
    question_text: 'Empat orang (F, G, H, I) duduk mengelilingi meja bundar dengan 4 kursi. F tidak berhadapan dengan G. H duduk tepat di sebelah kanan F. Siapakah yang duduk tepat di hadapan F?',
    choices: [
      'I',
      'G',
      'H',
      'Tidak ada yang berhadapan',
      'G atau H'
    ],
    explanation: 'Pada meja bundar 4 kursi, yang tidak di samping F adalah yang di hadapan F. H di samping kanan F, dan G tidak berhadapan dengan F (berarti G di kiri F). Maka yang di hadapan F pasti I.',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis (Meja Bundar).'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'medium',
    question_text: 'Terdapat 5 loker berurutan bernomor 1 sampai 5 dari kiri ke kanan. Loker kuning bernomor 1. Loker biru tepat di sebelah kiri loker hijau. Loker ungu tepat di sebelah kanan loker merah. Jika loker hijau bernomor 5, berapakah nomor loker merah?',
    choices: [
      '2',
      '3',
      '4',
      '1',
      '5'
    ],
    explanation: 'Kuning = 1, Hijau = 5, Biru = 4 (tepat di kiri Hijau). Tersisa nomor 2 dan 3 untuk Merah dan Ungu. Karena Ungu tepat di kanan Merah, maka Merah = 2 dan Ungu = 3.',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis (Penempatan).'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'medium',
    question_text: 'Tiga kota (X, Y, Z) dihubungkan jalan. Jarak X ke Y adalah 60 km, jarak Y ke Z adalah 80 km, dan jalur X–Y–Z membentuk sudut siku-siku di Y. Jika dibangun jalan tol lurus dari X ke Z, berapa panjang jalan tol tersebut?',
    choices: [
      '100 km',
      '140 km',
      '120 km',
      '90 km',
      '110 km'
    ],
    explanation: 'Teorema Pythagoras: XZ = √(60² + 80²) = √(3600 + 6400) = √10000 = 100 km.',
    reference_source: 'Latihan TIU – Penalaran Analitis & Geometri.'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'hard',
    question_text: 'Lima buku (A, B, C, D, E) ditumpuk vertikal (1 = paling bawah, 5 = paling atas). Buku A tepat di atas B. Buku C berada di posisi paling atas. Buku D berada lebih rendah dari E. Jika B di posisi 2, buku apakah yang berada di posisi paling bawah (posisi 1)?',
    choices: [
      'D',
      'E',
      'A',
      'B',
      'C'
    ],
    explanation: 'C = 5, B = 2, A = 3 (tepat di atas B). Sisa posisi 1 dan 4 untuk D dan E. Karena D lebih rendah dari E ⇒ D = 1 dan E = 4.',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis (Posisi Vertikal).'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'medium',
    question_text: 'Untuk lulus seleksi beasiswa, peserta wajib lulus Tes Tulis DAN (lulus Wawancara ATAU memiliki Prestasi Nasional). Dina tidak memiliki Prestasi Nasional, namun ia lulus Tes Tulis dan tidak lulus Wawancara. Apakah Dina lulus?',
    choices: [
      'Tidak lulus, karena syarat alternatif (Wawancara atau Prestasi Nasional) tidak terpenuhi',
      'Lulus, karena ia sudah lulus Tes Tulis',
      'Lulus bersyarat dengan potongan beasiswa setengah',
      'Tidak dapat ditentukan dari informasi soal',
      'Lulus, karena tidak memiliki prestasi bukan larangan'
    ],
    explanation: 'Wawancara = Salah, Prestasi = Salah ⇒ (Salah ∨ Salah) = Salah ⇒ (Benar ∧ Salah) = Salah (tidak lulus).',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis Bersyarat.'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'easy',
    question_text: 'Suhu di Kota A lebih dingin dari Kota B. Kota C lebih panas dari Kota B. Kota D lebih dingin dari Kota A. Kota manakah yang paling panas?',
    choices: [
      'Kota C',
      'Kota B',
      'Kota A',
      'Kota D',
      'Kota A dan C sama panas'
    ],
    explanation: 'Urutan suhu dari terdingin ke terpanas: D < A < B < C. Jadi Kota C paling panas.',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis.'
  },
  {
    subcategory: 'Penalaran Analitis',
    difficulty: 'medium',
    question_text: 'Dalam antrean loket, Tono berada tepat di belakang Rina. Sinta berada di depan Rina. Jumlah orang di depan Rina sama dengan jumlah orang di belakang Tono yaitu 2 orang. Berapa total orang dalam antrean tersebut?',
    choices: [
      '6 orang',
      '5 orang',
      '7 orang',
      '8 orang',
      '4 orang'
    ],
    explanation: 'Depan Rina (2 orang) + Rina (1) + Tono (1) + Belakang Tono (2 orang) = 2 + 1 + 1 + 2 = 6 orang.',
    reference_source: 'Latihan TIU Verbal – Penalaran Analitis (Antrean).'
  },

  // =========================================================================
  // 4. BERHITUNG (20 soal) — Semua hasil dihitung & diverifikasi eksak
  // =========================================================================
  {
    subcategory: 'Berhitung',
    difficulty: 'easy',
    question_text: 'Hasil dari 3/4 + 2/5 − 1/2 adalah …',
    choices: [
      '13/20',
      '11/20',
      '15/20',
      '9/20',
      '7/10'
    ],
    explanation: 'Samakan penyebut ke 20: 15/20 + 8/20 − 10/20 = 13/20.',
    reference_source: 'Latihan TIU Numerik – Pecahan.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'easy',
    question_text: 'Hasil dari 12,5% × 480 adalah …',
    choices: [
      '60',
      '48',
      '54',
      '64',
      '72'
    ],
    explanation: '12,5% = 1/8. Maka (1/8) × 480 = 60.',
    reference_source: 'Latihan TIU Numerik – Persentase.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'easy',
    question_text: 'Nilai dari 0,375 × 64 + 16 adalah …',
    choices: [
      '40',
      '36',
      '44',
      '48',
      '32'
    ],
    explanation: '0,375 = 3/8. Maka (3/8) × 64 + 16 = 24 + 16 = 40.',
    reference_source: 'Latihan TIU Numerik – Desimal Istimewa.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'medium',
    question_text: 'Jika x = 35² − 15², maka nilai x adalah …',
    choices: [
      '1000',
      '900',
      '1100',
      '1200',
      '400'
    ],
    explanation: 'Gunakan selisih kuadrat a² − b² = (a − b)(a + b) = (35 − 15)(35 + 15) = 20 × 50 = 1000.',
    reference_source: 'Latihan TIU Numerik – Trik Aljabar.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'medium',
    question_text: 'Nilai dari (2/3 ÷ 4/9) × 5/6 adalah …',
    choices: [
      '5/4',
      '4/5',
      '5/6',
      '3/4',
      '6/5'
    ],
    explanation: '(2/3 × 9/4) × 5/6 = (3/2) × (5/6) = 15/12 = 5/4.',
    reference_source: 'Latihan TIU Numerik – Operasi Pecahan.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'easy',
    question_text: 'Hasil dari 18 × 12 − 18 × 7 adalah …',
    choices: [
      '90',
      '84',
      '96',
      '72',
      '108'
    ],
    explanation: 'Sifat distributif: 18 × (12 − 7) = 18 × 5 = 90.',
    reference_source: 'Latihan TIU Numerik – Sifat Distributif.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'medium',
    question_text: 'Jika 3a + 5 = 29, maka nilai dari 5a − 4 adalah …',
    choices: [
      '36',
      '34',
      '38',
      '40',
      '32'
    ],
    explanation: '3a = 24 ⇒ a = 8. Maka 5(8) − 4 = 40 − 4 = 36.',
    reference_source: 'Latihan TIU Numerik – Persamaan Linear.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'medium',
    question_text: 'Hasil dari √144 + √225 − √81 adalah …',
    choices: [
      '18',
      '16',
      '20',
      '21',
      '15'
    ],
    explanation: '√144 = 12, √225 = 15, √81 = 9. Maka 12 + 15 − 9 = 18.',
    reference_source: 'Latihan TIU Numerik – Bentuk Akar.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'hard',
    question_text: 'Nilai dari (2³ × 2⁵) ÷ 2⁴ adalah …',
    choices: [
      '16',
      '8',
      '32',
      '64',
      '4'
    ],
    explanation: '2^(3 + 5 − 4) = 2⁴ = 16.',
    reference_source: 'Latihan TIU Numerik – Eksponen.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'medium',
    question_text: 'Berapakah nilai dari 33⅓% dari 270?',
    choices: [
      '90',
      '81',
      '99',
      '85',
      '75'
    ],
    explanation: '33⅓% = 1/3. Maka (1/3) × 270 = 90.',
    reference_source: 'Latihan TIU Numerik – Persen Pecahan Istimewa.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'hard',
    question_text: 'Jika x + y = 14 dan x − y = 4, maka nilai x² − y² adalah …',
    choices: [
      '56',
      '48',
      '64',
      '52',
      '70'
    ],
    explanation: 'x² − y² = (x + y)(x − y) = 14 × 4 = 56.',
    reference_source: 'Latihan TIU Numerik – Aljabar.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'medium',
    question_text: 'Hasil dari 2,4 ÷ 0,08 adalah …',
    choices: [
      '30',
      '3',
      '300',
      '0,3',
      '24'
    ],
    explanation: 'Kalikan pembilang dan penyebut dengan 100: 240 ÷ 8 = 30.',
    reference_source: 'Latihan TIU Numerik – Pembagian Desimal.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'medium',
    question_text: '15% dari 200 ditambah 25% dari 160 sama dengan …',
    choices: [
      '70',
      '65',
      '75',
      '60',
      '80'
    ],
    explanation: '(0,15 × 200) + (0,25 × 160) = 30 + 40 = 70.',
    reference_source: 'Latihan TIU Numerik – Persentase.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'hard',
    question_text: 'Jika a = 4 dan b = 3, maka nilai dari (a² + b²) / (a − b) adalah …',
    choices: [
      '25',
      '12',
      '7',
      '16',
      '49'
    ],
    explanation: '(4² + 3²) / (4 − 3) = (16 + 9) / 1 = 25.',
    reference_source: 'Latihan TIU Numerik – Substitusi Aljabar.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'easy',
    question_text: 'Berapakah hasil dari 1 + 2 + 3 + … + 20?',
    choices: [
      '210',
      '200',
      '190',
      '220',
      '180'
    ],
    explanation: 'Rumus deret Gauss: n(n + 1)/2 = 20 × 21 / 2 = 210.',
    reference_source: 'Latihan TIU Numerik – Jumlah Bilangan Berurutan.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'hard',
    question_text: 'Nilai dari 99 × 101 adalah …',
    choices: [
      '9999',
      '9901',
      '9899',
      '10001',
      '9990'
    ],
    explanation: '(100 − 1)(100 + 1) = 100² − 1² = 10000 − 1 = 9999.',
    reference_source: 'Latihan TIU Numerik – Trik Hitung Cepat.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'medium',
    question_text: 'Manakah pecahan berikut yang memiliki nilai PALING BESAR?',
    choices: [
      '7/9',
      '5/7',
      '3/4',
      '2/3',
      '11/15'
    ],
    explanation: 'Bandingkan desimal: 7/9 ≈ 0,778; 3/4 = 0,750; 11/15 ≈ 0,733; 5/7 ≈ 0,714; 2/3 ≈ 0,667. Terbesar adalah 7/9.',
    reference_source: 'Latihan TIU Numerik – Perbandingan Pecahan.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'medium',
    question_text: 'Hasil dari 7/8 × 64% adalah …',
    choices: [
      '0,56',
      '0,48',
      '0,54',
      '0,62',
      '0,52'
    ],
    explanation: '(7/8) × 0,64 = 7 × 0,08 = 0,56.',
    reference_source: 'Latihan TIU Numerik – Pecahan & Persen.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'hard',
    question_text: 'Jika 4^(x) = 64, maka nilai x + 5 adalah …',
    choices: [
      '8',
      '7',
      '9',
      '6',
      '11'
    ],
    explanation: '4³ = 64 ⇒ x = 3. Maka x + 5 = 3 + 5 = 8.',
    reference_source: 'Latihan TIU Numerik – Persamaan Eksponen.'
  },
  {
    subcategory: 'Berhitung',
    difficulty: 'medium',
    question_text: 'Hasil dari 45 ÷ 1,5 + 12 × 2,5 adalah …',
    choices: [
      '60',
      '55',
      '65',
      '50',
      '70'
    ],
    explanation: '45 ÷ 1,5 = 30; 12 × 2,5 = 30. Jadi 30 + 30 = 60.',
    reference_source: 'Latihan TIU Numerik – Operasi Campuran.'
  },

  // =========================================================================
  // 5. DERET ANGKA (18 soal) — Setiap pola diverifikasi eksak
  // =========================================================================
  {
    subcategory: 'Deret Angka',
    difficulty: 'easy',
    question_text: 'Tentukan angka berikutnya: 4, 9, 14, 19, 24, …',
    choices: ['29', '28', '30', '31', '27'],
    explanation: 'Pola aritmatika tetap +5: 24 + 5 = 29.',
    reference_source: 'Latihan TIU Numerik – Deret Aritmatika.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'easy',
    question_text: 'Tentukan angka berikutnya: 3, 6, 12, 24, 48, …',
    choices: ['96', '72', '84', '60', '108'],
    explanation: 'Pola geometri dikali 2: 48 × 2 = 96.',
    reference_source: 'Latihan TIU Numerik – Deret Geometri.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'medium',
    question_text: 'Tentukan angka berikutnya: 2, 3, 5, 8, 13, 21, …',
    choices: ['34', '29', '32', '35', '31'],
    explanation: 'Pola Fibonacci (jumlah dua suku sebelumnya): 13 + 21 = 34.',
    reference_source: 'Latihan TIU Numerik – Deret Fibonacci.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'medium',
    question_text: 'Tentukan angka berikutnya: 1, 4, 9, 16, 25, 36, …',
    choices: ['49', '45', '48', '50', '42'],
    explanation: 'Pola bilangan kuadrat: 1², 2², 3², 4², 5², 6², 7² = 49.',
    reference_source: 'Latihan TIU Numerik – Deret Kuadrat.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'medium',
    question_text: 'Tentukan angka berikutnya: 3, 5, 9, 15, 23, …',
    choices: ['33', '31', '35', '29', '34'],
    explanation: 'Deret bertingkat dengan beda +2, +4, +6, +8, berikutnya +10 ⇒ 23 + 10 = 33.',
    reference_source: 'Latihan TIU Numerik – Deret Tingkat Dua.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'medium',
    question_text: 'Tentukan dua angka berikutnya: 10, 50, 15, 45, 20, 40, …, …',
    choices: ['25, 35', '25, 30', '30, 35', '20, 35', '35, 25'],
    explanation: 'Dua larik berselang-seling: larik ganjil (+5): 10, 15, 20, 25; larik genap (−5): 50, 45, 40, 35.',
    reference_source: 'Latihan TIU Numerik – Deret Larik.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'hard',
    question_text: 'Tentukan angka berikutnya: 2, 6, 12, 20, 30, 42, …',
    choices: ['56', '54', '58', '52', '60'],
    explanation: 'Pola n(n+1): 1×2, 2×3, 3×4, 4×5, 5×6, 6×7, 7×8 = 56 (selisih +4, +6, +8, +10, +12, +14).',
    reference_source: 'Latihan TIU Numerik – Deret Pola Khusus.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'medium',
    question_text: 'Tentukan angka berikutnya: 100, 95, 85, 70, 50, …',
    choices: ['25', '30', '20', '35', '15'],
    explanation: 'Pola pengurangan bertambah: −5, −10, −15, −20, berikutnya −25 ⇒ 50 − 25 = 25.',
    reference_source: 'Latihan TIU Numerik – Deret Bertingkat.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'easy',
    question_text: 'Tentukan huruf berikutnya: A, C, F, J, O, …',
    choices: ['U', 'T', 'V', 'S', 'W'],
    explanation: 'Jarak huruf bertambah +2, +3, +4, +5, berikutnya +6: A(1), C(3), F(6), J(10), O(15), U(21).',
    reference_source: 'Latihan TIU Numerik – Deret Huruf.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'medium',
    question_text: 'Tentukan angka berikutnya: 1, 8, 27, 64, 125, …',
    choices: ['216', '196', '225', '256', '180'],
    explanation: 'Pola bilangan pangkat tiga (kubik): 1³, 2³, 3³, 4³, 5³, 6³ = 216.',
    reference_source: 'Latihan TIU Numerik – Deret Kubik.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'hard',
    question_text: 'Tentukan angka berikutnya: 5, 10, 8, 16, 14, 28, …',
    choices: ['26', '56', '30', '24', '32'],
    explanation: 'Pola operasi bergantian: ×2, −2, ×2, −2, ×2, berikutnya −2 ⇒ 28 − 2 = 26.',
    reference_source: 'Latihan TIU Numerik – Deret Operasi Campuran.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'medium',
    question_text: 'Tentukan angka berikutnya: 256, 128, 64, 32, 16, …',
    choices: ['8', '4', '12', '10', '6'],
    explanation: 'Pola geometri dibagi 2: 16 ÷ 2 = 8.',
    reference_source: 'Latihan TIU Numerik – Deret Geometri Turun.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'hard',
    question_text: 'Tentukan angka yang tepat untuk mengisi titik-titik: 3, 7, 15, 31, …, 127',
    choices: ['63', '61', '65', '59', '47'],
    explanation: 'Pola (×2 + 1): 3×2+1=7, 7×2+1=15, 15×2+1=31, 31×2+1=63, 63×2+1=127.',
    reference_source: 'Latihan TIU Numerik – Deret Rekursif.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'easy',
    question_text: 'Tentukan angka berikutnya: 1/2, 1/4, 1/8, 1/16, …',
    choices: ['1/32', '1/24', '1/20', '1/64', '1/18'],
    explanation: 'Setiap suku dikalikan 1/2: (1/16) × (1/2) = 1/32.',
    reference_source: 'Latihan TIU Numerik – Deret Pecahan.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'hard',
    question_text: 'Tentukan dua angka berikutnya: 4, 4, 8, 24, 96, …, …',
    choices: ['480, 2880', '384, 1920', '480, 1920', '384, 2304', '288, 1440'],
    explanation: 'Pola perkalian meningkat: ×1, ×2, ×3, ×4 ⇒ selanjutnya 96 × 5 = 480, lalu 480 × 6 = 2880.',
    reference_source: 'Latihan TIU Numerik – Deret Faktorial.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'medium',
    question_text: 'Tentukan angka berikutnya: 11, 13, 17, 19, 23, 29, …',
    choices: ['31', '33', '35', '37', '30'],
    explanation: 'Deret bilangan prima berurutan mulai dari 11. Bilangan prima setelah 29 adalah 31.',
    reference_source: 'Latihan TIU Numerik – Bilangan Prima.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'medium',
    question_text: 'Tentukan huruf berikutnya: Z, X, U, Q, L, …',
    choices: ['F', 'G', 'E', 'H', 'I'],
    explanation: 'Posisi alfabet mundur −2, −3, −4, −5, berikutnya −6: Z(26), X(24), U(21), Q(17), L(12), F(6).',
    reference_source: 'Latihan TIU Numerik – Deret Huruf Mundur.'
  },
  {
    subcategory: 'Deret Angka',
    difficulty: 'hard',
    question_text: 'Tentukan angka berikutnya: 1, 2, 4, 7, 11, 16, 22, …',
    choices: ['29', '28', '30', '27', '31'],
    explanation: 'Pola beda bertambah 1: +1, +2, +3, +4, +5, +6, berikutnya +7 ⇒ 22 + 7 = 29.',
    reference_source: 'Latihan TIU Numerik – Deret Bertingkat.'
  },

  // =========================================================================
  // 6. PERBANDINGAN KUANTITATIF (10 soal)
  // =========================================================================
  {
    subcategory: 'Perbandingan Kuantitatif',
    difficulty: 'easy',
    question_text: 'Sebuah mobil memerlukan 6 liter bensin untuk menempuh jarak 72 km. Berapa liter bensin yang dibutuhkan untuk menempuh 120 km?',
    choices: ['10 liter', '8 liter', '9 liter', '12 liter', '11 liter'],
    explanation: 'Perbandingan senilai: 120 / 72 × 6 = 10 liter (1 liter untuk 12 km).',
    reference_source: 'Latihan TIU Numerik – Perbandingan Senilai.'
  },
  {
    subcategory: 'Perbandingan Kuantitatif',
    difficulty: 'medium',
    question_text: 'Suatu proyek dapat diselesaikan oleh 8 pekerja dalam 15 hari. Jika pekerjaan harus selesai dalam 10 hari, berapa total pekerja yang dibutuhkan?',
    choices: ['12 orang', '10 orang', '14 orang', '11 orang', '16 orang'],
    explanation: 'Perbandingan berbalik nilai: 8 × 15 = P × 10 ⇒ P = 120 / 10 = 12 pekerja.',
    reference_source: 'Latihan TIU Numerik – Perbandingan Berbalik Nilai.'
  },
  {
    subcategory: 'Perbandingan Kuantitatif',
    difficulty: 'medium',
    question_text: 'Diketahui P = 3/5 dari 150, dan Q = 40% dari 225. Hubungan antara P dan Q yang tepat adalah …',
    choices: ['P = Q', 'P > Q', 'P < Q', 'P = 2Q', 'Hubungan tidak dapat ditentukan'],
    explanation: 'P = (3/5) × 150 = 90. Q = 0,4 × 225 = 90. Maka P = Q.',
    reference_source: 'Latihan TIU Numerik – Perbandingan Kuantitas.'
  },
  {
    subcategory: 'Perbandingan Kuantitatif',
    difficulty: 'medium',
    question_text: 'Jika x > 0, P = (x + 2)² dan Q = x² + 4. Hubungan antara P dan Q adalah …',
    choices: ['P > Q', 'P < Q', 'P = Q', 'P = Q + 4', 'Hubungan tidak dapat ditentukan'],
    explanation: 'P = x² + 4x + 4. Karena x > 0, maka 4x > 0 sehingga P > Q.',
    reference_source: 'Latihan TIU Numerik – Perbandingan Kuantitas.'
  },
  {
    subcategory: 'Perbandingan Kuantitatif',
    difficulty: 'hard',
    question_text: 'Jika x² = 25 dan y = 5, maka hubungan antara x dan y adalah …',
    choices: ['Hubungan x dan y tidak dapat ditentukan', 'x > y', 'x < y', 'x = y', 'x = −y'],
    explanation: 'x² = 25 memiliki dua akar: x = +5 atau x = −5. Karena x bisa sama dengan y atau kurang dari y, hubungan tidak dapat ditentukan.',
    reference_source: 'Latihan TIU Numerik – Jebakan Kuantitas.'
  },
  {
    subcategory: 'Perbandingan Kuantitatif',
    difficulty: 'easy',
    question_text: 'Perbandingan jumlah buku fiksi dan nonfiksi adalah 3 : 5. Jika total buku ada 96 buah, berapakah selisih buku nonfiksi dan fiksi?',
    choices: ['24 buah', '18 buah', '30 buah', '36 buah', '12 buah'],
    explanation: 'Selisih rasio = 5 − 3 = 2; total rasio = 8. Selisih = (2/8) × 96 = 24 buah.',
    reference_source: 'Latihan TIU Numerik – Rasio.'
  },
  {
    subcategory: 'Perbandingan Kuantitatif',
    difficulty: 'medium',
    question_text: 'Persediaan pakan cukup untuk 20 ekor sapi selama 18 hari. Jika dibeli 4 ekor sapi lagi, persediaan pakan tersebut akan habis dalam …',
    choices: ['15 hari', '14 hari', '16 hari', '12 hari', '13 hari'],
    explanation: 'Berbalik nilai: 20 × 18 = 24 × t ⇒ t = 360 / 24 = 15 hari.',
    reference_source: 'Latihan TIU Numerik – Perbandingan Berbalik Nilai.'
  },
  {
    subcategory: 'Perbandingan Kuantitatif',
    difficulty: 'medium',
    question_text: 'P adalah 20% lebih besar dari 50, sedangkan Q adalah 20% lebih kecil dari 75. Hubungan P dan Q adalah …',
    choices: ['P = Q', 'P > Q', 'P < Q', '2P = Q', 'Tidak dapat ditentukan'],
    explanation: 'P = 1,2 × 50 = 60. Q = 0,8 × 75 = 60. Maka P = Q.',
    reference_source: 'Latihan TIU Numerik – Perbandingan Kuantitas.'
  },
  {
    subcategory: 'Perbandingan Kuantitatif',
    difficulty: 'hard',
    question_text: 'Pada peta berskala 1 : 250.000, jarak kota A dan B adalah 6 cm. Jika skala peta diubah menjadi 1 : 500.000, berapa jarak kedua kota pada peta baru?',
    choices: ['3 cm', '12 cm', '4 cm', '2 cm', '6 cm'],
    explanation: 'Jarak sebenarnya = 6 × 250.000 = 1.500.000 cm (15 km). Pada skala 1 : 500.000 ⇒ 1.500.000 / 500.000 = 3 cm.',
    reference_source: 'Latihan TIU Numerik – Skala Peta.'
  },
  {
    subcategory: 'Perbandingan Kuantitatif',
    difficulty: 'medium',
    question_text: 'Diketahui P = jumlah seluruh bilangan prima antara 10 dan 20, dan Q = 60. Hubungan yang tepat adalah …',
    choices: ['P = Q', 'P > Q', 'P < Q', 'P = Q + 2', 'Tidak dapat ditentukan'],
    explanation: 'Bilangan prima antara 10 dan 20 adalah 11, 13, 17, 19. P = 11 + 13 + 17 + 19 = 60. Maka P = Q.',
    reference_source: 'Latihan TIU Numerik – Kuantitas Bilangan Prima.'
  },

  // =========================================================================
  // 7. SOAL CERITA (10 soal)
  // =========================================================================
  {
    subcategory: 'Soal Cerita',
    difficulty: 'medium',
    question_text: 'Sebuah bus berangkat dari kota A pukul 07.30 dengan kecepatan rata-rata 60 km/jam menuju kota B yang berjarak 210 km. Pukul berapa bus tiba di kota B?',
    choices: ['11.00', '10.30', '11.30', '10.45', '11.15'],
    explanation: 'Waktu tempuh = 210 / 60 = 3,5 jam (3 jam 30 menit). 07.30 + 03.30 = 11.00.',
    reference_source: 'Latihan TIU Numerik – Jarak, Kecepatan, Waktu.'
  },
  {
    subcategory: 'Soal Cerita',
    difficulty: 'hard',
    question_text: 'Rini dapat menyelesaikan laporan dalam 6 jam, sedangkan Dika dalam 3 jam. Jika mereka bekerja bersama-sama, berapa jam laporan itu selesai?',
    choices: ['2 jam', '4,5 jam', '1,5 jam', '2,5 jam', '3 jam'],
    explanation: '1/t = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 ⇒ t = 2 jam.',
    reference_source: 'Latihan TIU Numerik – Pekerjaan Bersama.'
  },
  {
    subcategory: 'Soal Cerita',
    difficulty: 'easy',
    question_text: 'Harga sebuah tas Rp200.000 mendapatkan diskon 25%. Berapa harga yang harus dibayar setelah diskon?',
    choices: ['Rp150.000', 'Rp160.000', 'Rp140.000', 'Rp175.000', 'Rp125.000'],
    explanation: 'Diskon = 25% × 200.000 = Rp50.000. Harga bayar = 200.000 − 50.000 = Rp150.000.',
    reference_source: 'Latihan TIU Numerik – Aritmatika Sosial (Diskon).'
  },
  {
    subcategory: 'Soal Cerita',
    difficulty: 'medium',
    question_text: 'Pedagang membeli barang seharga Rp400.000 lalu menjualnya dengan harga Rp460.000. Berapa persentase keuntungannya?',
    choices: ['15%', '12%', '16%', '18%', '20%'],
    explanation: 'Untung = Rp60.000. Persentase = (60.000 / 400.000) × 100% = 15%.',
    reference_source: 'Latihan TIU Numerik – Untung & Rugi.'
  },
  {
    subcategory: 'Soal Cerita',
    difficulty: 'medium',
    question_text: 'Rata-rata nilai 5 peserta adalah 78. Setelah ditambah nilai seorang peserta baru, rata-ratanya menjadi 80. Berapakah nilai peserta baru tersebut?',
    choices: ['90', '88', '92', '86', '85'],
    explanation: 'Total awal = 5 × 78 = 390. Total baru = 6 × 80 = 480. Nilai peserta baru = 480 − 390 = 90.',
    reference_source: 'Latihan TIU Numerik – Statistika (Rata-rata).'
  },
  {
    subcategory: 'Soal Cerita',
    difficulty: 'medium',
    question_text: 'Saat ini umur ayah 3 kali umur anaknya. Jika jumlah umur mereka 48 tahun, berapa umur anak 4 tahun yang akan datang?',
    choices: ['16 tahun', '12 tahun', '15 tahun', '18 tahun', '20 tahun'],
    explanation: '3x + x = 48 ⇒ 4x = 48 ⇒ x = 12 tahun (umur anak sekarang). 4 tahun mendatang = 12 + 4 = 16 tahun.',
    reference_source: 'Latihan TIU Numerik – Soal Umur.'
  },
  {
    subcategory: 'Soal Cerita',
    difficulty: 'hard',
    question_text: 'Ali berangkat dari P ke Q pukul 08.00 dengan kecepatan 40 km/jam. Pada waktu bersamaan, Budi berangkat dari Q ke P dengan kecepatan 60 km/jam melalui jalur yang sama. Jika jarak P–Q = 200 km, pukul berapa mereka berpapasan?',
    choices: ['10.00', '09.30', '10.30', '09.45', '11.00'],
    explanation: 'Waktu berpapasan = jarak / (v1 + v2) = 200 / (40 + 60) = 2 jam. Pukul 08.00 + 2 jam = 10.00.',
    reference_source: 'Latihan TIU Numerik – Berpapasan.'
  },
  {
    subcategory: 'Soal Cerita',
    difficulty: 'medium',
    question_text: 'Sebuah kantong berisi 4 bola merah dan 6 bola biru. Jika diambil satu bola secara acak, berapakah peluang terambilnya bola merah?',
    choices: ['2/5', '3/5', '1/2', '1/4', '4/6'],
    explanation: 'Total bola = 4 + 6 = 10. Peluang merah = 4/10 = 2/5.',
    reference_source: 'Latihan TIU Numerik – Peluang.'
  },
  {
    subcategory: 'Soal Cerita',
    difficulty: 'hard',
    question_text: 'Sebuah barang mengalami diskon ganda berturut-turut sebesar 20% kemudian 10%. Berapa persen total diskon efektif terhadap harga awal?',
    choices: ['28%', '30%', '26%', '25%', '32%'],
    explanation: 'Sisa harga = 0,80 × 0,90 = 0,72 (72%). Total diskon efektif = 100% − 72% = 28%.',
    reference_source: 'Latihan TIU Numerik – Diskon Bertingkat.'
  },
  {
    subcategory: 'Soal Cerita',
    difficulty: 'medium',
    question_text: 'Bunga tunggal bank sebesar 6% per tahun. Jika Sari menabung Rp2.000.000 selama 8 bulan, berapa besar bunga yang ia terima?',
    choices: ['Rp80.000', 'Rp120.000', 'Rp60.000', 'Rp90.000', 'Rp100.000'],
    explanation: 'Bunga = (8/12) × 6% × Rp2.000.000 = 4% × Rp2.000.000 = Rp80.000.',
    reference_source: 'Latihan TIU Numerik – Bunga Tunggal.'
  }
];
