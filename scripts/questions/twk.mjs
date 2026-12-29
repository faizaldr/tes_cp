// 80 soal TWK variatif berdasarkan kisi-kisi resmi SKD CPNS (KepmenPANRB 674/2026 & 321/2024)
// Indeks 0 pada array choices selalu merupakan jawaban benar sebelum diacak secara deterministik.

export const twkQuestions = [
  // =========================================================================
  // 1. NASIONALISME (16 soal)
  // =========================================================================
  {
    subcategory: 'Nasionalisme',
    difficulty: 'easy',
    question_text: 'Budi Utomo yang didirikan pada 20 Mei 1908 menandai lahirnya kebangkitan nasional karena menjadi tonggak perubahan perjuangan bangsa dari …',
    choices: [
      'Perjuangan bersifat kedaerahan dan fisik menjadi perjuangan melalui organisasi modern dan terdidik',
      'Sistem kerajaan menjadi sistem republik federasi di seluruh Nusantara',
      'Kerja sama perdagangan rempah menjadi dominasi ekonomi kolonial',
      'Pergerakan pemuda di luar negeri menjadi gerakan militer bersenjata',
      'Pendidikan keagamaan tradisional menjadi penolakan total terhadap ilmu pengetahuan Barat'
    ],
    explanation: 'Budi Utomo (20 Mei 1908) menjadi pelopor pergerakan nasional modern yang mengutamakan organisasi, pendidikan, dan persatuan untuk mengatasi perjuangan yang sebelumnya bersifat kedaerahan.',
    reference_source: 'Sejarah Pergerakan Nasional Indonesia; Keppres Hari Kebangkitan Nasional.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'easy',
    question_text: 'Kongres Pemuda II pada 27–28 Oktober 1928 menghasilkan Sumpah Pemuda. Makna strategis ikrar "menjunjung bahasa persatuan, bahasa Indonesia" adalah …',
    choices: [
      'Membangun identitas bersama dan alat komunikasi lintas suku tanpa menghapus bahasa daerah',
      'Mewajibkan seluruh masyarakat meninggalkan bahasa daerah dalam kehidupan sehari-hari',
      'Menjadikan bahasa daerah tertentu sebagai satu-satunya bahasa resmi pemerintahan kolonial',
      'Membatasi perkembangan sastra daerah agar seragam secara nasional',
      'Menggantikan seluruh istilah ilmu pengetahuan asing dengan bahasa Melayu kuno'
    ],
    explanation: 'Bahasa Indonesia berfungsi sebagai bahasa pemersatu bangsa yang menjembatani keragaman ratusan bahasa daerah tanpa menghilangkan keberadaan bahasa daerah sebagai kekayaan budaya.',
    reference_source: 'Dokumen Kongres Pemuda II (1928); UU No. 24 Tahun 2009.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'medium',
    question_text: 'Seorang ASN di daerah perbatasan tetap membeli produk UMKM lokal dibandingkan produk impor yang sedikit lebih murah demi mendukung ekonomi warga sekitar. Sikap ini mencerminkan …',
    choices: [
      'Nasionalisme ekonomi dalam wujud cinta produk dalam negeri',
      'Chauvinisme karena menolak seluruh bentuk perdagangan internasional',
      'Etnosentrisme yang merendahkan budaya ekonomi negara lain',
      'Proteksionisme ekstrem yang melanggar kebebasan konsumen',
      'Nepotisme karena hanya menguntungkan komunitas daerah tertentu'
    ],
    explanation: 'Membeli dan mendukung produk dalam negeri (Bangga Buatan Indonesia) merupakan bentuk nasionalisme positif untuk memperkuat kemandirian ekonomi nasional tanpa membenci bangsa lain.',
    reference_source: 'Nilai Nasionalisme dalam SKD CPNS; Gerakan Nasional Bangga Buatan Indonesia.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'medium',
    question_text: 'Perbedaan mendasar antara nasionalisme positif (patriotisme konstruktif) dan chauvinisme adalah …',
    choices: [
      'Nasionalisme positif mencintai bangsa sendiri sambil menghormati bangsa lain, sedangkan chauvinisme mengagungkan bangsa sendiri secara berlebihan dan merendahkan bangsa lain',
      'Nasionalisme positif menolak kerja sama internasional, sedangkan chauvinisme mendorong keterbukaan global',
      'Chauvinisme berlandaskan hukum internasional, sedangkan nasionalisme positif hanya berorientasi pada kepentingan lokal',
      'Nasionalisme positif selalu bersifat militeristik, sedangkan chauvinisme mengutamakan diplomasi damai',
      'Keduanya memiliki tujuan yang sama, tetapi berbeda pada masa sejarah kemunculannya'
    ],
    explanation: 'Nasionalisme Indonesia berwawasan kebangsaan sekaligus menghargai persahabatan antarbangsa (sesuai Pembukaan UUD 1945 alinea ke-4), bukan chauvinisme yang memicu permusuhan.',
    reference_source: 'Pembukaan UUD NRI 1945; Materi TWK Nasionalisme.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'medium',
    question_text: 'Deklarasi Djuanda pada 13 Desember 1957 memiliki arti sangat penting bagi nasionalisme dan kedaulatan Indonesia karena …',
    choices: [
      'Menegaskan laut di antara pulau-pulau Indonesia sebagai satu kesatuan wilayah NKRI, bukan laut pemisah',
      'Membuka seluruh perairan pedalaman Indonesia bagi kapal perang asing tanpa izin',
      'Menetapkan sistem pemerintahan parlementer menggantikan sistem presidensial',
      'Mengakhiri keanggotaan Indonesia dalam Perserikatan Bangsa-Bangsa',
      'Membagi wilayah laut Indonesia menjadi zona ekonomi terpisah antarprovinsi'
    ],
    explanation: 'Deklarasi Djuanda melahirkan konsep negara kepulauan (archipelagic state) yang kemudian diakui secara internasional dalam UNCLOS 1982 sehingga wilayah Indonesia menyatu utuh.',
    reference_source: 'Deklarasi Djuanda 1957; UNCLOS 1982.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'medium',
    question_text: 'Dalam konteks pelayanan publik, seorang pegawai yang berasal dari suku mayoritas di daerahnya menghadapi pemohon dari suku pendatang. Wujud nasionalisme yang tepat adalah …',
    choices: [
      'Melayani pemohon secara ramah, profesional, dan setara sesuai standar prosedur tanpa memandang asal suku',
      'Meminta pemohon menyesuaikan diri dulu dengan adat lokal sebelum berkasnya diproses',
      'Mendahulukan warga asli daerah karena memahami bahasa daerah yang sama',
      'Mengalihkan pelayanan tersebut ke rekan kerja yang sesuku dengan pemohon',
      'Memberikan persyaratan tambahan sebagai bentuk kehati-hatian terhadap pendatang'
    ],
    explanation: 'Nasionalisme seorang ASN tampak dari sikap imparsial dan tidak diskriminatif karena seluruh warga negara memiliki kedudukan yang sama di hadapan hukum dan pelayanan publik.',
    reference_source: 'UUD NRI 1945 Pasal 27 ayat (1); UU No. 20 Tahun 2023 tentang ASN.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'hard',
    question_text: 'Ketika menghadapi arus globalisasi budaya yang begitu cepat, strategi paling tepat bagi generasi muda Indonesia untuk mempertahankan nasionalisme adalah …',
    choices: [
      'Menyaring budaya asing secara kritis agar sejalan dengan nilai Pancasila sembari melestarikan dan memodernisasi budaya lokal',
      'Menutup akses internet dan media asing secara total agar budaya lokal tetap murni',
      'Mengadopsi seluruh tren global agar Indonesia dianggap modern dan tidak tertinggal',
      'Mengutamakan budaya populer luar negeri di ruang publik dan membatasi budaya daerah di museum',
      'Menganggap kebudayaan lokal hanya relevan bagi masyarakat lanjut usia di pedesaan'
    ],
    explanation: 'Nasionalisme di era global bersifat terbuka dan adaptif: menerima ilmu pengetahuan dan nilai positif global dengan filter Pancasila sambil menguatkan identitas budaya nasional.',
    reference_source: 'UUD NRI 1945 Pasal 32; Materi TWK Nasionalisme.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'easy',
    question_text: 'Organisasi Indische Partij yang didirikan oleh Tiga Serangkai (Douwes Dekker, Tjipto Mangoenkoesoemo, dan Suwardi Suryaningrat) dikenal radikal pada masanya karena …',
    choices: [
      'Secara terbuka menuntut kemerdekaan penuh Hindia Belanda dan menolak diskriminasi rasial',
      'Hanya memusatkan kegiatan pada penggalangan dana sosial bagi golongan priyayi',
      'Berjuang melalui penggabungan seluruh partai keagamaan di Jawa Tengah',
      'Mendukung kebijakan politik etis tanpa mengkritik pemerintahan kolonial',
      'Membentuk kesatuan tentara resmi di bawah komando kerajaan lokal'
    ],
    explanation: 'Indische Partij (1912) adalah partai politik pertama di Hindia Belanda yang secara tegas menanamkan kesadaran nasional lintas ras untuk menuntut kemerdekaan.',
    reference_source: 'Sejarah Pergerakan Nasional Indonesia.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'hard',
    question_text: 'Perhatikan pernyataan berikut:\n1) Mengutamakan kepentingan pribadi di atas golongan.\n2) Menghargai hak dan kedaulatan bangsa lain.\n3) Menempatkan persatuan dan kesatuan bangsa di atas kepentingan pribadi.\n4) Menganggap suku sendiri paling unggul.\n5) Membangun kerja sama nasional lintas daerah.\nCiri nasionalisme Indonesia ditunjukkan oleh nomor …',
    choices: [
      '2, 3, dan 5',
      '1, 2, dan 4',
      '1, 3, dan 4',
      '2, 4, dan 5',
      '3, 4, dan 5'
    ],
    explanation: 'Nasionalisme Indonesia mengedepankan persatuan nasional (3), kerja sama lintas daerah (5), dan penghormatan terhadap bangsa lain (2). Nomor 1 adalah egoisme, nomor 4 adalah etnosentrisme.',
    reference_source: 'Pancasila Sila ke-3; Materi TWK Nasionalisme.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'medium',
    question_text: 'Sikap seorang kepala daerah yang mengusulkan agar program pembangunan infrastruktur diprioritaskan pada wilayah tertinggal, terdepan, dan terluar (3T) mencerminkan semangat nasionalisme dalam aspek …',
    choices: [
      'Pemerataan keadilan dan penguatan keutuhan wilayah NKRI dari Sabang sampai Merauke',
      'Pengalihan seluruh anggaran kota besar ke daerah perbatasan tanpa kajian',
      'Sentralisasi mutlak yang menghapus kewenangan pemerintah daerah',
      'Pemberian hak istimewa kepada kelompok penduduk mayoritas di daerah 3T',
      'Upaya memisahkan daerah perbatasan dari jaringan ekonomi nasional'
    ],
    explanation: 'Pembangunan wilayah 3T memperkuat rasa memiliki terhadap NKRI, menjaga kedaulatan perbatasan, dan mewujudkan keadilan sosial bagi seluruh rakyat Indonesia.',
    reference_source: 'Pembukaan UUD NRI 1945; RPJMN & Prinsip Keadilan Sosial.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'medium',
    question_text: 'Prinsip "politik luar negeri bebas aktif" Indonesia merupakan implementasi nasionalisme dalam pergaulan internasional yang berarti …',
    choices: [
      'Tidak memihak blok kekuatan mana pun, namun aktif ikut serta menjaga perdamaian dunia berdasarkan keadilan',
      'Bebas melakukan intervensi militer terhadap konflik dalam negeri negara tetangga',
      'Menolak bergabung dalam organisasi internasional seperti PBB dan ASEAN',
      'Aktif menjalin aliansi pertahanan permanen dengan negara adidaya tertentu',
      'Menutup jalur diplomasi dengan negara yang berbeda sistem politik'
    ],
    explanation: 'Prinsip bebas aktif (digagas Mohammad Hatta melalui pidato "Mendayung di Antara Dua Karang") menjaga kedaulatan nasional sekaligus berperan aktif dalam ketertiban dunia.',
    reference_source: 'Pembukaan UUD NRI 1945 alinea ke-4; UU No. 37 Tahun 1999.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'easy',
    question_text: 'Nilai nasionalisme yang terkandung dalam peristiwa Rengasdengklok menjelang Proklamasi Kemerdekaan 17 Agustus 1945 adalah …',
    choices: [
      'Tekad bulat seluruh golongan tua dan muda untuk memproklamasikan kemerdekaan atas kekuatan bangsa sendiri',
      'Keinginan golongan muda untuk mengganti seluruh tokoh nasional dengan pemerintahan militer',
      'Kesepakatan untuk menunda kemerdekaan hingga mendapat izin penuh dari Jepang',
      'Persaingan kepentingan daerah dalam menentukan lokasi pembacaan proklamasi',
      'Penyerahan kekuasaan politik sementara kepada pihak Sekutu'
    ],
    explanation: 'Meskipun berbeda pendapat soal waktu dan cara, golongan tua dan muda akhirnya bersatu demi memproklamasikan kemerdekaan Indonesia tanpa campur tangan asing.',
    reference_source: 'Sejarah Proklamasi Kemerdekaan RI 1945.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'medium',
    question_text: 'Saat terjadi bencana alam di provinsi lain, pegawai di suatu instansi menggalang donasi sukarela dan mengirim relawan lintas unit. Nilai kebangsaan yang paling menonjol adalah …',
    choices: [
      'Solidaritas kebangsaan dan kesetiakawanan sosial dalam bingkai persatuan Indonesia',
      'Kewajiban administratif untuk menyerap sisa anggaran akhir tahun',
      'Upaya mencari popularitas instansi di media sosial semata',
      'Kepatuhan formal karena takut mendapat sanksi dari pimpinan',
      'Intervensi terhadap kewenangan pemerintah daerah yang terdampak'
    ],
    explanation: 'Rasa senasib sepenanggungan antarwarga negara dari berbagai daerah merupakan inti solidaritas nasionalisme Indonesia.',
    reference_source: 'Nilai Nasionalisme & Sila ke-3 Pancasila.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'hard',
    question_text: 'Ancaman separatisme dan berita bohong bernuansa SARA di ruang digital berpotensi merusak nasionalisme. Langkah pencegahan paling efektif yang dapat dilakukan warga negara sekaligus ASN adalah …',
    choices: [
      'Memverifikasi informasi sebelum menyebarkan, mengedukasi publik dengan narasi pemersatu, dan melaporkan konten berbahaya melalui kanal resmi',
      'Membagikan kembali berita tersebut agar teman-teman di grup ikut menilai kebenarannya',
      'Membalas komentar provokatif dengan ujaran kebencian agar pihak lawan diam',
      'Mengabaikan seluruh isu kebangsaan karena merasa bukan tugas pribadi',
      'Memblokir semua akun yang memiliki pandangan politik berbeda tanpa dialog'
    ],
    explanation: 'Literasi digital dan sikap bijak bermedia sosial menjaga ruang publik tetap sehat, mencegah polarisasi, dan memperkokoh persatuan nasional.',
    reference_source: 'Nilai Nasionalisme; UU ITE & Etika Bermedia Sosial ASN.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'medium',
    question_text: 'Paham nasionalisme di Indonesia lahir tidak hanya karena persamaan ras atau agama, melainkan karena …',
    choices: [
      'Persamaan nasib sebagai bangsa yang pernah terjajah dan cita-cita bersama membangun negara yang merdeka, adil, dan makmur',
      'Kesamaan bahasa ibu dan asal keturunan etnis di seluruh kepulauan',
      'Keseragaman adat istiadat dari Sabang sampai Merauke sejak zaman prasejarah',
      'Dominasi satu kelompok budaya terhadap kelompok budaya minoritas lainnya',
      'Keinginan membentuk negara kesukuan yang terpisah-pisah secara ekonomi'
    ],
    explanation: 'Sebagaimana konsep Ernest Renan tentang bangsa, nasionalisme Indonesia bertumpu pada "keinginan untuk hidup bersama" karena persamaan nasib, sejarah, dan cita-cita.',
    reference_source: 'Teori Bangsa (Ernest Renan); Materi TWK Nasionalisme.'
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'hard',
    question_text: 'Dalam rapat lintas kementerian untuk menyusun kebijakan energi nasional, setiap delegasi daerah memperjuangkan kepentingan daerahnya masing-masing hingga terjadi kebuntuan. Sikap nasionalisme yang seharusnya diambil adalah …',
    choices: [
      'Mencari titik temu berbasis data yang memprioritaskan ketahanan energi nasional sekaligus memperhatikan keadilan bagi daerah penghasil',
      'Memutuskan sepihak berdasarkan suara daerah yang memiliki jumlah penduduk terbesar',
      'Menunda kebijakan hingga pergantian kepemimpinan agar tidak memicu protes',
      'Membagi proyek energi secara acak tanpa mempertimbangkan aspek teknis dan lingkungan',
      'Menyerahkan pengelolaan seluruh energi nasional kepada satu pihak swasta asing'
    ],
    explanation: 'Nasionalisme modern menyeimbangkan kepentingan daerah dan kepentingan nasional secara adil melalui musyawarah berbasis data dan keberlanjutan.',
    reference_source: 'UUD NRI 1945 Pasal 33; Materi TWK Nasionalisme.'
  },

  // =========================================================================
  // 2. INTEGRITAS (16 soal)
  // =========================================================================
  {
    subcategory: 'Integritas',
    difficulty: 'easy',
    question_text: 'Berdasarkan prinsip integritas KPK, sembilan nilai antikorupsi dikelompokkan menjadi tiga aspek utama, yaitu inti, sikap, dan etos kerja. Kelompok nilai inti terdiri atas …',
    choices: [
      'Jujur, disiplin, dan tanggung jawab',
      'Adil, berani, dan peduli',
      'Kerja keras, mandiri, dan sederhana',
      'Cerdas, cepat, dan kompetitif',
      'Loyal, ramah, dan tertutup'
    ],
    explanation: '9 nilai integritas KPK (JuPeMaNDiTaKeBeA): Nilai inti = Jujur, Disiplin, Tanggung jawab; Etos kerja = Kerja keras, Mandiri, Sederhana; Sikap = Adil, Berani, Peduli.',
    reference_source: 'ACLC KPK – Sembilan Nilai Integritas Antikorupsi.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'medium',
    question_text: 'Seorang pejabat pengadaan menerima bingkisan mewah di rumah pribadinya dari salah satu vendor peserta tender yang sedang berlangsung. Menurut ketentuan gratifikasi, tindakan paling tepat adalah …',
    choices: [
      'Menolak secara sopan dan, jika terpaksa diterima karena kondisi tertentu, melaporkannya kepada KPK atau UPG paling lambat 30 hari kerja',
      'Menyimpannya sementara lalu mengembalikannya jika vendor tersebut kalah dalam tender',
      'Membagikan isi bingkisan kepada seluruh staf agar tidak dinikmati secara pribadi',
      'Menerimanya karena dikirim di luar jam kerja dan tidak di lingkungan kantor',
      'Mencatatnya di buku agenda pribadi tanpa perlu melapor ke unit pengawasan'
    ],
    explanation: 'Menurut Pasal 12B UU No. 31/1999 jo. UU No. 20/2001, gratifikasi yang berhubungan dengan jabatan wajib dilaporkan ke KPK paling lambat 30 hari kerja sejak diterima.',
    reference_source: 'UU No. 20 Tahun 2001 Pasal 12B & 12C tentang Gratifikasi.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'easy',
    question_text: 'Rekan kerja meminta Anda mengisi daftar hadirnya karena ia terlambat akibat urusan pribadi. Sikap yang mencerminkan integritas adalah …',
    choices: [
      'Menolak dengan sopan dan menyarankan ia mencatat kehadiran sesuai waktu kedatangan sebenarnya serta melapor ke atasan',
      'Membantu mengisi daftar hadir hanya sekali karena ia biasanya rajin bekerja',
      'Mengisi daftar hadirnya asalkan ia berjanji menggantikan tugas piket Anda minggu depan',
      'Meminta pegawai lain yang menandatangani agar tidak melibatkan nama Anda',
      'Menyetujui tanpa syarat demi menjaga hubungan pertemanan di kantor'
    ],
    explanation: 'Integritas menuntut kejujuran dan disiplin dalam hal kecil sekalipun. Memalsukan presensi merusak kepercayaan dan melanggar disiplin ASN.',
    reference_source: 'PP No. 94 Tahun 2021 tentang Disiplin PNS; Nilai Integritas.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'medium',
    question_text: 'Perbedaan antara suap (bribery) dan gratifikasi dalam tindak pidana korupsi terletak pada …',
    choices: [
      'Suap umumnya melibatkan kesepakatan timbal balik (transaksional) untuk memengaruhi keputusan jabatan, sedangkan gratifikasi merupakan pemberian yang belum tentu disertai kesepakatan langsung',
      'Gratifikasi hanya berupa uang tunai, sedangkan suap selalu berupa barang atau fasilitas',
      'Suap tidak perlu dibuktikan di pengadilan, sedangkan gratifikasi diperbolehkan bagi pejabat eselon tinggi',
      'Gratifikasi hanya terjadi di sektor swasta, sedangkan suap hanya terjadi di instansi pemerintah',
      'Suap tidak memiliki sanksi pidana, sedangkan gratifikasi selalu dijatuhi sanksi administratif saja'
    ],
    explanation: 'Suap bersifat transaksional (ada meeting of minds), sedangkan gratifikasi adalah pemberian dalam arti luas; namun gratifikasi yang terkait jabatan tetap dianggap suap jika tidak dilaporkan.',
    reference_source: 'Buku Saku Memahami Gratifikasi, KPK RI.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'hard',
    question_text: 'Anda mengetahui atasan langsung memanipulasi data perjalanan dinas fiktif secara rutin. Sebagai pegawai yang menjunjung tinggi integritas dan keberanian moral, langkah paling tepat adalah …',
    choices: [
      'Mengumpulkan bukti objektif dan melaporkannya melalui saluran whistleblowing system (WBS) resmi atau Inspektorat dengan menjaga kerahasiaan data',
      'Menyebarkan dugaan tersebut di grup media sosial umum agar segera viral',
      'Ikut membuat laporan fiktif serupa karena merasa hal itu sudah menjadi kebiasaan unit',
      'Mendiamkannya karena khawatir memengaruhi penilaian kinerja tahunan Anda',
      'Mengonfrontasi atasan secara emosional di depan tamu eksternal saat rapat'
    ],
    explanation: 'Pelaporan melalui mekanisme resmi (whistleblowing system/APIP) melindungi pelapor, menjamin objektivitas bukti, dan menjaga kehormatan institusi.',
    reference_source: 'Nilai Berani & Tanggung Jawab (KPK); Sistem Pengendalian Intern Pemerintah.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'medium',
    question_text: 'Dalam penyusunan laporan keuangan proyek, Anda menemukan selisih kecil akibat kekeliruan input rumus yang membuat realisasi terlihat lebih rendah dari kenyataan. Tindakan yang tepat adalah …',
    choices: [
      'Mengakui kekeliruan, memperbaiki perhitungan sesuai bukti asli, dan mencatat revisi secara transparan sebelum laporan disahkan',
      'Membiarkan selisih tersebut karena jumlahnya relatif kecil dibandingkan total pagu anggaran',
      'Menyesuaikan angka kuitansi secara manual agar sama dengan hasil rumus yang keliru',
      'Menyalahkan staf administrasi yang mengetik tabel tanpa mengecek ulang data',
      'Menunda pengiriman laporan sampai tahun anggaran berikutnya tanpa penjelasan'
    ],
    explanation: 'Integritas dan akuntabilitas mengharuskan ketepatan data serta keterbukaan untuk mengoreksi kesalahan sekecil apa pun sesuai bukti sah.',
    reference_source: 'Core Values ASN BerAKHLAK (Akuntabel); Materi TWK Integritas.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'medium',
    question_text: 'Konflik kepentingan (conflict of interest) dalam birokrasi terjadi apabila seorang pejabat …',
    choices: [
      'Memiliki kepentingan pribadi, keluarga, atau finansial yang dapat memengaruhi objektivitas dalam menjalankan keputusan jabatannya',
      'Berbeda pendapat secara profesional dengan atasan saat membahas rencana kerja tahunan',
      'Mendapat tugas lintas unit yang membutuhkan koordinasi dengan banyak instansi',
      'Mengusulkan perbaikan prosedur kerja demi mempercepat layanan masyarakat',
      'Menolak menggunakan fasilitas kantor untuk keperluan pribadi di akhir pekan'
    ],
    explanation: 'Konflik kepentingan muncul saat posisi resmi berbenturan dengan kepentingan pribadi/kelompok sehingga berpotensi mengurangi imparsialitas dan keadilan keputusan.',
    reference_source: 'UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan; Panduan KPK.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'easy',
    question_text: 'Sikap hidup sederhana sebagai bagian dari nilai etos kerja antikorupsi tercermin dalam perilaku …',
    choices: [
      'Menyesuaikan gaya hidup dengan penghasilan sah dan tidak memamerkan kemewahan yang memicu kecurigaan publik',
      'Menolak membeli kebutuhan pokok agar seluruh gaji disimpan di rekening',
      'Memakai barang bermerek dari pinjaman besar demi menjaga wibawa jabatan',
      'Menurunkan standar kualitas pelayanan publik dengan alasan penghematan pribadi',
      'Menghindari kerja sama dengan masyarakat yang memiliki latar belakang ekonomi berbeda'
    ],
    explanation: 'Kesederhanaan melatih pengendalian diri agar tidak terdorong melakukan korupsi atau penyalahgunaan wewenang demi mengejar gaya hidup konsumtif.',
    reference_source: 'ACLC KPK – Nilai Sederhana dalam Integritas.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'medium',
    question_text: 'Bapak Baharuddin Lopa dan Hoegeng Iman Santoso sering dijadikan teladan integritas bagi ASN di Indonesia. Nilai utama yang dapat dipelajari dari keteladanan mereka adalah …',
    choices: [
      'Konsistensi menegakkan hukum dan aturan tanpa pandang bulu serta menolak segala bentuk fasilitas tidak sah',
      'Kemampuan melobi pihak swasta untuk mendapatkan dana tambahan bagi instansi',
      'Kebiasaan menghindari keputusan sulit agar tidak menimbulkan kritik publik',
      'Keberhasilan membangun dinasti keluarga di lingkungan pemerintahan',
      'Keterbukaan menerima hadiah kecil dari masyarakat sebagai tanda terima kasih'
    ],
    explanation: 'Keteladanan tokoh bangsa berintegritas menekankan kejujuran, kesederhanaan, ketegasan menolak suap/gratifikasi, dan keadilan hukum.',
    reference_source: 'Modul Keteladanan Integritas KPK; Materi TWK Integritas.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'hard',
    question_text: 'Seorang panitia seleksi beasiswa daerah mengetahui bahwa keponakannya sendiri menjadi salah satu peserta dengan nilai yang berada di ambang batas kelulusan. Tindakan berintegritas yang harus diambil adalah …',
    choices: [
      'Mengungkapkan potensi konflik kepentingan kepada pimpinan dan mengundurkan diri dari proses penilaian peserta tersebut',
      'Tetap menilai secara diam-diam dengan memberikan nilai lebih rendah agar terlihat objektif',
      'Membantu melengkapi esai keponakannya di luar jam seleksi agar nilainya aman',
      'Meminta anggota panitia lain menaikkan nilai keponakannya tanpa mengubah skor tes tertulis',
      'Tidak memberi tahu siapa pun karena merasa mampu bersikap netral sendiri'
    ],
    explanation: 'Prinsip tata kelola yang baik mengharuskan deklarasi konflik kepentingan (disclosure) dan penarikan diri (recusal) untuk menjamin keadilan dan kepercayaan publik.',
    reference_source: 'UU No. 30 Tahun 2014; Etika Penyelenggara Negara.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'medium',
    question_text: 'Dalam konsep integritas, pernyataan "satunya kata dan perbuatan" bermakna …',
    choices: [
      'Konsistensi antara nilai yang diyakini, ucapan yang disampaikan, dan tindakan nyata dalam segala situasi',
      'Kecepatan dalam menyampaikan janji politik meskipun belum ada rencana pelaksanaan',
      'Kemampuan berbicara meyakinkan di depan umum tanpa perlu menguasai substansi pekerjaan',
      'Kewajiban menyalin seluruh perintah atasan secara lisan maupun tertulis',
      'Keseragaman pendapat seluruh pegawai tanpa membuka ruang diskusi kritis'
    ],
    explanation: 'Secara etimologis (integer = utuh), integritas adalah keutuhan karakter di mana nilai, kata, dan tindakan selaras meskipun tidak ada yang mengawasi.',
    reference_source: 'KBBI & Modul Integritas ASN LAN RI.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'easy',
    question_text: 'Menggunakan mobil dinas operasional kantor untuk liburan keluarga saat hari libur panjang tanpa izin dinas merupakan pelanggaran nilai integritas dalam bentuk …',
    choices: [
      'Penyalahgunaan aset dan fasilitas negara untuk kepentingan pribadi',
      'Optimalisasi aset pemerintah agar kendaraan tidak rusak karena lama diparkir',
      'Bentuk penghargaan wajar atas kerja keras pegawai sepanjang tahun',
      'Efisiensi anggaran transportasi keluarga yang dibenarkan secara adat',
      'Pelaksanaan tugas pengawasan wilayah secara tidak resmi'
    ],
    explanation: 'Barang milik negara (BMN) hanya boleh digunakan untuk menunjang tugas kedinasan sesuai ketentuan, bukan untuk kepentingan pribadi.',
    reference_source: 'PP No. 94 Tahun 2021; Pengelolaan BMN.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'hard',
    question_text: 'Berikut ini merupakan faktor internal penyebab seseorang melakukan tindakan korupsi menurut Teori Fraud Triangle (Donald Cressey), yaitu …',
    choices: [
      'Tekanan (pressure), kesempatan (opportunity), dan rasionalisasi (rationalization)',
      'Kesejahteraan, pendidikan, dan teknologi informasi',
      'Motivasi kerja, gaji pokok, dan masa kerja',
      'Budaya organisasi, iklim tropis, dan jumlah penduduk',
      'Transparansi anggaran, audit berkala, dan sanksi tegas'
    ],
    explanation: 'Teori Fraud Triangle menjelaskan kecurangan/korupsi dipicu oleh tiga elemen: tekanan kebutuhan/gaya hidup (pressure), celah sistem pengawasan (opportunity), dan pembenaran diri (rationalization).',
    reference_source: 'Teori Fraud Triangle (Donald Cressey); Materi Antikorupsi KPK.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'medium',
    question_text: 'Seorang aparatur tetap menyelesaikan tugas pelayanan sesuai batas waktu dan kualitas terbaik meskipun atasannya sedang cuti di luar kota. Sikap ini mencerminkan …',
    choices: [
      'Tanggung jawab dan disiplin berbasis kesadaran internal tanpa bergantung pada pengawasan eksternal',
      'Sikap mencari perhatian pimpinan melalui laporan tambahan',
      'Keinginan mengambil alih wewenang atasan saat kantor sepi',
      'Kepatuhan semu karena takut diawasi kamera pengawas',
      'Kerja lembur yang tidak terencana dan mengabaikan kesehatan'
    ],
    explanation: 'Integritas sejati terlihat ketika seseorang tetap bertindak benar dan bertanggung jawab bahkan ketika tidak ada atasan yang mengawasi.',
    reference_source: 'Core Values ASN BerAKHLAK; Materi TWK Integritas.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'medium',
    question_text: 'Apa yang dimaksud dengan tindakan "pemerasan" dalam lingkup tindak pidana korupsi?',
    choices: [
      'Pegawai negeri atau penyelenggara negara yang dengan menyalahgunakan kekuasaannya memaksa seseorang memberikan sesuatu atau membayar untuk keuntungan pribadi/orang lain',
      'Penerimaan hadiah kecil secara sukarela tanpa hubungan apa pun dengan jabatan',
      'Kesalahan administratif dalam menyusun jadwal rapat tahunan instansi',
      'Pemberian dana hibah resmi melalui mekanisme APBD yang transparan',
      'Penundaan proyek karena cuaca buruk yang membahayakan pekerja'
    ],
    explanation: 'Pemerasan (Pasal 12 huruf e UU Tipikor) terjadi karena unsur paksaan dari penyalahgunaan wewenang pejabat terhadap warga atau pihak lain.',
    reference_source: 'UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 Pasal 12 huruf e.'
  },
  {
    subcategory: 'Integritas',
    difficulty: 'hard',
    question_text: 'Sebuah instansi meluncurkan aplikasi perizinan daring agar seluruh tahapan, biaya resmi, dan estimasi waktu dapat dipantau pemohon secara real-time. Tujuan utama kebijakan ini dari sudut pandang integritas adalah …',
    choices: [
      'Meminimalkan celah pungutan liar dan percaloan melalui peningkatan transparansi serta akuntabilitas',
      'Menghilangkan peran pegawai pelayanan publik sehingga seluruh staf dapat dipindahkan ke bagian arsip',
      'Membatasi jumlah pemohon agar hanya masyarakat yang mahir teknologi yang terlayani',
      'Menambah biaya administrasi baru untuk mengganti biaya pembuatan aplikasi',
      'Menyembunyikan alasan penolakan berkas agar tidak terjadi perdebatan dengan pemohon'
    ],
    explanation: 'Digitalisasi dan transparansi layanan memangkas pertemuan tatap muka rawan transaksi ilegal dan memperkuat akuntabilitas instansi (mencegah opportunity korupsi).',
    reference_source: 'Strategi Nasional Pencegahan Korupsi (Stranas PK).'
  },

  // =========================================================================
  // 3. BELA NEGARA (16 soal)
  // =========================================================================
  {
    subcategory: 'Bela Negara',
    difficulty: 'easy',
    question_text: 'Landasan konstitusional mengenai hak dan kewajiban setiap warga negara untuk ikut serta dalam upaya pembelaan negara tercantum dalam UUD NRI 1945 …',
    choices: [
      'Pasal 27 ayat (3)',
      'Pasal 28A',
      'Pasal 29 ayat (2)',
      'Pasal 31 ayat (1)',
      'Pasal 33 ayat (1)'
    ],
    explanation: 'Pasal 27 ayat (3) UUD NRI 1945 menyatakan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.',
    reference_source: 'UUD NRI 1945 Pasal 27 ayat (3).'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'easy',
    question_text: 'Hari Bela Negara diperingati setiap tanggal 19 Desember untuk mengenang peristiwa bersejarah pada tahun 1948, yaitu …',
    choices: [
      'Pembentukan Pemerintahan Darurat Republik Indonesia (PDRI) oleh Sjafruddin Prawiranegara di Bukittinggi',
      'Pertempuran Lima Hari di Semarang melawan tentara Jepang',
      'Pendaratan pertama pasukan Sekutu di Tanjung Priok',
      'Pengakuan kedaulatan Indonesia dalam Konferensi Meja Bundar di Den Haag',
      'Pembentukan Tentara Keamanan Rakyat oleh Presiden Soekarno'
    ],
    explanation: 'Saat Agresi Militer Belanda II pada 19 Desember 1948 dan pimpinan RI ditawan, Sjafruddin Prawiranegara membentuk PDRI demi menjaga eksistensi Negara Indonesia tetap berdiri.',
    reference_source: 'Keppres No. 28 Tahun 2006 tentang Hari Bela Negara.'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'medium',
    question_text: 'Berikut ini yang merupakan lima nilai dasar bela negara menurut UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara adalah …',
    choices: [
      'Cinta tanah air; sadar berbangsa dan bernegara; setia pada Pancasila sebagai ideologi negara; rela berkorban untuk bangsa dan negara; kemampuan awal bela negara',
      'Cinta produk lokal; rajin membayar pajak; disiplin lalu lintas; semangat olahraga; aktif di media sosial',
      'Wajib militer; penguasaan senjata; loyalitas partai; persatuan etnis; keterbukaan perdagangan',
      'Persamaan derajat; kebebasan pers; otonomi daerah; demokrasi langsung; kesejahteraan sosial',
      'Kemandirian fiskal; kedaulatan pangan; literasi digital; keamanan siber; diplomasi budaya'
    ],
    explanation: 'Pasal 7 ayat (3) UU No. 23 Tahun 2019 merinci secara tegas 5 nilai dasar bela negara tersebut sebagai panduan pembinaan kesadaran bela negara.',
    reference_source: 'UU No. 23 Tahun 2019 Pasal 7 ayat (3).'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'medium',
    question_text: 'Dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) menurut Pasal 30 ayat (2) UUD NRI 1945, kedudukan rakyat adalah sebagai …',
    choices: [
      'Kekuatan pendukung',
      'Kekuatan utama pertahanan',
      'Kekuatan utama keamanan dalam negeri',
      'Komando tertinggi militer',
      'Pengganti fungsi Kepolisian Negara'
    ],
    explanation: 'Pasal 30 ayat (2) menegaskan TNI dan Polri sebagai kekuatan utama, sedangkan rakyat sebagai kekuatan pendukung dalam sistem pertahanan dan keamanan rakyat semesta.',
    reference_source: 'UUD NRI 1945 Pasal 30 ayat (2).'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'easy',
    question_text: 'Wujud keikutsertaan warga negara dalam upaya bela negara melalui profesi dan pengabdian sesuai keahlian dapat dicontohkan oleh tindakan …',
    choices: [
      'Seorang guru mengajar dengan sungguh-sungguh di daerah terpencil untuk mencerdaskan anak bangsa',
      'Seorang warga membentuk kelompok bersenjata sendiri untuk menjaga ketertiban kampung',
      'Seorang pegawai menolak tugas lapangan di luar pulau karena alasan kenyamanan',
      'Seorang pedagang menimbun kebutuhan pokok saat pasokan terganggu',
      'Seorang pengguna internet menyebarkan dokumen rahasia instansi demi transparansi'
    ],
    explanation: 'UU No. 3 Tahun 2002 menyebut pengabdian sesuai profesi sebagai salah satu wujud nyata bela negara nonmiliter.',
    reference_source: 'UU No. 3 Tahun 2002 Pasal 9 ayat (2).'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'medium',
    question_text: 'Ancaman nonmiliter yang saat ini paling sering dihadapi di bidang ideologi dan sosial budaya adalah …',
    choices: [
      'Penyebaran paham radikalisme, intoleransi, dan disinformasi yang menggerus kepercayaan terhadap Pancasila',
      'Pelanggaran wilayah udara oleh pesawat tempur negara lain',
      'Sabotase fisik terhadap instalasi radar perbatasan laut',
      'Blokade laut oleh armada militer asing',
      'Pengerahan pasukan bersenjata di garis demarkasi darat'
    ],
    explanation: 'Ancaman nonmiliter tidak menggunakan kekuatan senjata fisik, melainkan berdimensi ideologi, politik, ekonomi, sosial budaya, teknologi, dan keselamatan umum.',
    reference_source: 'Buku Putih Pertahanan Indonesia, Kemhan RI.'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'medium',
    question_text: 'Membayar pajak secara jujur dan tepat waktu merupakan contoh pengamalan bela negara pada aspek …',
    choices: [
      'Kesadaran berbangsa dan bernegara serta rela berkorban untuk mendukung pembiayaan pembangunan nasional',
      'Kemampuan awal bela negara dalam bidang keterampilan fisik militer',
      'Pengambilalihan fungsi pengawasan anggaran dari lembaga legislatif',
      'Upaya mengganti kewajiban hukum dengan sumbangan sukarela',
      'Persaingan tidak sehat antarwajib pajak untuk mendapat penghargaan'
    ],
    explanation: 'Pajak menjadi tulang punggung APBN untuk membiayai pendidikan, kesehatan, infrastruktur, dan pertahanan demi keselamatan dan kemajuan bangsa.',
    reference_source: 'UUD NRI 1945 Pasal 23A; Materi TWK Bela Negara.'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'hard',
    question_text: 'Seorang analis keamanan siber pemerintah secara rutin memperbarui sistem pertahanan data kependudukan guna mencegah kebocoran data warga oleh serangan peretas. Tindakan ini mencerminkan …',
    choices: [
      'Bela negara modern berbasis profesi untuk melindungi kedaulatan digital dan keselamatan data bangsa',
      'Upaya membatasi kebebasan masyarakat dalam mengakses layanan daring',
      'Bentuk militerisasi ruang siber oleh pegawai sipil',
      'Kerja rutin biasa yang sama sekali tidak berkaitan dengan pertahanan negara',
      'Pelanggaran privasi karena mengawasi aktivitas sistem pemerintah'
    ],
    explanation: 'Di era digital, kedaulatan siber dan perlindungan data strategis merupakan bagian vital dari ketahanan nasional dan bela negara nonmiliter.',
    reference_source: 'Strategi Keamanan Siber Nasional; UU No. 23 Tahun 2019.'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'medium',
    question_text: 'Indikator nilai "memiliki kemampuan awal bela negara" dalam kehidupan sehari-hari seorang warga sipil mencakup …',
    choices: [
      'Menjaga kesehatan jasmani dan rohani, bersikap disiplin, tangguh menghadapi tekanan, serta menguasai keterampilan dasar pertolongan pertama',
      'Wajib memiliki senjata api pribadi untuk keamanan lingkungan rumah',
      'Mengikuti seluruh latihan tempur di negara lain tanpa izin pemerintah',
      'Membentuk pasukan pengamanan swasta berseragam militer di permukiman',
      'Menolak menggunakan teknologi modern dalam pekerjaan sehari-hari'
    ],
    explanation: 'Kemampuan awal bela negara secara psikis dan fisik mencakup kesiapan mental, kesehatan tubuh, kecerdasan emosional, kedisiplinan, dan kepedulian sosial.',
    reference_source: 'Modul Pelatihan Dasar CPNS – Wawasan Kebangsaan dan Nilai-Nilai Bela Negara, LAN RI.'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'easy',
    question_text: 'Perhatikan pernyataan mengenai sejarah bela negara berikut. Pertempuran Surabaya yang kini diperingati sebagai Hari Pahlawan terjadi pada tanggal …',
    choices: [
      '10 November 1945',
      '17 Agustus 1945',
      '1 Maret 1949',
      '15 Desember 1945',
      '20 Mei 1908'
    ],
    explanation: 'Pertempuran puncak di Surabaya pada 10 November 1945 menjadi simbol heroisme rakyat Indonesia mempertahankan kemerdekaan sehingga ditetapkan sebagai Hari Pahlawan.',
    reference_source: 'Keppres No. 316 Tahun 1959 tentang Hari-Hari Nasional.'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'medium',
    question_text: 'Serangan Umum 1 Maret 1949 di Yogyakarta memiliki dampak diplomatik penting dalam upaya bela negara karena …',
    choices: [
      'Membuktikan kepada dunia internasional bahwa Republik Indonesia dan TNI masih ada serta mampu melakukan perlawanan terorganisasi',
      'Mengakhiri seluruh keberadaan tentara Sekutu di kawasan Asia Tenggara secara permanen',
      'Memaksa Belanda menyerahkan langsung wilayah Irian Barat pada hari yang sama',
      'Mengubah bentuk negara dari Republik menjadi kerajaan konstitusional',
      'Membatalkan keikutsertaan Indonesia dalam seluruh perundingan diplomatik'
    ],
    explanation: 'Keberhasilan menduduki Yogyakarta selama 6 jam mematahkan propaganda Belanda bahwa Indonesia telah lenyap sehingga memperkuat posisi diplomasi RI di PBB.',
    reference_source: 'Sejarah Perjuangan Mempertahankan Kemerdekaan RI.'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'medium',
    question_text: 'Upaya pelestarian hutan mangrove dan pencegahan kebakaran lahan oleh masyarakat desa pesisir termasuk wujud bela negara karena …',
    choices: [
      'Menjaga lingkungan hidup dan kelestarian ruang hidup bangsa dari ancaman kerusakan ekologis',
      'Menggantikan tugas aparat penegak hukum dalam mengadili pelaku pembakaran',
      'Membatasi hak warga negara untuk memanfaatkan sumber daya alam secara lestari',
      'Mencegah seluruh kegiatan wisata di wilayah pesisir Indonesia',
      'Menghilangkan tanggung jawab pemerintah dalam penanganan bencana alam'
    ],
    explanation: 'Cinta tanah air diwujudkan salah satunya dengan menjaga kelestarian tanah, air, dan lingkungan hidup demi keselamatan dan keberlanjutan bangsa.',
    reference_source: 'Modul Bela Negara LAN RI; UU No. 23 Tahun 2019.'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'hard',
    question_text: 'Dalam menghadapi informasi provokatif yang mengadu domba masyarakat menjelang pemilu, bentuk sikap "setia pada Pancasila sebagai ideologi negara" adalah …',
    choices: [
      'Menjaga persatuan, menghormati perbedaan pilihan politik secara dewasa, dan menolak segala bentuk kekerasan serta ujaran kebencian',
      'Menghentikan hak pilih warga yang memiliki pandangan berbeda demi stabilitas',
      'Mengampanyekan boikot pemilu secara massal untuk menghindari konflik',
      'Menyebarkan rumor tandingan agar masyarakat ragu terhadap semua kandidat',
      'Memaksa rekan kerja memilih kandidat yang sama agar suasana kantor kondusif'
    ],
    explanation: 'Kesetiaan kepada Pancasila memandu warga menyikapi perbedaan politik secara demokratis, damai, dan konstitusional.',
    reference_source: 'Pancasila & Materi TWK Bela Negara.'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'medium',
    question_text: 'Komponen Cadangan (Komcad) dalam sistem pertahanan negara Indonesia memiliki sifat …',
    choices: [
      'Sukarela dan dapat dikerahkan untuk memperbesar serta memperkuat Komponen Utama (TNI) melalui mobilisasi resmi Presiden dengan persetujuan DPR',
      'Wajib bagi seluruh penduduk berusia 15 tahun ke atas tanpa seleksi',
      'Aktif bertugas menggantikan fungsi Polri dalam penegakan hukum sehari-hari',
      'Berdiri sendiri di bawah komando pemerintah daerah masing-masing',
      'Beroperasi permanen di luar koordinasi Kementerian Pertahanan'
    ],
    explanation: 'Sesuai UU No. 23 Tahun 2019, Komcad bersifat sukarela, bukan wajib militer, dan penggunaannya diatur ketat melalui mobilisasi resmi oleh Presiden atas persetujuan DPR.',
    reference_source: 'UU No. 23 Tahun 2019 tentang PSDN.'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'easy',
    question_text: 'Sikap seorang atlet nasional yang berlatih keras demi mengharumkan nama Indonesia di ajang internasional termasuk wujud bela negara melalui …',
    choices: [
      'Pengabdian sesuai profesi yang menumbuhkan kebanggaan dan martabat bangsa',
      'Pelaksanaan wajib militer jangka panjang di luar negeri',
      'Penggantian peran diplomat resmi di kedutaan besar',
      'Kewajiban konstitusional yang disertai ancaman pidana jika kalah bertanding',
      'Upaya memonopoli fasilitas olahraga nasional'
    ],
    explanation: 'Meraih prestasi dan menjaga sportivitas di tingkat dunia mengharumkan nama bangsa dan merupakan bentuk bela negara melalui profesi.',
    reference_source: 'UU No. 3 Tahun 2002; Modul Bela Negara.'
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'hard',
    question_text: 'Konsep Wawasan Nusantara sebagai geopolitik Indonesia memandang aspek kewilayahan dan kehidupan bangsa (Astagrata) terdiri atas trigatra dan pancagatra. Yang termasuk unsur trigatra (aspek alamiah) adalah …',
    choices: [
      'Lokasi/geografi, keadaan dan kekayaan alam, serta keadaan dan kemampuan penduduk',
      'Ideologi, politik, dan ekonomi',
      'Sosial budaya, pertahanan, dan keamanan',
      'Pendidikan, teknologi, dan diplomasi luar negeri',
      'Pemerintahan, hukum, dan anggaran negara'
    ],
    explanation: 'Trigatra meliputi aspek alamiah: Geografi, Kekayaan Alam, dan Demografi (Penduduk). Pancagatra meliputi aspek sosial: Ideologi, Politik, Ekonomi, Sosial Budaya, dan Pertahanan Keamanan (Ipoleksosbudhankam).',
    reference_source: 'Lemhannas RI – Ketahanan Nasional & Wawasan Nusantara.'
  },

  // =========================================================================
  // 4. EMPAT KONSENSUS KEBANGSAAN (16 soal)
  // =========================================================================
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'easy',
    question_text: 'Rumusan Pancasila yang sah dan mengikat secara konstitusional sebagai dasar negara Indonesia tercantum dalam …',
    choices: [
      'Pembukaan UUD NRI 1945 alinea keempat',
      'Piagam Jakarta tanggal 22 Juni 1945',
      'Pidato Ir. Soekarno tanggal 1 Juni 1945',
      'Batang Tubuh UUD NRI 1945 Pasal 36',
      'Dekrit Presiden tanggal 5 Juli 1959'
    ],
    explanation: 'PPKI mengesahkan UUD 1945 pada 18 Agustus 1945; rumusan resmi Pancasila sebagai dasar negara terdapat dalam Pembukaan UUD 1945 alinea ke-4.',
    reference_source: 'Pembukaan UUD NRI 1945; Tap MPR No. III/MPR/2000.'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'easy',
    question_text: 'Semboyan negara "Bhinneka Tunggal Ika" dikutip dari kakawin Sutasoma yang ditulis oleh …',
    choices: [
      'Mpu Tantular pada masa Kerajaan Majapahit',
      'Mpu Prapanca pada masa Kerajaan Majapahit',
      'Mpu Sedah pada masa Kerajaan Kediri',
      'Mpu Kanwa pada masa Kerajaan Kahuripan',
      'Ronggowarsito pada masa Kasunanan Surakarta'
    ],
    explanation: 'Frasa "Bhinneka tunggal ika, tan hana dharma mangrwa" terdapat dalam Kakawin Sutasoma karya Mpu Tantular pada abad ke-14 masa Majapahit.',
    reference_source: 'UUD NRI 1945 Pasal 36A; Kakawin Sutasoma.'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'medium',
    question_text: 'Kedudukan Pancasila sebagai ideologi terbuka berarti …',
    choices: [
      'Nilai dasarnya tetap dan tidak berubah, tetapi nilai instrumental dan praksisnya dapat berkembang mengikuti dinamika zaman tanpa menyimpang dari jati diri bangsa',
      'Seluruh sila Pancasila boleh diganti sewaktu-waktu berdasarkan suara mayoritas di media sosial',
      'Indonesia dapat mencampur Pancasila dengan ideologi yang bertentangan dengan Ketuhanan Yang Maha Esa',
      'Pancasila bersifat kaku dan menutup diri dari seluruh perkembangan ilmu pengetahuan',
      'Setiap daerah dapat membuat rumusan dasar negara sendiri sesuai tradisi lokal'
    ],
    explanation: 'Sebagai ideologi terbuka, Pancasila memiliki 3 dimensi nilai: nilai dasar (tetap), nilai instrumental (penjabaran dalam peraturan perundang-undangan), dan nilai praksis (penerapan nyata).',
    reference_source: 'Materi Pancasila sebagai Ideologi Terbuka.'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'medium',
    question_text: 'Dalam UUD NRI 1945 pasca-amandemen, kewajiban negara untuk memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD diatur dalam …',
    choices: [
      'Pasal 31 ayat (4)',
      'Pasal 32 ayat (1)',
      'Pasal 33 ayat (3)',
      'Pasal 34 ayat (2)',
      'Pasal 29 ayat (1)'
    ],
    explanation: 'Pasal 31 ayat (4) UUD NRI 1945 mengamanatkan negara memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN serta dari APBD.',
    reference_source: 'UUD NRI 1945 Pasal 31 ayat (4).'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'medium',
    question_text: 'Pengamalan sila keempat Pancasila ("Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan") dalam mengambil keputusan bersama tercermin pada sikap …',
    choices: [
      'Mengutamakan musyawarah untuk mufakat, menghargai perbedaan pendapat, dan melaksanakan hasil keputusan bersama dengan tanggung jawab',
      'Melaksanakan pemungutan suara sebelum seluruh anggota diberi kesempatan menyampaikan pendapat',
      'Memaksakan pendapat mayoritas tanpa memperhatikan perlindungan hak minoritas',
      'Menolak hasil rapat apabila tidak sesuai dengan usulan pribadi',
      'Menyerahkan seluruh keputusan kepada pimpinan tanpa melalui diskusi partisipatif'
    ],
    explanation: 'Demokrasi Pancasila bertumpu pada hikmat kebijaksanaan, musyawarah mufakat, penghormatan pendapat, dan komitmen menjalankan keputusan bersama.',
    reference_source: 'Butir Pengamalan Pancasila Sila ke-4.'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'hard',
    question_text: 'Perhatikan pasal dalam UUD NRI 1945:\n"Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat."\nKetentuan tersebut terdapat pada …',
    choices: [
      'Pasal 33 ayat (3)',
      'Pasal 33 ayat (1)',
      'Pasal 34 ayat (1)',
      'Pasal 27 ayat (2)',
      'Pasal 28H ayat (1)'
    ],
    explanation: 'Pasal 33 ayat (3) menegaskan prinsip penguasaan negara atas sumber daya alam strategis demi kesejahteraan sebesar-besarnya bagi rakyat.',
    reference_source: 'UUD NRI 1945 Pasal 33 ayat (3).'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'medium',
    question_text: 'Berdasarkan UU No. 12 Tahun 2011 sebagaimana diubah dengan UU No. 13 Tahun 2022, urutan tata peraturan perundang-undangan di Indonesia yang benar dari tertinggi ke terendah adalah …',
    choices: [
      'UUD NRI 1945, Ketetapan MPR, UU/Perppu, PP, Perpres, Perda Provinsi, Perda Kabupaten/Kota',
      'UUD NRI 1945, UU/Perppu, Ketetapan MPR, Perpres, PP, Perda Provinsi, Perda Kabupaten/Kota',
      'Pancasila, UUD NRI 1945, PP, UU, Perpres, Perda Provinsi, Perda Kabupaten/Kota',
      'UUD NRI 1945, Ketetapan MPR, PP, UU/Perppu, Perpres, Perda Kabupaten/Kota, Perda Provinsi',
      'UUD NRI 1945, Perppu, Ketetapan MPR, UU, Perpres, PP, Perda Provinsi'
    ],
    explanation: 'Pasal 7 ayat (1) UU No. 12/2011 jo. UU No. 13/2022 menetapkan hierarki: UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Provinsi → Perda Kab/Kota.',
    reference_source: 'UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022 Pasal 7.'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'easy',
    question_text: 'Pasal 1 ayat (1) UUD NRI 1945 menegaskan bahwa bentuk negara Indonesia adalah …',
    choices: [
      'Negara Kesatuan yang berbentuk Republik',
      'Negara Serikat yang berbentuk Republik',
      'Negara Kesatuan yang berbentuk Monarki Konstitusional',
      'Negara Konfederasi yang berbentuk Parlementer',
      'Negara Federal dengan otonomi mutlak tiap provinsi'
    ],
    explanation: 'Pasal 1 ayat (1) UUD NRI 1945: "Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik." Bentuk kesatuan juga tidak dapat diubah (Pasal 37 ayat 5).',
    reference_source: 'UUD NRI 1945 Pasal 1 ayat (1) dan Pasal 37 ayat (5).'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'hard',
    question_text: 'Menurut Pasal 37 ayat (5) UUD NRI 1945, bagian yang secara tegas dinyatakan tidak dapat dilakukan perubahan (amandemen) adalah …',
    choices: [
      'Bentuk Negara Kesatuan Republik Indonesia',
      'Masa jabatan anggota dewan perwakilan rakyat',
      'Susunan keanggotaan komisi yudisial',
      'Mekanisme pemilihan kepala daerah secara langsung',
      'Jumlah kementerian dalam kabinet presiden'
    ],
    explanation: 'Pasal 37 ayat (5) menegaskan: "Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan."',
    reference_source: 'UUD NRI 1945 Pasal 37 ayat (5).'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'medium',
    question_text: 'Seorang pengusaha tetap menghormati waktu beribadah karyawannya yang berbeda agama dan tidak memaksakan keyakinannya kepada bawahan. Tindakan tersebut paling tepat mencerminkan pengamalan sila …',
    choices: [
      'Pertama (Ketuhanan Yang Maha Esa)',
      'Kedua (Kemanusiaan yang Adil dan Beradab)',
      'Ketiga (Persatuan Indonesia)',
      'Keempat (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan)',
      'Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia)'
    ],
    explanation: 'Sila pertama mencakup sikap saling menghormati kebebasan menjalankan ibadah sesuai agama dan kepercayaan masing-masing tanpa paksaan.',
    reference_source: 'Butir Pengamalan Pancasila Sila ke-1; UUD 1945 Pasal 29 ayat (2).'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'medium',
    question_text: 'Makna "tidak memihak" dan "adil" dalam penerapan Bhinneka Tunggal Ika di masyarakat majemuk adalah …',
    choices: [
      'Memberikan perlakuan yang proporsional serta perlindungan hak yang setara bagi setiap kelompok suku, agama, ras, dan antargolongan',
      'Menghilangkan semua perbedaan budaya agar seluruh warga memiliki adat yang seragam',
      'Memberikan keistimewaan hukum hanya kepada kelompok mayoritas di suatu wilayah',
      'Memisahkan permukiman warga berdasarkan asal suku dan agama',
      'Menghindari interaksi sosial antarwarga yang berbeda latar belakang'
    ],
    explanation: 'Bhinneka Tunggal Ika adalah prinsip persatuan dalam keragaman yang menolak diskriminasi sekaligus menolak penyeragaman paksa.',
    reference_source: 'Empat Konsensus Kebangsaan – Bhinneka Tunggal Ika.'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'hard',
    question_text: 'Salah satu perubahan penting hasil amandemen UUD NRI 1945 (1999–2002) terkait lembaga peradilan adalah dibentuknya Mahkamah Konstitusi (MK) yang berwenang …',
    choices: [
      'Menguji undang-undang terhadap UUD NRI 1945 dan memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD',
      'Menjalankan fungsi penuntutan terhadap kasus tindak pidana korupsi tertentu',
      'Mengangkat dan memberhentikan menteri kabinet atas usulan DPR',
      'Mengaudit pengelolaan dan tanggung jawab keuangan negara setiap tahun',
      'Mengajukan rancangan undang-undang APBN kepada Presiden'
    ],
    explanation: 'Sesuai Pasal 24C ayat (1) UUD NRI 1945, MK berwenang menguji UU terhadap UUD, memutus sengketa kewenangan lembaga negara, pembubaran parpol, dan perselisihan hasil pemilu.',
    reference_source: 'UUD NRI 1945 Pasal 24C ayat (1).'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'medium',
    question_text: 'Hak asasi manusia menurut Pasal 28J ayat (1) dan (2) UUD NRI 1945 tidak bersifat mutlak tanpa batas, melainkan …',
    choices: [
      'Setiap orang wajib menghormati HAM orang lain dan tunduk pada pembatasan yang ditetapkan undang-undang demi ketertiban umum dan nilai moral',
      'HAM boleh dicabut sepenuhnya oleh pejabat daerah tanpa dasar hukum tertulis',
      'Kebebasan berpendapat bebas menebarkan fitnah dan kebencian tanpa pertanggungjawaban',
      'Hak warga hanya diberikan kepada mereka yang memiliki status ekonomi tertentu',
      'Pembatasan hak asasi tidak memerlukan aturan perundang-undangan'
    ],
    explanation: 'Pasal 28J menegaskan keseimbangan antara hak dan kewajiban asasi serta pembatasan proporsional oleh undang-undang.',
    reference_source: 'UUD NRI 1945 Pasal 28J.'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'medium',
    question_text: 'Perbedaan fokus antara pengamalan sila ke-2 (Kemanusiaan yang Adil dan Beradab) dan sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang tepat adalah …',
    choices: [
      'Sila ke-2 menekankan penghormatan harkat, martabat, dan kesetaraan sesama manusia; sila ke-5 menekankan pemerataan kesejahteraan, keseimbangan hak dan kewajiban sosial',
      'Sila ke-2 hanya berlaku dalam hubungan luar negeri, sedangkan sila ke-5 hanya berlaku di lingkungan keluarga',
      'Sila ke-2 mengatur tata cara ibadah, sedangkan sila ke-5 mengatur pemilihan presiden',
      'Sila ke-2 mendorong persaingan bebas, sedangkan sila ke-5 melarang kepemilikan pribadi',
      'Keduanya tidak memiliki perbedaan makna sama sekali dalam kehidupan bermasyarakat'
    ],
    explanation: 'Sila ke-2 berfokus pada nilai kemanusiaan dan adab individu terhadap sesama; sila ke-5 berfokus pada keadilan distributif dan kesejahteraan masyarakat secara luas.',
    reference_source: 'Materi TWK Empat Konsensus Kebangsaan – Pancasila.'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'easy',
    question_text: 'Konsep otonomi daerah dalam kerangka NKRI dijalankan dengan prinsip desentralisasi agar …',
    choices: [
      'Pelayanan publik menjadi lebih dekat, cepat, dan sesuai kebutuhan masyarakat lokal dengan tetap dalam naungan kedaulatan NKRI',
      'Setiap provinsi berhak mendirikan mata uang dan angkatan bersenjata sendiri',
      'Pemerintah pusat kehilangan seluruh kewenangan dalam bidang pertahanan dan politik luar negeri',
      'Daerah kaya tidak perlu berkontribusi bagi pemerataan pembangunan daerah lain',
      'Peraturan daerah boleh bertentangan dengan Undang-Undang Dasar 1945'
    ],
    explanation: 'Otonomi daerah mempercepat kesejahteraan lokal dalam bingkai negara kesatuan; urusan absolut (politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, agama) tetap di tangan pusat.',
    reference_source: 'UUD NRI 1945 Pasal 18; UU No. 23 Tahun 2014 tentang Pemerintahan Daerah.'
  },
  {
    subcategory: 'Empat Konsensus Kebangsaan',
    difficulty: 'hard',
    question_text: 'Pernyataan "negara hukum" (rechtsstaat/rule of law) dalam Pasal 1 ayat (3) UUD NRI 1945 mengandung konsekuensi utama bahwa …',
    choices: [
      'Segala tindakan penyelenggara negara dan warga negara harus berlandaskan hukum yang adil, bukan atas dasar kekuasaan semata',
      'Presiden memiliki kekuasaan mutlak tanpa pengawasan lembaga legislatif dan yudikatif',
      'Hukum hanya berlaku bagi masyarakat biasa dan mengecualikan pejabat tinggi',
      'Peraturan tidak tertulis dapat membatalkan undang-undang yang berlaku resmi',
      'Pengadilan berada di bawah kendali langsung kementerian teknis'
    ],
    explanation: 'Supremasi hukum, persamaan di hadapan hukum, dan jaminan HAM merupakan pilar utama negara hukum Indonesia sesuai Pasal 1 ayat (3) UUD NRI 1945.',
    reference_source: 'UUD NRI 1945 Pasal 1 ayat (3).'
  },

  // =========================================================================
  // 5. BAHASA INDONESIA (16 soal)
  // =========================================================================
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'easy',
    question_text: 'Manakah kelompok kata berikut yang seluruhnya merupakan kata baku sesuai KBBI?',
    choices: [
      'Apotek, risiko, praktik, analisis',
      'Apotik, resiko, praktek, analisa',
      'Apotek, resiko, praktik, analisa',
      'Apotik, risiko, praktek, analisis',
      'Apotek, risiko, praktek, analisis'
    ],
    explanation: 'Bentuk baku KBBI adalah apotek, risiko, praktik, dan analisis (bukan apotik, resiko, praktek, analisa).',
    reference_source: 'KBBI VI Daring, Badan Pengembangan dan Pembinaan Bahasa.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'easy',
    question_text: 'Penulisan kata depan "di" yang benar menurut EYD Edisi V terdapat pada kalimat …',
    choices: [
      'Dokumen penting tersebut disimpan di ruang arsip lantai dua.',
      'Dokumen penting tersebut di simpan diruang arsip lantai dua.',
      'Para peserta berkumpul diaula sebelum ujian dimulai.',
      'Jadwal seleksi terbaru telah di umumkan melalui laman resmi.',
      'Berkas lamaran harus dikirim kan dialamat panitia.'
    ],
    explanation: 'Menurut EYD V, imbuhan "di-" ditulis serangkai (disimpan), sedangkan kata depan penunjuk tempat "di" ditulis terpisah (di ruang arsip).',
    reference_source: 'EYD Edisi V (2022) – Penulisan Kata Depan.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'medium',
    question_text: 'Kalimat berikut ini yang paling efektif dan baku adalah …',
    choices: [
      'Peserta yang telah mendaftar wajib hadir 30 menit sebelum ujian dimulai.',
      'Bagi peserta yang telah mendaftar wajib hadir 30 menit sebelum ujian dimulai.',
      'Para peserta-peserta yang sudah mendaftar diharapkan supaya hadir tepat waktu.',
      'Kepada seluruh para peserta dimohon untuk segera memasuki ruang ujian.',
      'Di dalam rapat itu membahas tentang peningkatan mutu pelayanan publik.'
    ],
    explanation: 'Kalimat efektif harus memiliki subjek yang jelas dan hemat kata. Kata "bagi", "kepada", dan "di dalam" di awal kalimat membuat subjek menjadi kabur; pengulangan "para peserta-peserta" juga tidak efektif.',
    reference_source: 'Tata Bahasa Baku Bahasa Indonesia; EYD Edisi V.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'medium',
    question_text: 'Perhatikan penggunaan huruf kapital yang benar menurut EYD Edisi V pada kalimat berikut:',
    choices: [
      'Gubernur Jawa Barat menghadiri peresmian jembatan di Kabupaten Bandung.',
      'gubernur jawa barat menghadiri peresmian jembatan di kabupaten bandung.',
      'Gubernur jawa barat menghadiri Peresmian Jembatan di kabupaten Bandung.',
      'Gubernur Jawa Barat menghadiri peresmian Jembatan di kabupaten bandung.',
      'gubernur Jawa Barat menghadiri peresmian Jembatan di Kabupaten Bandung.'
    ],
    explanation: 'Huruf kapital dipakai untuk jabatan yang diikuti nama wilayah/orang (Gubernur Jawa Barat) serta nama geografi spesifik (Kabupaten Bandung), bukan pada kata umum "jembatan".',
    reference_source: 'EYD Edisi V (2022) – Penggunaan Huruf Kapital.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'medium',
    question_text: 'Bacalah paragraf berikut!\n"Transformasi digital memudahkan masyarakat mengurus perizinan tanpa harus antre berjam-jam di kantor dinas. Namun, instansi pemerintah tetap perlu menyediakan loket pendampingan bagi warga lanjut usia dan penyandang disabilitas. Dengan demikian, inovasi teknologi dapat meningkatkan efisiensi sekaligus menjaga prinsip inklusivitas layanan."\nIde pokok paragraf tersebut adalah …',
    choices: [
      'Transformasi digital mempercepat layanan, tetapi tetap memerlukan pendampingan agar inklusif bagi seluruh warga',
      'Masyarakat lanjut usia menolak menggunakan layanan perizinan berbasis komputer',
      'Antrean di kantor dinas hanya dapat diatasi dengan menambah jumlah gedung layanan',
      'Semua layanan publik harus sepenuhnya menghapus loket tatap muka mulai tahun depan',
      'Teknologi informasi merupakan satu-satunya syarat keberhasilan pelayanan publik'
    ],
    explanation: 'Paragraf tersebut bersifat campuran yang menekankan keseimbangan antara efisiensi digital dan inklusivitas melalui loket pendampingan bagi kelompok rentan.',
    reference_source: 'Materi TWK Bahasa Indonesia – Ide Pokok Paragraf.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'medium',
    question_text: 'Penulisan gabungan kata yang tepat sesuai EYD Edisi V terdapat pada deret …',
    choices: [
      'Tanggung jawab, kerja sama, terima kasih, mempertanggungjawabkan',
      'Tanggungjawab, kerjasama, terimakasih, mempertanggungjawabkan',
      'Tanggung jawab, kerja sama, terimakasih, mempertanggung jawabkan',
      'Tanggungjawab, kerja sama, terima kasih, mempertanggung jawabkan',
      'Tanggung jawab, kerjasama, terima kasih, mempertanggungjawabkan'
    ],
    explanation: 'Gabungan kata ditulis terpisah jika tidak mendapat awalan dan akhiran sekaligus (tanggung jawab, kerja sama, terima kasih), dan ditulis serangkai jika mendapat awalan serta akhiran sekaligus (mempertanggungjawabkan).',
    reference_source: 'EYD Edisi V (2022) – Gabungan Kata.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'hard',
    question_text: 'Imbuhan "meN-" pada kata dasar berawalan huruf K, T, S, P (yang tidak berupa gugus konsonan) akan luluh. Manakah pasangan kata bentukan yang SELURUHNYA benar?',
    choices: [
      'Memengaruhi, menyukseskan, menaati, mengkritik',
      'Mempengaruhi, mensukseskan, mentaati, mengritik',
      'Memengaruhi, mensukseskan, menaati, mengkritik',
      'Mempengaruhi, menyukseskan, mentaati, mengkritik',
      'Memengaruhi, menyukseskan, menaati, mengritik'
    ],
    explanation: 'p→luluh (pengaruh→memengaruhi), s→luluh (sukses→menyukseskan), t→luluh (taat→menaati), sedangkan gugus konsonan "kr" pada kritik tidak luluh (mengkritik).',
    reference_source: 'KBBI & Tata Bahasa Baku Bahasa Indonesia.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'medium',
    question_text: 'Penggunaan tanda koma (,) yang tepat menurut EYD Edisi V terdapat pada kalimat …',
    choices: [
      'Oleh karena itu, setiap unit kerja harus menyusun laporan evaluasi tepat waktu.',
      'Oleh karena itu setiap unit kerja harus menyusun laporan, evaluasi tepat waktu.',
      'Setiap unit kerja, harus menyusun laporan evaluasi tepat waktu.',
      'Laporan evaluasi tersebut harus dikirim, sebelum hari Jumat.',
      'Meskipun hujan deras, namun para peserta tetap datang tepat waktu.'
    ],
    explanation: 'Tanda koma digunakan di belakang ungkapan penghubung antarkalimat seperti "Oleh karena itu,", "Jadi,", dan "Namun,". Tanda koma tidak memisahkan subjek dari predikat.',
    reference_source: 'EYD Edisi V (2022) – Tanda Koma.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'easy',
    question_text: 'Manakah penggunaan kata serapan baku yang benar untuk melengkapi kalimat: "Peningkatan … pelayanan publik memerlukan … kerja yang jelas dan terukur."',
    choices: [
      'kualitas; sistem',
      'kwalitas; sistim',
      'kualitas; sistim',
      'kwalitas; sistem',
      'kuwalitas; system'
    ],
    explanation: 'Sesuai KBBI, bentuk bakunya adalah "kualitas" (bukan kwalitas) dan "sistem" (bukan sistim).',
    reference_source: 'KBBI VI Daring.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'hard',
    question_text: 'Kalimat yang menggunakan kata secara tepat dan tidak bermakna ganda (tidak ambigu) adalah …',
    choices: [
      'Panitia mengumumkan jadwal ujian baru kepada seluruh peserta pada pagi ini.',
      'Buku panduan teknis milik kepala dinas yang baru itu disimpan di lemari.',
      'Istri pejabat yang ramah itu sedang membuka bazar amal.',
      'Anak kepala sekolah yang pintar itu berhasil meraih beasiswa nasional.',
      'Rumah pegawai di ujung jalan yang dicat biru itu akan direnovasi.'
    ],
    explanation: 'Kalimat "Panitia mengumumkan jadwal ujian baru kepada seluruh peserta pada pagi ini." jelas dan tidak ambigu, sedangkan pilihan lain memiliki klausa "yang …" yang dapat ditafsirkan ganda.',
    reference_source: 'Materi Kalimat Efektif & Ketaksaan (Ambiguitas).'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'medium',
    question_text: 'Pasangan kata penghubung (konjungsi) korelatif yang tepat adalah …',
    choices: [
      'Baik … maupun … ; tidak hanya … tetapi juga …',
      'Baik … atau pun … ; bukan hanya … namun …',
      'Antara … dengan … ; walaupun … namun …',
      'Meskipun … tetapi … ; sebab … karena …',
      'Tidak … melainkan … ; agar … supaya …'
    ],
    explanation: 'Konjungsi korelatif baku antara lain: baik … maupun …, tidak hanya … tetapi juga …, bukan … melainkan …, entah … entah ….',
    reference_source: 'Tata Bahasa Baku Bahasa Indonesia.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'easy',
    question_text: 'Kedudukan bahasa Indonesia sebagai bahasa negara tercantum dalam UUD NRI 1945 …',
    choices: [
      'Pasal 36',
      'Pasal 35',
      'Pasal 36A',
      'Pasal 36B',
      'Pasal 34'
    ],
    explanation: 'Pasal 35 = Bendera (Sang Merah Putih), Pasal 36 = Bahasa (Bahasa Indonesia), Pasal 36A = Lambang (Garuda Pancasila), Pasal 36B = Lagu Kebangsaan (Indonesia Raya).',
    reference_source: 'UUD NRI 1945 Pasal 36; UU No. 24 Tahun 2009.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'medium',
    question_text: 'Kalimat berikut yang mengandung penulisan kata ganti dan partikel yang tepat menurut EYD Edisi V adalah …',
    choices: [
      'Surat itu pun telah kami terima sejak kemarin, apa pun kendalanya akan segera kami tindak lanjuti.',
      'Surat itupun telah kami terima sejak kemarin, apapun kendalanya akan segera kami tindaklanjuti.',
      'Surat itu pun telah kami terima sejak kemarin, apapun kendalanya akan segera kami tindak lanjuti.',
      'Walaupun hujan deras, dia tetap hadir dan membawa buku ku.',
      'Jangan lah ragu menyampaikan pendapat mu dalam forum resmi.'
    ],
    explanation: 'Partikel "pun" ditulis terpisah kecuali pada 12 kata padu (meskipun, walaupun, adapun, dll.), jadi "itu pun" dan "apa pun" dipisah; sedangkan -lah, -kah, ku-, mu- ditulis serangkai.',
    reference_source: 'EYD Edisi V (2022) – Partikel pun, lah, kah.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'hard',
    question_text: 'Bacalah kutipan berikut!\n"Pemanasan global bukan lagi isu masa depan, melainkan realitas yang dirasakan saat ini. Pola curah hujan menjadi tidak menentu sehingga memengaruhi masa tanam petani. Oleh sebab itu, adaptasi pertanian melalui benih tahan cuaca ekstrem menjadi kebutuhan mendesak."\nHubungan antarkalimat yang ditandai frasa "Oleh sebab itu" menunjukkan hubungan …',
    choices: [
      'Sebab-akibat (kausalitas)',
      'Pertentangan (kontrastif)',
      'Penambahan (aditif)',
      'Pilihan (alternatif)',
      'Urutan waktu (kronologis)'
    ],
    explanation: 'Frasa "Oleh sebab itu" menandakan simpulan atau akibat dari pernyataan-pernyataan yang dipaparkan sebelumnya.',
    reference_source: 'Materi Kohesi & Koherensi Paragraf.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'medium',
    question_text: 'Penulisan gelar akademik dan sapaan yang benar menurut EYD Edisi V adalah …',
    choices: [
      'Dr. Ratna Sari, M.Si.',
      'DR. Ratna Sari, Msi',
      'Dr Ratna Sari, M.Si',
      'Dr. Ratna Sari. M.Si.',
      'dr. Ratna Sari, M. Si'
    ],
    explanation: 'Gelar doktor disingkat "Dr." (D kapital, r kecil), diikuti tanda titik; koma memisahkan nama dan gelar; "M.Si." menggunakan titik setelah setiap unsur singkatan.',
    reference_source: 'EYD Edisi V (2022) – Tanda Baca & Singkatan Gelar.'
  },
  {
    subcategory: 'Bahasa Indonesia',
    difficulty: 'medium',
    question_text: 'Manakah kalimat yang menggunakan ragam bahasa resmi dan tidak memuat pleonasme (pemborosan kata)?',
    choices: [
      'Tim evaluasi meninjau hasil survei kepuasan masyarakat secara berkala.',
      'Mereka maju ke depan kelas sambil naik ke atas panggung.',
      'Para hadirin sekalian dimohon agar supaya segera duduk.',
      'Sejak dari pagi tadi, layanan antrean daring sempat mengalami gangguan.',
      'Demi untuk kelancaran acara, semua tamu harap menjaga ketertiban.'
    ],
    explanation: 'Kalimat "Tim evaluasi meninjau hasil survei kepuasan masyarakat secara berkala." hemat dan baku. Pilihan lain mengandung pleonasme: maju ke depan, naik ke atas, para hadirin sekalian, agar supaya, sejak dari pagi tadi, demi untuk.',
    reference_source: 'Materi TWK Bahasa Indonesia – Kehematan Kalimat.'
  }
];
