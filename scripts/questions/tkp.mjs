// 120 soal TKP variatif berdasarkan kisi-kisi resmi SKD CPNS (KepmenPANRB 674/2026 & 321/2024)
// 6 subtes resmi x 20 soal = 120 soal.
// Pada array choices: indeks 0 = bobot 5 (terbaik), indeks 1 = 4, indeks 2 = 3, indeks 3 = 2, indeks 4 = 1.
// Urutan opsi diacak secara deterministik saat generate-seed.mjs dijalankan.

export const tkpQuestions = [
  // =========================================================================
  // 1. PELAYANAN PUBLIK (20 soal)
  // =========================================================================
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'easy',
    question_text: 'Seorang warga datang menjelang jam tutup loket dengan berkas yang belum lengkap satu lembar, padahal ia menempuh perjalanan dua jam dari desa terpencil. Sikap Anda adalah …',
    choices: [
      'Menyambut dengan ramah, membantu memverifikasi seluruh berkas yang sudah ada, memberikan daftar kekurangan tertulis, serta menawarkan jalur pengiriman susulan resmi/daring agar ia tidak perlu bolak-balik',
      'Menjelaskan dengan sopan berkas yang kurang dan mempersilakannya datang kembali keesokan hari di pagi hari',
      'Meminta petugas jaga lain memeriksa berkasnya sambil Anda merapikan meja kerja',
      'Menolak memproses berkas secara singkat karena waktu pelayanan hampir selesai',
      'Menyuruhnya pulang tanpa menjelaskan dokumen apa saja yang masih kurang'
    ],
    explanation: 'Pelayanan publik prima memadukan empati, kejelasan informasi, kemudahan akses, dan kepatuhan pada prosedur tanpa melanggar aturan.',
    reference_source: 'UU No. 25 Tahun 2009 tentang Pelayanan Publik; Core Values BerAKHLAK.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'medium',
    question_text: 'Seorang pemohon lansia tampak kebingungan mengoperasikan mesin antrean layar sentuh di ruang tunggu instansi Anda sementara antrean mulai memanjang. Tindakan Anda adalah …',
    choices: [
      'Segera membantu lansia mengambil nomor antrean, menjelaskan alur dengan bahasa sederhana, dan mengarahkannya ke kursi prioritas sambil memastikan antrean tetap tertib',
      'Mengarahkannya dengan suara jelas dari meja Anda agar membaca petunjuk di samping mesin',
      'Meminta warga di belakangnya membantu lansia tersebut mengambil nomor antrean',
      'Membiarkannya mencoba sendiri agar terbiasa dengan sistem digital',
      'Menyuruhnya datang bersama anggota keluarga lain kali'
    ],
    explanation: 'ASN harus responsif dan inklusif terhadap kelompok rentan (lansia, disabilitas, ibu hamil) dengan memberikan pendampingan langsung dan ramah.',
    reference_source: 'Prinsip Pelayanan Publik Inklusif; UU No. 25 Tahun 2009.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'medium',
    question_text: 'Seorang warga menyampaikan keluhan dengan nada tinggi di loket karena merasa dokumennya terlalu lama diproses. Respons paling tepat adalah …',
    choices: [
      'Tetap tenang, mendengarkan tanpa memotong, memohon maaf atas ketidaknyamanan, mengecek status berkas secara nyata, lalu memberikan kepastian waktu penyelesaian',
      'Menjelaskan dengan tenang prosedur dan standar waktu layanan agar ia memahami penyebab keterlambatan',
      'Meminta atasan atau petugas keamanan mendampingi agar warga tidak semakin emosional',
      'Meminta warga menurunkan suaranya terlebih dahulu sebelum Anda mau mengecek berkasnya',
      'Membalas dengan nada tegas agar warga menghormati petugas yang sedang bekerja'
    ],
    explanation: 'Pengendalian emosi, empati, validasi keluhan, dan pemberian solusi terukur adalah standar pelayanan publik profesional saat menghadapi komplain.',
    reference_source: 'Standar Pelayanan Publik & Etika ASN.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'easy',
    question_text: 'Teman lama Anda menghubungi dan meminta berkas izinnya didahulukan dari antrean resmi karena ia sedang terburu-buru. Sikap Anda adalah …',
    choices: [
      'Menolak dengan sopan, menjelaskan bahwa semua pemohon berhak diperlakukan setara sesuai antrean, dan tetap membantunya melalui prosedur normal dengan cepat dan tepat',
      'Menolak permintaannya dengan menjelaskan aturan kedisiplinan antrean kantor',
      'Menyarankannya datang di waktu yang lebih sepi agar waktu tunggunya singkat',
      'Menaruh berkasnya sedikit lebih atas setelah pemohon di depan selesai',
      'Langsung mendahulukan berkasnya diam-diam demi menjaga pertemanan'
    ],
    explanation: 'Pelayanan publik harus berkeadilan dan nondiskriminatif; hubungan pribadi tidak boleh mengalahkan prinsip kesetaraan layanan.',
    reference_source: 'Core Values ASN BerAKHLAK (Berorientasi Pelayanan & Akuntabel).'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'medium',
    question_text: 'Warga penyandang disabilitas tunarungu datang ke loket layanan untuk menanyakan syarat perizinan, dan tidak membawa pendamping. Langkah Anda adalah …',
    choices: [
      'Berkomunikasi dengan sabar menggunakan media tulisan, formulir visual, atau bahasa isyarat dasar yang dipahami hingga seluruh kebutuhannya jelas dan tuntas',
      'Menyerahkan brosur persyaratan tercetak dan menuliskan nomor kontak layanan informasi',
      'Meminta bantuan rekan yang pernah mengikuti pelatihan layanan ramah disabilitas',
      'Berbicara dengan suara lebih keras dan berharap ia dapat memahami gerak bibir Anda',
      'Memintanya pulang dulu dan kembali dengan membawa keluarga yang bisa mendengar'
    ],
    explanation: 'Aksesibilitas layanan publik menuntut penyesuaian cara komunikasi sesuai kebutuhan pemohon agar hak informasinya terpenuhi secara setara.',
    reference_source: 'UU No. 8 Tahun 2016 tentang Penyandang Disabilitas.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'hard',
    question_text: 'Sistem pendaftaran daring instansi Anda mendadak mengalami gangguan teknis selama dua jam sehingga puluhan pemohon di ruang tunggu tidak bisa mendapatkan nomor layanan. Tindakan terbaik Anda adalah …',
    choices: [
      'Mengumumkan situasi secara jujur, segera mengaktifkan prosedur pencatatan antrean manual sementara agar layanan tetap berjalan, sekaligus berkoordinasi dengan tim TI untuk percepatan pemulihan',
      'Memberikan pengumuman estimasi perbaikan dan menyediakan air minum di ruang tunggu agar warga nyaman menunggu',
      'Melaporkan gangguan kepada atasan dan menunggu instruksi tertulis mengenai langkah selanjutnya',
      'Meminta seluruh pemohon menunggu tanpa kepastian sampai sistem kembali normal',
      'Menutup loket sementara dan menyuruh warga kembali minggu depan'
    ],
    explanation: 'Kontinuitas layanan publik menjadi prioritas; petugas harus solutif dengan mitigasi darurat manual sembari transparan terhadap kendala teknis.',
    reference_source: 'Prinsip Pelayanan Publik Responsif & Kontinuitas Layanan.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'medium',
    question_text: 'Setelah menerima layanan, seorang warga menawarkan uang tips sebagai ucapan terima kasih atas keramahan Anda. Tindakan Anda adalah …',
    choices: [
      'Menolak secara halus dan penuh senyum, menegaskan bahwa pelayanan prima merupakan kewajiban gratis tanpa pungutan di luar ketentuan, lalu mengarahkannya mengisi survei kepuasan layanan',
      'Menolak dengan sopan sambil menyampaikan terima kasih atas apresiasinya',
      'Mengarahkannya memberikan saran positif di kotak saran kantor sebagai pengganti uang',
      'Menerimanya untuk dimasukkan ke kotak kas bersama ruang staf',
      'Menerimanya langsung karena warga tersebut memberikannya dengan ikhlas'
    ],
    explanation: 'ASN dilarang menerima imbalan apa pun atas layanan yang menjadi tugas pokoknya. Mengarahkan ke survei kepuasan adalah cara apresiatif yang sah.',
    reference_source: 'UU Pelayanan Publik & Pengendalian Gratifikasi KPK.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'medium',
    question_text: 'Banyak warga mengeluh di kolom komentar akun resmi bahwa informasi persyaratan di laman web instansi sulit dipahami karena penuh istilah hukum yang rumit. Sebagai petugas pengelola layanan, Anda …',
    choices: [
      'Menyusun ulang panduan menjadi infografis dan bahasa sederhana lengkap dengan daftar periksa serta contoh pengisian, lalu mengusulkannya kepada atasan untuk dipublikasikan',
      'Membuat ringkasan poin-poin utama di media sosial untuk menjawab pertanyaan yang sering muncul',
      'Meneruskan seluruh masukan warga tersebut kepada tim kehumasan untuk dievaluasi',
      'Membalas komentar dengan menyarankan warga membaca peraturan asli secara teliti',
      'Membiarkan halaman web apa adanya karena istilah hukum memang wajib dipakai resmi'
    ],
    explanation: 'Keterbukaan dan kejelasan informasi publik menuntut penyajian yang mudah dipahami masyarakat awam tanpa mengurangi akurasi aturan.',
    reference_source: 'UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'easy',
    question_text: 'Warga menanyakan layanan yang ternyata menjadi kewenangan dinas lain di lantai berbeda. Sikap paling tepat adalah …',
    choices: [
      'Menjelaskan dengan ramah bahwa layanan tersebut berada di dinas terkait, memberikan petunjuk arah yang jelas serta persyaratan awal yang perlu disiapkan agar warga tidak bolak-balik',
      'Mengarahkan warga dengan sopan ke meja informasi atau dinas terkait di lantai tujuan',
      'Menyebutkan nama dinas yang berwenang dan mempersilakannya mencari sendiri lokasi ruangannya',
      'Mengatakan singkat bahwa Anda tidak menangani layanan tersebut',
      'Menyuruhnya keluar dari antrean karena salah loket'
    ],
    explanation: 'Melayani sepenuh hati berarti tetap membantu mengarahkan masyarakat dengan informasi akurat meski bukan kewenangan langsung unit Anda.',
    reference_source: 'Core Values BerAKHLAK – Berorientasi Pelayanan.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'medium',
    question_text: 'Di ruang tunggu pelayanan terlihat seorang ibu hamil dan seorang lansia harus berdiri karena kursi penuh oleh pengunjung muda. Apa yang Anda lakukan?',
    choices: [
      'Dengan sopan mengajak pengunjung yang lebih bugar memberikan kursi bagi ibu hamil dan lansia, serta memastikan tanda kursi prioritas terlihat jelas',
      'Memanggil petugas keamanan untuk membantu mencarikan kursi tambahan bagi mereka',
      'Mengumumkan lewat pengeras suara agar penumpang ruang tunggu memperhatikan fasilitas prioritas',
      'Menunggu apakah ada pengunjung lain yang berinisiatif menawarkan tempat duduknya',
      'Tidak bertindak karena kursi ruang tunggu berlaku siapa cepat dia dapat'
    ],
    explanation: 'Kepekaan sosial dan pengelolaan fasilitas ramah kelompok rentan merupakan bagian dari standar kualitas pelayanan publik.',
    reference_source: 'Standar Pelayanan Publik Ramah Kelompok Rentan.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'hard',
    question_text: 'Anda menemukan bahwa salah satu formulir wajib di unit layanan Anda sebenarnya meminta data yang sudah tersimpan di basis data internal sehingga memperlambat proses warga. Tindakan Anda adalah …',
    choices: [
      'Mencatat temuan tersebut dan menyusun usulan penyederhanaan prosedur kepada pimpinan agar data cukup ditarik otomatis demi memangkas waktu layanan masyarakat',
      'Membantu warga mengisi kolom yang berulang tersebut agar waktu antrean sedikit lebih cepat',
      'Membahas temuan tersebut bersama rekan kerja saat rapat evaluasi bulanan',
      'Tetap meminta warga mengisi seluruh kolom sesuai formulir lama tanpa mengusulkan perbaikan',
      'Menghapus kolom tersebut sendiri tanpa koordinasi atau persetujuan pimpinan'
    ],
    explanation: 'ASN yang berorientasi pelayanan aktif mendorong perbaikan berkelanjutan (continuous improvement) melalui jalur resmi.',
    reference_source: 'Core Values BerAKHLAK – Berorientasi Pelayanan & Adaptif.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'easy',
    question_text: 'Saat jam istirahat siang, masih ada satu warga yang antreannya terlewat dua menit sebelum loket istirahat dan tampak kelelahan. Sikap Anda adalah …',
    choices: [
      'Menyelesaikan layanan satu warga tersebut terlebih dahulu dengan ramah selama waktunya singkat, baru kemudian mengambil waktu istirahat',
      'Memintanya menunggu dengan nyaman di kursi tunggu dan berjanji mendahulukannya tepat saat loket buka kembali',
      'Menyampaikan jadwal buka kembali secara sopan dan memohon pengertiannya',
      'Menutup loket tepat waktu sesuai jadwal karena itu hak istirahat pegawai',
      'Meninggalkan meja tanpa memberi tahu pemohon yang masih menunggu'
    ],
    explanation: 'Fleksibilitas proporsional tanpa melanggar aturan menunjukkan kepedulian tinggi terhadap kebutuhan dan kenyamanan masyarakat.',
    reference_source: 'Etika Pelayanan Publik ASN.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'medium',
    question_text: 'Anda menerima telepon pengaduan dari masyarakat terkait pelayanan unit lain di instansi Anda. Anda tidak mengetahui detail kejadian tersebut. Respons terbaik adalah …',
    choices: [
      'Mendengarkan dengan penuh perhatian, mencatat kronologi dan kontak pelapor, meneruskan pengaduan ke unit berwenang/kanal SP4N-LAPOR!, serta memastikan pelapor mendapat informasi tindak lanjut',
      'Mencatat poin pengaduan lalu berjanji meneruskannya kepada kepala unit terkait',
      'Memberikan nomor telepon langsung unit terkait agar pelapor dapat menghubungi sendiri',
      'Menyampaikan bahwa Anda tidak tahu-menahu karena berada di bagian yang berbeda',
      'Meminta pelapor menghubungi kembali lain kali saat jam kerja unit tersebut senggang'
    ],
    explanation: 'Setiap pengaduan warga harus dikelola profesional sebagai pintu perbaikan kualitas instansi secara keseluruhan.',
    reference_source: 'Pengelolaan Pengaduan Pelayanan Publik (SP4N-LAPOR!).'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'medium',
    question_text: 'Survei kepuasan masyarakat triwulan terakhir menunjukkan skor "kecepatan waktu layanan" menurun tipis dibanding triwulan sebelumnya. Langkah yang Anda ambil adalah …',
    choices: [
      'Menganalisis data waktu proses per tahap bersama tim untuk menemukan titik hambatan, lalu merumuskan dan menguji langkah percepatan yang terukur',
      'Menyampaikan hasil survei kepada rekan loket agar semua bekerja lebih cepat minggu depan',
      'Membandingkan hasil survei dengan target minimal untuk melihat apakah masih di atas ambang batas',
      'Menganggap penurunan tipis tersebut sebagai fluktuasi wajar tanpa perlu analisis lanjut',
      'Meragukan objektivitas survei karena warga dianggap terlalu banyak menuntut'
    ],
    explanation: 'Pelayanan publik berbasis bukti menuntut evaluasi data untuk perbaikan proses yang nyata dan terukur.',
    reference_source: 'PermenPANRB tentang Pedoman Survei Kepuasan Masyarakat.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'hard',
    question_text: 'Sebuah kebijakan baru mewajibkan perubahan persyaratan perizinan mulai awal bulan depan, namun banyak pelaku usaha kecil belum mengetahuinya. Sikap terbaik instansi Anda adalah …',
    choices: [
      'Menggencarkan sosialisasi proaktif lewat berbagai kanal (laman web, media sosial, komunitas UMKM, dan poster loket) serta membuka meja konsultasi masa transisi',
      'Memasang pengumuman tertulis di papan informasi kantor dan laman resmi instansi',
      'Menjelaskan perubahan persyaratan ketika pelaku usaha datang mengurus izin bulan depan',
      'Menerapkan aturan baru mendadak agar masyarakat segera belajar mematuhinya',
      'Menunda penerapan aturan baru tanpa melapor kepada pimpinan'
    ],
    explanation: 'Sosialisasi proaktif dan pendampingan transisi meminimalkan kebingungan masyarakat dan memastikan kepatuhan publik secara adil.',
    reference_source: 'Asas Keterbukaan & Pelayanan Publik.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'easy',
    question_text: 'Dalam melayani masyarakat, bahasa tubuh dan tutur kata yang paling mencerminkan sikap ramah adalah …',
    choices: [
      'Senyum tulus, kontak mata wajar, intonasi sopan, fokus mendengarkan kebutuhan pemohon tanpa sibuk melihat ponsel',
      'Berbicara dengan sopan dan jelas sambil sesekali melihat layar komputer untuk input data',
      'Menyapa pemohon secara formal sesuai kalimat standar kantor saja',
      'Melayani sambil mengobrol singkat dengan rekan kerja di meja sebelah',
      'Berbicara dengan nada datar dan menghindari menatap pemohon agar terlihat serius'
    ],
    explanation: 'Komunikasi nonverbal dan perhatian penuh membangun rasa dihargai dan kepercayaan masyarakat terhadap instansi.',
    reference_source: 'Etika & Budaya Pelayanan Prima (Service Excellence).'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'medium',
    question_text: 'Seorang pemohon salah memahami informasi jadwal pengambilan sertifikat dan datang sehari lebih cepat dari tanggal tertera. Tindakan Anda adalah …',
    choices: [
      'Menjelaskan dengan ramah jadwal sebenarnya, mengecek apakah kebetulan dokumen sudah siap lebih awal agar bisa langsung diserahkan atau dijadwalkan pengirimannya secara jelas',
      'Menunjukkan tanggal pada tanda terima dengan sopan dan mengonfirmasi jam layanan besok',
      'Menjelaskan kekeliruan jadwal tersebut dan meminta pemohon datang kembali keesokan hari',
      'Menyalahkan pemohon karena kurang teliti membaca bukti pengambilan',
      'Mengabaikan pemohon karena belum sesuai jadwal kedatangannya'
    ],
    explanation: 'Berorientasi pada solusi: jika dokumen memang sudah selesai dan prosedur membolehkan, membantu lebih cepat memberi pengalaman layanan terbaik.',
    reference_source: 'Core Values BerAKHLAK – Berorientasi Pelayanan.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'medium',
    question_text: 'Ketika Anda harus menolak permohonan warga karena tidak memenuhi syarat peraturan, cara penyampaian yang paling tepat adalah …',
    choices: [
      'Menyampaikan alasan penolakan dengan empati dan rujukan aturan jelas, serta menjelaskan langkah perbaikan apa saja yang dapat ditempuh agar permohonan memenuhi syarat',
      'Menjelaskan pasal aturan yang belum terpenuhi secara sopan dan objektif',
      'Memberikan lembar catatan penolakan tertulis agar warga membacanya sendiri',
      'Menolak secara singkat tanpa menjelaskan opsi perbaikan yang mungkin dilakukan',
      'Mengatakan permohonan ditolak karena memang dari pusat sudah begitu aturannya'
    ],
    explanation: 'Penolakan yang jelas, berempati, dan solutif menjaga transparansi sekaligus mengurangi potensi kekecewaan maupun konflik.',
    reference_source: 'Standar Pelayanan Publik.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'hard',
    question_text: 'Sebuah daerah memiliki banyak warga pekerja shift malam yang kesulitan mengakses layanan administrasi pada jam kantor. Usulan inovasi yang paling sesuai prinsip pelayanan publik adalah …',
    choices: [
      'Mengusulkan skema layanan fleksibel seperti kanal pengajuan daring 24 jam, loket sore terjadwal, atau layanan akhir pekan bergilir sesuai kebutuhan dan kapasitas anggaran',
      'Mengusulkan pembuatan kotak titip berkas di luar loket untuk diproses keesokan hari',
      'Mengusulkan agar pekerja tersebut dapat diwakilkan oleh keluarga dengan surat kuasa sederhana',
      'Mengimbau perusahaan memberikan izin setengah hari bagi pekerja yang perlu mengurus dokumen',
      'Menilai tidak perlu ada perubahan karena jam kantor sudah baku secara nasional'
    ],
    explanation: 'Inovasi layanan berbasis kebutuhan nyata masyarakat (citizen-centric) adalah indikator tertinggi TKP Pelayanan Publik.',
    reference_source: 'Reformasi Birokrasi & Inovasi Pelayanan Publik.'
  },
  {
    subcategory: 'Pelayanan Publik',
    difficulty: 'easy',
    question_text: 'Anda menerima pesan singkat dari atasan yang meminta data darurat saat Anda sedang melayani warga di loket. Apa prioritas Anda?',
    choices: [
      'Menyelesaikan transaksi warga di depan Anda dengan tuntas dan ramah, lalu meminta izin singkat beberapa menit atau meminta rekan membantu antrean berikutnya sembari mengirim data penting ke atasan',
      'Menyelesaikan warga yang sedang dilayani lalu segera membalas pesan atasan sebelum memanggil nomor berikutnya',
      'Mengirim pesan balasan singkat bahwa Anda sedang melayani warga dan akan mengirim data 5 menit lagi',
      'Meminta warga menunggu di depan loket cukup lama sementara Anda mencari data untuk atasan',
      'Menghentikan pelayanan loket secara sepihak dan meninggalkan warga begitu saja'
    ],
    explanation: 'Menjaga keseimbangan antara tanggung jawab terhadap pimpinan dan komitmen tidak menelantarkan warga yang sedang dilayani.',
    reference_source: 'Pelayanan Publik & Manajemen Prioritas.'
  },

  // =========================================================================
  // 2. JEJARING KERJA (20 soal)
  // =========================================================================
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'easy',
    question_text: 'Anda dipindahkan ke divisi baru dan belum mengenal mayoritas rekan kerja di sana. Langkah pertama Anda untuk membangun jejaring kerja adalah …',
    choices: [
      'Memperkenalkan diri secara proaktif, menyapa ramah, mendengarkan alur kerja tiap rekan, serta menawarkan bantuan dalam tugas tim sejak hari pertama',
      'Mengikuti rapat perkenalan tim lalu mulai mengajak diskusi rekan satu meja',
      'Menunggu diperkenalkan oleh atasan agar terkesan sopan dan tidak terlalu menonjol',
      'Berinteraksi hanya dengan rekan yang satu latar belakang pendidikan dengan Anda',
      'Bekerja fokus sendiri tanpa perlu menjalin komunikasi akrab dengan tim baru'
    ],
    explanation: 'Inisiatif membuka komunikasi, sikap rendah hati belajar alur tim, dan kesediaan berkolaborasi mempercepat terciptanya jejaring kerja produktif.',
    reference_source: 'Core Values ASN BerAKHLAK (Kolaboratif).'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'medium',
    question_text: 'Dua divisi dalam proyek yang sama saling menyalahkan atas keterlambatan pengiriman data laporan. Sebagai koordinator lapangan, tindakan Anda adalah …',
    choices: [
      'Memfasilitasi pertemuan bersama berbasis fakta dan alur data, menyepakati ulang pembagian tanggung jawab serta tenggat waktu yang jelas, dan membangun kanal pembaruan rutin bersama',
      'Mendengarkan penjelasan masing-masing kepala divisi secara terpisah lalu menyampaikan ringkasannya',
      'Melaporkan kebuntuan koordinasi tersebut kepada pimpinan agar pimpinan yang memutus',
      'Mengambil alih sebagian pekerjaan yang terlambat sendirian tanpa melibatkan kedua divisi',
      'Memihak salah satu divisi yang lebih akrab dengan Anda'
    ],
    explanation: 'Jejaring kerja efektif mengutamakan penyelesaian kolaboratif, menghilangkan ego sektoral, dan membangun komunikasi terbuka lintas unit.',
    reference_source: 'Core Values ASN BerAKHLAK (Kolaboratif & Harmonis).'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'medium',
    question_text: 'Rekan dari instansi mitra meminta data pendukung yang memang boleh dibagikan untuk menyusun kajian bersama. Sikap Anda adalah …',
    choices: [
      'Memverifikasi izin dan kesesuaian aturan berbagi data, menyiapkan data akurat tepat waktu, serta membuka ruang diskusi jika diperlukan penjelasan tambahan',
      'Mengirimkan data yang diminta setelah mendapat persetujuan lisan dari atasan',
      'Mengarahkannya mengajukan surat permohonan resmi sesuai jalur administrasi umum',
      'Menunda pengiriman data cukup lama karena merasa itu bukan tugas prioritas unit Anda',
      'Menolak berbagi data karena khawatir instansi mitra terlihat lebih unggul dari instansi Anda'
    ],
    explanation: 'Berbagi informasi secara akuntabel dan saling mendukung lintas instansi merupakan inti jejaring kerja profesional.',
    reference_source: 'Whole of Government (WoG) & Kolaboratif.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'hard',
    question_text: 'Saat mengikuti seminar nasional lintas daerah, Anda memiliki waktu jeda makan siang bersama peserta dari kementerian lain. Cara memanfaatkan momen tersebut untuk jejaring kerja adalah …',
    choices: [
      'Berkenalan dengan hangat, bertukar pengalaman praktik baik yang relevan dengan pekerjaan, serta bertukar kontak profesional untuk potensi kolaborasi masa depan',
      'Berdiskusi ringan mengenai materi seminar dengan peserta yang duduk satu meja',
      'Menerima kartu nama dari peserta yang lebih dulu menyapa Anda',
      'Duduk menyendiri sambil memeriksa media sosial agar bisa istirahat penuh',
      'Hanya mengobrol dengan rombongan dari kantor sendiri selama seluruh acara'
    ],
    explanation: 'Jejaring kerja profesional dibangun secara proaktif melalui pertukaran gagasan yang bernilai dan pemeliharaan relasi jangka panjang.',
    reference_source: 'Materi TKP Jejaring Kerja.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'medium',
    question_text: 'Salah satu anggota tim Anda kesulitan menyelesaikan bagian tugasnya karena belum terbiasa dengan format laporan baru sehingga berpotensi menghambat jadwal kelompok. Tindakan Anda adalah …',
    choices: [
      'Menawarkan waktu untuk mendampingi dan menunjukkan cara pengerjaannya secara ringkas tanpa merendahkan, agar ia bisa mandiri dan target tim tetap tercapai tepat waktu',
      'Mengirimkan contoh laporan lama yang sudah benar agar ia dapat mempelajari polanya sendiri',
      'Meminta anggota tim lain yang sedang luang untuk membantunya menyelesaikan bagian tersebut',
      'Mengambil alih seluruh tugasnya tanpa memberi tahu cara mengerjakannya',
      'Membiarkannya kesulitan dan melaporkan keterlambatannya langsung ke pimpinan'
    ],
    explanation: 'Kolaborasi sejati mencakup saling memberdayakan sesama anggota tim demi kesuksesan bersama.',
    reference_source: 'Core Values ASN BerAKHLAK (Kolaboratif & Kompeten).'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'easy',
    question_text: 'Anda memperoleh informasi bermanfaat dari pelatihan mengenai metode kerja yang lebih efisien. Apa yang sebaiknya Anda lakukan?',
    choices: [
      'Merangkum materi tersebut dan membagikannya secara terstruktur dalam forum berbagi tim agar dapat diterapkan bersama untuk meningkatkan kinerja unit',
      'Menceritakan poin-poin menarik dari pelatihan kepada beberapa rekan dekat saat istirahat',
      'Menyimpan file materi di folder bersama tim apabila sewaktu-waktu ada yang meminta',
      'Menerapkan metode tersebut hanya untuk tugas pribadi Anda sendiri',
      'Menyembunyikan ilmu tersebut agar hanya Anda yang dipuji atasan'
    ],
    explanation: 'Budaya berbagi pengetahuan (knowledge sharing) memperkuat kapabilitas kolektif dan kepercayaan di dalam jaringan kerja.',
    reference_source: 'Materi TKP Jejaring Kerja.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'medium',
    question_text: 'Sebuah kelompok diskusi kerja di instansi Anda didominasi dua orang yang sangat vokal, sementara anggota lain jarang berbicara padahal punya ide bagus. Sebagai fasilitator, sikap Anda adalah …',
    choices: [
      'Mengapresiasi masukan anggota vokal lalu secara inklusif mengundang pendapat anggota lainnya satu per satu agar seluruh perspektif terakomodasi dalam keputusan tim',
      'Meminta peserta menulis gagasan secara tertulis terlebih dahulu sebelum dibahas bersama',
      'Mengingatkan kelompok agar berbicara secara bergantian sesuai durasi waktu',
      'Membiarkan diskusi berjalan apa adanya agar rapat cepat selesai',
      'Langsung mengikuti seluruh ide anggota yang paling vokal saja'
    ],
    explanation: 'Pemimpin jejaring yang baik menciptakan ruang aman secara psikologis agar setiap anggota berani berkontribusi.',
    reference_source: 'Keterampilan Kolaborasi & Komunikasi Tim.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'hard',
    question_text: 'Rekan dari unit kerja lain pernah menolak membantu Anda bulan lalu. Kini rekan tersebut membutuhkan dukungan mendesak dari unit Anda untuk menyelesaikan laporan penting instansi. Sikap Anda adalah …',
    choices: [
      'Membantunya secara profesional dan sepenuh hati demi keberhasilan tujuan bersama instansi, lalu di waktu yang tenang membahas pola koordinasi yang lebih baik ke depannya',
      'Tetap membantu sesuai tugas pokok tanpa menyinggung kejadian sebelumnya',
      'Memintanya menyampaikan kebutuhan melalui surat resmi ke pimpinan unit Anda',
      'Menunda membantu beberapa hari agar ia merasakan kesulitan yang sama',
      'Menolak membantunya sebagai balasan atas sikapnya bulan lalu'
    ],
    explanation: 'Profesionalisme jejaring kerja melampaui sentimen pribadi dan berorientasi pada keberhasilan institusi.',
    reference_source: 'Core Values ASN BerAKHLAK (Harmonis & Kolaboratif).'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'medium',
    question_text: 'Dalam penyusunan program pemberdayaan UMKM, instansi Anda perlu bekerja sama dengan komunitas lokal, akademisi, dan pelaku usaha. Pendekatan terbaik adalah …',
    choices: [
      'Merancang forum kolaborasi multipihak sejak tahap perencanaan agar program benar-benar menjawab kebutuhan lapangan dan tiap mitra memiliki peran jelas',
      'Mengundang perwakilan mitra setelah draf program selesai untuk memberi masukan akhir',
      'Mengirimkan kuesioner kebutuhan kepada komunitas sebelum menyusun jadwal program',
      'Menjalankan program sendiri dulu baru mengajak mitra jika ada kendala',
      'Menolak keterlibatan pihak luar agar kendali anggaran sepenuhnya di tangan instansi'
    ],
    explanation: 'Keterlibatan aktif pemangku kepentingan sejak awal (co-creation) memperkuat kepemilikan bersama dan dampak program.',
    reference_source: 'Konsep Kolaborasi Pentahelix & WoG.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'easy',
    question_text: 'Seorang rekan kerja memberikan kritik membangun terhadap draf presentasi Anda. Respons terbaik adalah …',
    choices: [
      'Berterima kasih dengan terbuka, mengkaji setiap poin masukannya secara objektif, dan memperbaiki bagian yang memang memperkuat kualitas presentasi bersama',
      'Mendengarkan masukannya dengan baik dan menyimpan catatan untuk bahan pertimbangan',
      'Meminta penjelasan lebih detail mengenai bagian mana yang menurutnya kurang sesuai',
      'Merasa tersinggung ringan tetapi tetap mengangguk tanpa mengubah isi presentasi',
      'Membela diri secara emosional dan mengkritik balik hasil kerja rekan tersebut'
    ],
    explanation: 'Keterbukaan menerima umpan balik menjaga hubungan kerja sehat dan mempercepat peningkatan mutu bersama.',
    reference_source: 'Materi TKP Jejaring Kerja.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'medium',
    question_text: 'Terdapat salah paham komunikasi antara Anda dan seorang mitra eksternal melalui pesan teks yang membuat nada pesan terasa kaku. Langkah terbaik untuk memperbaiki hubungan adalah …',
    choices: [
      'Segera menghubungi langsung lewat telepon atau pertemuan singkat untuk mengklarifikasi maksud dengan ramah, meminta maaf jika ada salah tafsir, dan menyepakati solusi bersama',
      'Membalas pesan teks dengan penjelasan panjang dan sopan untuk meluruskan maksud Anda',
      'Meminta bantuan rekan penghubung untuk menjelaskan situasi kepada mitra tersebut',
      'Menunggu sampai mitra tersebut menghubungi kembali terlebih dahulu',
      'Memutus kerja sama karena merasa komunikasi tidak nyaman'
    ],
    explanation: 'Komunikasi langsung (telepon/tatap muka) jauh lebih efektif meredam kesalahpahaman nada teks dan menjaga keutuhan relasi kerja.',
    reference_source: 'Etika Komunikasi Profesional.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'medium',
    question_text: 'Atasan membentuk tim lintas generasi yang berisi pegawai senior sangat berpengalaman dan pegawai baru yang mahir alat digital. Bagaimana peran Anda sebagai anggota tim?',
    choices: [
      'Menjembatani kekuatan kedua kelompok dengan saling menghargai pengalaman senior sekaligus memanfaatkan keterampilan digital generasi baru demi efektivitas tim',
      'Bekerja sesuai pembagian tugas masing-masing dan saling melengkapi bila diminta',
      'Mengikuti arahan anggota paling senior dalam seluruh metode pelaksanaan tugas',
      'Lebih nyaman berkolaborasi hanya dengan rekan seusia agar komunikasi terasa santai',
      'Menganggap perbedaan generasi hanya memperlambat pengambilan keputusan tim'
    ],
    explanation: 'Sinergi antargenerasi menggabungkan kebijaksanaan pengalaman dengan kelincahan inovasi untuk hasil tim yang lebih unggul.',
    reference_source: 'Materi TKP Jejaring Kerja & Harmonis.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'hard',
    question_text: 'Proyek kolaborasi dua instansi mencapai keberhasilan besar dan mendapat penghargaan. Dalam paparan laporan, sikap paling tepat terkait kontribusi tim adalah …',
    choices: [
      'Menyebut dan mengapresiasi secara adil peran serta kontribusi seluruh instansi dan anggota tim yang terlibat agar kemitraan jangka panjang semakin solid',
      'Menyebutkan peran utama instansi Anda sambil menambahkan ucapan terima kasih umum bagi mitra',
      'Menyerahkan penyusunan atribusi kontribusi sepenuhnya kepada panitia acara',
      'Menonjolkan kerja keras pribadi agar mendapat penilaian kinerja lebih tinggi',
      'Mengklaim seluruh keberhasilan semata-mata milik unit kerja Anda'
    ],
    explanation: 'Berbagi pengakuan keberhasilan membangun kepercayaan dan loyalitas tinggi di antara seluruh mitra jejaring kerja.',
    reference_source: 'Core Values ASN BerAKHLAK (Kolaboratif).'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'easy',
    question_text: 'Dalam grup koordinasi kerja daring, seseorang menanyakan tautan dokumen yang sebenarnya Anda simpan. Tindakan Anda adalah …',
    choices: [
      'Segera membagikan tautan dokumen yang benar beserta keterangan singkat versi terbaru agar seluruh tim memakai acuan seragam',
      'Membagikan tautan dokumen tersebut saat Anda sempat memeriksa grup di jeda kerja',
      'Menyarankan ia memeriksa kembali riwayat pesan sebelumnya di grup',
      'Menunggu rekan lain yang menjawab terlebih dahulu',
      'Membaca pesan tersebut tetapi mengabaikannya karena merasa bukan penanggung jawab grup'
    ],
    explanation: 'Responsif dan suportif dalam berbagi informasi kecil mempercepat koordinasi seluruh anggota tim.',
    reference_source: 'Materi TKP Jejaring Kerja.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'medium',
    question_text: 'Anda melihat dua rekan kerja berdebat cukup tajam mengenai metode teknis terbaik dan mulai mengarah ke nada personal. Tindakan terbaik Anda adalah …',
    choices: [
      'Menengahi dengan tenang, mengajak keduanya kembali fokus pada tujuan bersama dan kriteria objektif, serta mendorong pencarian alternatif terbaik yang bisa disepakati',
      'Mengusulkan jeda istirahat sejenak agar suasana hati keduanya kembali tenang',
      'Melaporkan perdebatan tersebut kepada ketua tim untuk mengambil keputusan akhir',
      'Menjadi pendengar pasif agar tidak ikut terseret perdebatan',
      'Merekam atau menceritakan perdebatan tersebut ke grup kantor lain'
    ],
    explanation: 'Kemampuan mengelola konflik secara konstruktif menjaga kohesi tim tetap kuat dan produktif.',
    reference_source: 'Manajemen Konflik & Jejaring Kerja.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'medium',
    question_text: 'Bagaimana cara menjaga jejaring kerja dengan mantan mitra proyek meskipun masa kegiatan bersama telah berakhir?',
    choices: [
      'Tetap menjalin komunikasi wajar secara berkala, seperti berbagi informasi relevan, ucapan pencapaian profesional, dan kesiapan berdiskusi bila ada peluang kerja sama baru',
      'Sesekali mengirim pesan sapaan di momen hari besar atau awal tahun',
      'Menyimpan kontak mereka dengan rapi untuk dihubungi saat ada proyek mendesak saja',
      'Menghapus kontak mereka karena proyek dianggap sudah selesai',
      'Hanya menghubungi mereka ketika membutuhkan bantuan pribadi'
    ],
    explanation: 'Jejaring kerja bersifat jangka panjang dan dirawat lewat ketulusan menjaga komunikasi profesional yang saling bermanfaat.',
    reference_source: 'Materi TKP Jejaring Kerja.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'hard',
    question_text: 'Rekan dari unit lain memberikan masukan bahwa jadwal kegiatan unit Anda bertabrakan dengan acara besar mereka sehingga berisiko menurunkan partisipasi. Tindakan Anda adalah …',
    choices: [
      'Mengucapkan terima kasih atas peringatan dini tersebut, segera berkoordinasi mengecek opsi penyesuaian jadwal atau penggabungan kegiatan yang saling menguntungkan kedua unit',
      'Memeriksa ulang kalender instansi dan mendiskusikan kemungkinan perubahan dengan atasan Anda',
      'Mengusulkan promosi bersama agar peserta tetap dapat menghadiri salah satu sesi',
      'Tetap menjalankan jadwal semula tanpa koordinasi lebih lanjut',
      'Menyalahkan unit lain karena tidak memberi tahu jadwalnya sejak tahun lalu'
    ],
    explanation: 'Koordinasi lintas unit untuk menyelaraskan agenda mencegah duplikasi kerja dan memaksimalkan dampak institusi.',
    reference_source: 'Whole of Government (WoG) & Kolaboratif.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'easy',
    question_text: 'Ketika diminta menjadi anggota panitia lintas bidang di luar tugas utama Anda, sikap terbaik adalah …',
    choices: [
      'Menerima dengan antusias, memperjelas peran dan target waktu agar tidak mengganggu tugas pokok, serta aktif berkontribusi membangun sinergi tim',
      'Menerima penugasan dan menjalankan tugas sesuai arahan ketua panitia',
      'Mengusulkan pembagian porsi tugas yang lebih ringan karena ada beban kerja utama',
      'Menerima dengan berat hati dan jarang menghadiri rapat koordinasi',
      'Menolak secara langsung karena merasa hanya wajib mengerjakan tugas dari unit sendiri'
    ],
    explanation: 'Partisipasi aktif dalam tim lintas bidang memperluas jejaring sekaligus menumbuhkan rasa kepemilikan terhadap tujuan organisasi.',
    reference_source: 'Materi TKP Jejaring Kerja.'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'medium',
    question_text: 'Sebuah instansi mitra mengusulkan skema kerja sama baru yang sangat inovatif, namun belum ada contoh penerapannya di instansi Anda. Sikap Anda adalah …',
    choices: [
      'Mendengarkan konsep secara terbuka, mengkaji kesesuaian regulasi serta risiko secara bersama-sama, lalu mengusulkan uji coba terbatas (pilot project) bila memungkinkan',
      'Mempelajari proposal mitra dan meminta contoh hasil pelaksanaan dari daerah lain',
      'Meneruskan proposal tersebut kepada bagian hukum dan pimpinan untuk dikaji',
      'Menyarankan mitra menunggu beberapa tahun sampai instansi lain mencobanya dulu',
      'Menolak langsung karena dianggap merepotkan dan mengubah kebiasaan lama'
    ],
    explanation: 'Sikap terbuka terhadap kolaborasi inovatif yang tetap terukur secara regulasi mempercepat kemajuan bersama.',
    reference_source: 'Core Values ASN BerAKHLAK (Adaptif & Kolaboratif).'
  },
  {
    subcategory: 'Jejaring Kerja',
    difficulty: 'medium',
    question_text: 'Saat rapat koordinasi daring lintas wilayah, beberapa rekan dari daerah dengan sinyal lemah sering terputus. Langkah terbaik Anda sebagai pemimpin rapat adalah …',
    choices: [
      'Menyesuaikan format agar inklusif dengan mengirimkan ringkasan poin diskusi lewat chat secara berkala, membuka tanggapan tertulis, dan membagikan rekaman/notula rapat segera setelah selesai',
      'Mengulang poin penting setiap kali rekan tersebut berhasil masuk kembali ke ruang rapat',
      'Menyarankan rekan tersebut mematikan kamera agar koneksi menjadi lebih stabil',
      'Melanjutkan rapat seperti biasa tanpa memperhatikan anggota yang terputus',
      'Menganggap ketidakstabilan koneksi daerah lain sebagai tanggung jawab pribadi mereka'
    ],
    explanation: 'Menjaga keterlibatan seluruh anggota tanpa membeda-bedakan kendala teknis adalah bentuk kolaborasi inklusif.',
    reference_source: 'Materi TKP Jejaring Kerja.'
  },

  // =========================================================================
  // 3. SOSIAL BUDAYA (20 soal)
  // =========================================================================
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'easy',
    question_text: 'Anda ditempatkan di daerah baru yang bahasa dan adat istiadatnya sangat berbeda dari daerah asal Anda. Sikap adaptasi terbaik adalah …',
    choices: [
      'Menghormati adat lokal, berusaha mempelajari sapaan dan norma sopan santun setempat, serta membangun hubungan hangat dengan warga tanpa kehilangan jati diri',
      'Mengikuti kegiatan sosial di lingkungan sekitar agar lebih cepat dikenal warga',
      'Berinteraksi sewajarnya secara profesional sambil tetap nyaman dengan budaya asal',
      'Membatasi pergaulan hanya dengan sesama perantau dari daerah asal Anda',
      'Mengkritik adat setempat karena dianggap kuno dibandingkan daerah asal Anda'
    ],
    explanation: 'Kemampuan adaptasi sosial budaya dalam masyarakat majemuk merupakan kunci keberhasilan ASN sebagai perekat dan pemersatu bangsa.',
    reference_source: 'UU No. 20 Tahun 2023 tentang ASN; Core Values Harmonis.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'medium',
    question_text: 'Di kantor Anda ada perayaan tradisi daerah tertentu yang tidak sesuai dengan budaya asal Anda. Reaksi paling tepat adalah …',
    choices: [
      'Menghargai perayaan tersebut dengan tulus, hadir bila sesuai dan diundang tanpa melanggar keyakinan pribadi, serta ikut menjaga suasana kebersamaan dan saling menghormati',
      'Menyampaikan ucapan selamat kepada rekan yang merayakan dengan ramah',
      'Menghormati kegiatan tersebut dari ruang kerja sendiri tanpa ikut berkomentar',
      'Menyarankan agar tradisi daerah tidak perlu dirayakan di lingkungan kantor',
      'Mengejek atau menganggap aneh tradisi rekan kerja tersebut'
    ],
    explanation: 'Toleransi aktif dan penghargaan terhadap ekspresi budaya lain mempererat persatuan dalam kebinekaan.',
    reference_source: 'Empat Konsensus Kebangsaan – Bhinneka Tunggal Ika.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'medium',
    question_text: 'Seorang rekan kerja membuat lelucon bernada stereotip terhadap suku tertentu di ruang istirahat. Beberapa rekan lain tampak tidak nyaman. Sikap Anda adalah …',
    choices: [
      'Mengingatkan dengan tenang dan sopan tanpa mempermalukan bahwa candaan stereotip dapat menyinggung keberagaman, lalu mengarahkan obrolan ke topik yang saling menghormati',
      'Mengajak rekan tersebut bicara empat mata setelah istirahat agar lebih peka',
      'Mengalihkan topik pembicaraan agar suasana kembali cair dan nyaman',
      'Ikut tersenyum canggung dan diam saja agar tidak memicu perselisihan',
      'Ikut menertawakan dan menambahkan candaan serupa terhadap suku lain'
    ],
    explanation: 'ASN harus berani menjaga lingkungan kerja yang inklusif dan bebas diskriminasi dengan cara yang santun dan konstruktif.',
    reference_source: 'Core Values ASN BerAKHLAK (Harmonis).'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'medium',
    question_text: 'Saat Anda mengatur jadwal rapat penting tim, ternyata jadwal tersebut bertepatan dengan waktu ibadah wajib salah satu anggota tim yang berbeda agama. Tindakan Anda adalah …',
    choices: [
      'Menyesuaikan jadwal rapat atau memberikan jeda istirahat yang memadai agar seluruh anggota dapat menjalankan ibadah dengan tenang tanpa tertinggal diskusi penting',
      'Menawarkan ia bergabung menyusul setelah selesai beribadah dan mencatat notula khusus untuknya',
      'Meminta pendapatnya apakah bersedia menyesuaikan jadwal hanya untuk kali ini',
      'Tetap menjalankan rapat tanpa perubahan dan menganggapnya bisa membaca rangkuman sendiri',
      'Menegurnya jika ia izin keluar ruangan untuk beribadah saat rapat berlangsung'
    ],
    explanation: 'Menghormati hak beribadah setiap pemeluk agama merupakan wujud nyata toleransi beragama di tempat kerja.',
    reference_source: 'UUD NRI 1945 Pasal 29 ayat (2); Core Values Harmonis.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'hard',
    question_text: 'Masyarakat di desa lokasi tugas Anda menolak program sanitasi baru karena khawatir bertentangan dengan kepercayaan adat turun-temurun. Pendekatan sosial budaya paling tepat adalah …',
    choices: [
      'Berdialog secara rendah hati dengan tokoh adat dan warga untuk memahami kekhawatiran mereka, lalu merumuskan penjelasan serta penyesuaian teknis yang menghormati kearifan lokal tanpa mengorbankan manfaat kesehatan',
      'Mengadakan sosialisasi bersama puskesmas dan menjelaskan manfaat kesehatan program secara sabar',
      'Meminta dukungan kepala desa untuk meyakinkan warga agar mau menerima program',
      'Tetap membangun fasilitas sanitasi sesuai rencana awal karena anggaran sudah turun',
      'Membatalkan seluruh program dan menganggap masyarakat desa sulit diajak maju'
    ],
    explanation: 'Pendekatan partisipatif yang menghormati tokoh adat dan kearifan lokal jauh lebih efektif dan berkelanjutan daripada pemaksaan sepihak.',
    reference_source: 'Materi TKP Sosial Budaya – Adaptasi & Kearifan Lokal.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'easy',
    question_text: 'Dalam bekerja bersama rekan yang memiliki latar belakang bahasa daerah berbeda, penggunaan bahasa yang paling tepat saat berdiskusi resmi adalah …',
    choices: [
      'Menggunakan Bahasa Indonesia yang baik, santun, dan mudah dipahami agar seluruh peserta rapat merasa setara dan tidak ada yang terpinggirkan',
      'Menggunakan Bahasa Indonesia sambil sesekali menyelipkan istilah lokal yang langsung dijelaskan artinya',
      'Mengikuti bahasa daerah mayoritas jika sebagian besar peserta memahaminya',
      'Berbicara menggunakan bahasa daerah sendiri tanpa peduli rekan lain mengerti atau tidak',
      'Menghindari diskusi bersama rekan yang berbeda bahasa ibu'
    ],
    explanation: 'Bahasa Indonesia berfungsi sebagai pemersatu dan menjamin kesetaraan akses informasi di lingkungan kerja yang majemuk.',
    reference_source: 'UU No. 24 Tahun 2009; Sumpah Pemuda 1928.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'medium',
    question_text: 'Di lingkungan tempat tinggal baru Anda diadakan kerja bakti membersihkan saluran air pada hari Minggu pagi. Padahal Anda biasanya ingin bersantai di rumah. Sikap Anda adalah …',
    choices: [
      'Hadir dan ikut bergotong royong dengan penuh semangat karena kegiatan tersebut mempererat kebersamaan warga sekaligus menjaga kesehatan lingkungan bersama',
      'Hadir sebentar untuk membantu lalu izin pulang jika sudah memiliki agenda lain',
      'Mengirimkan konsumsi minuman sebagai bentuk dukungan meskipun tidak ikut bekerja',
      'Tetap di rumah tanpa memberi kabar kepada pengurus lingkungan',
      'Mengeluhkan jadwal kerja bakti karena mengganggu waktu istirahat pribadi'
    ],
    explanation: 'Semangat gotong royong dan kepekaan sosial membangun harmoni dan kepercayaan di tengah masyarakat.',
    reference_source: 'Materi TKP Sosial Budaya.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'medium',
    question_text: 'Anda menerima keluhan masyarakat bahwa salah satu poster kampanye instansi menggunakan simbol adat tertentu dengan makna yang kurang tepat. Langkah Anda adalah …',
    choices: [
      'Berterima kasih atas koreksi tersebut, segera menarik atau merevisi materi setelah berkonsultasi dengan budayawan/tokoh adat setempat, dan menyampaikan klarifikasi dengan santun',
      'Melaporkan masukan tersebut ke tim desain untuk segera menyiapkan revisi poster',
      'Mengonfirmasi kebenaran makna simbol tersebut melalui sumber referensi budaya tepercaya',
      'Membiarkan poster tetap terpajang karena sudah terlanjur dicetak banyak',
      'Menghapus komentar warga yang mengkritik desain tersebut'
    ],
    explanation: 'Sensitivitas budaya berarti sigap mengakui kekeliruan dan berkonsultasi dengan pemilik budaya untuk menjaga penghormatan publik.',
    reference_source: 'Materi TKP Sosial Budaya.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'hard',
    question_text: 'Sebuah tim terdiri dari anggota dengan latar belakang agama, gender, dan daerah yang beragam. Saat menentukan konsumsi rapat makan siang bersama, sikap paling inklusif adalah …',
    choices: [
      'Menanyakan preferensi atau pantangan makan seluruh peserta terlebih dahulu dan memilih menu yang aman, halal, serta dapat dinikmati bersama secara nyaman',
      'Memilih menu netral yang umum disukai masyarakat luas di daerah tersebut',
      'Memesan beberapa jenis lauk berbeda sebagai opsi bagi peserta yang punya pantangan',
      'Memilih makanan kesukaan mayoritas tanpa menanyakan kebutuhan peserta lain',
      'Tidak memikirkan pantangan makan karena dianggap urusan pribadi masing-masing'
    ],
    explanation: 'Perhatian pada detail inklusivitas kecil menunjukkan empati dan penghormatan nyata terhadap keberagaman.',
    reference_source: 'Core Values ASN BerAKHLAK (Harmonis).'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'easy',
    question_text: 'Rekan kerja perempuan di tim Anda mendapatkan kesempatan memimpin proyek besar, namun ada komentar meragukan dari rekan lain karena faktor gender. Sikap Anda adalah …',
    choices: [
      'Mendukung penuh berdasarkan kompetensi dan kinerjanya, serta mengingatkan secara sopan bahwa kepemimpinan ditentukan oleh kapasitas profesional, bukan gender',
      'Memberikan semangat kepada rekan tersebut agar fokus membuktikan kualitas kinerjanya',
      'Menilai seluruh anggota tim secara objektif berdasarkan hasil kerja masing-masing',
      'Memilih netral dan tidak ikut menanggapi komentar bias gender tersebut',
      'Ikut meragukan kemampuannya memimpin proyek teknis yang menantang'
    ],
    explanation: 'Kesetaraan gender dan meritokrasi adalah pilar lingkungan kerja modern yang adil dan harmonis.',
    reference_source: 'Prinsip Nondiskriminasi & UU No. 20 Tahun 2023.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'medium',
    question_text: 'Ketika Anda ditugaskan melakukan sosialisasi di wilayah dengan tingkat literasi formal rendah, cara menyampaikan informasi terbaik adalah …',
    choices: [
      'Menggunakan bahasa sehari-hari yang sederhana, ilustrasi visual atau peragaan langsung, serta membuka sesi tanya jawab santai agar pesan benar-benar dipahami warga',
      'Menjelaskan materi secara perlahan dan menghindari singkatan atau istilah teknis asing',
      'Membagikan selebaran bergambar sambil menjelaskan poin utamanya secara singkat',
      'Tetap menggunakan slide presentasi penuh teks hukum resmi karena itulah standar kantor',
      'Mempercepat penjelasan agar acara selesai lebih awal'
    ],
    explanation: 'Komunikasi efektif menyesuaikan gaya bahasa dan media dengan kondisi sosial budaya audiens.',
    reference_source: 'Materi TKP Sosial Budaya.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'medium',
    question_text: 'Warga di lingkungan kerja Anda tampak memiliki kebiasaan berbicara dengan intonasi suara yang keras menurut budaya setempat, namun isinya sebenarnya ramah. Bagaimana sikap Anda?',
    choices: [
      'Memahami gaya komunikasi itu sebagai ciri budaya setempat, tidak mudah tersinggung, dan tetap menanggapi dengan tenang serta penuh penghargaan',
      'Berusaha tetap sabar dan fokus menangkap inti informasi yang disampaikan',
      'Menyesuaikan nada bicara Anda agar tetap sopan tanpa membalas dengan suara keras',
      'Merasa kurang nyaman dan menjaga jarak interaksi dengan warga tersebut',
      'Menegur warga agar segera mengubah kebiasaan bicaranya sesuai budaya daerah Anda'
    ],
    explanation: 'Kecerdasan budaya (cultural intelligence) membantu ASN tidak salah menafsirkan ekspresi komunikasi lintas suku.',
    reference_source: 'Materi TKP Sosial Budaya.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'hard',
    question_text: 'Muncul ketegangan antardua kelompok warga berbeda latar belakang akibat kesalahpahaman di media sosial. Sebagai tokoh ASN yang berada di wilayah tersebut, sikap Anda adalah …',
    choices: [
      'Bersikap netral dan menenangkan kedua pihak, mengklarifikasi fakta sebenarnya, serta membantu memfasilitasi dialog damai bersama tokoh masyarakat dan aparat berwenang',
      'Membagikan pesan imbauan menjaga persatuan dan tidak mudah terprovokasi di grup resmi',
      'Melaporkan informasi pemicu konflik kepada pihak berwenang untuk segera ditangani',
      'Memilih diam karena khawatir jika ikut berbicara akan menuai komentar negatif',
      'Ikut membela salah satu kelompok yang satu latar belakang dengan Anda'
    ],
    explanation: 'Peran ASN sebagai perekat bangsa tampak jelas saat mampu meredam polarisasi sosial dengan sikap objektif dan damai.',
    reference_source: 'UU No. 20 Tahun 2023 tentang ASN – Fungsi Perekat & Pemersatu Bangsa.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'easy',
    question_text: 'Seorang warga baru pindah dari pulau lain dan masih bingung mengurus administrasi kependudukan di kelurahan Anda. Sikap Anda sebagai tetangga adalah …',
    choices: [
      'Menyambut dengan ramah, membantu menjelaskan alur dan lokasi kantor terkait, serta memperkenalkannya kepada pengurus RT agar ia merasa diterima di lingkungan baru',
      'Menjelaskan secara singkat syarat dan jam buka kantor kelurahan setempat',
      'Menyarankannya bertanya kepada ketua RT untuk informasi lebih lengkap',
      'Menjawab singkat bahwa semua warga baru wajib melapor sendiri',
      'Tidak mempedulikannya karena bukan urusan pribadi Anda'
    ],
    explanation: 'Keramahan dan empati terhadap pendatang memperkuat kohesi sosial dalam masyarakat majemuk.',
    reference_source: 'Materi TKP Sosial Budaya.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'medium',
    question_text: 'Dalam rapat perencanaan kegiatan hari besar nasional di kantor, terjadi perbedaan usulan konsep acara antara kelompok yang ingin bernuansa tradisional dan kelompok yang ingin bernuansa modern. Solusi terbaik adalah …',
    choices: [
      'Mengusulkan perpaduan kreatif unsur tradisional dan modern sehingga kekayaan budaya tetap terjaga sekaligus menarik minat generasi muda',
      'Mengambil suara terbanyak secara demokratis setelah seluruh peserta menyampaikan ide',
      'Mengadakan acara dengan tema tradisional tahun ini dan tema modern tahun berikutnya',
      'Memilih konsep modern saja karena dianggap lebih kekinian dan praktis',
      'Membatalkan rapat karena tidak segera mencapai kata sepakat'
    ],
    explanation: 'Integrasi nilai tradisi dan inovasi mencerminkan sikap inklusif dan penghargaan terhadap keberagaman perspektif.',
    reference_source: 'Materi TKP Sosial Budaya.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'medium',
    question_text: 'Saat Anda mengikuti acara makan bersama dengan rekan dari budaya lain, Anda disuguhkan makanan khas setempat yang belum pernah Anda coba dan agak asing di lidah. Sikap Anda adalah …',
    choices: [
      'Menghargai jamuan tersebut dengan mencicipi secukupnya bila sesuai dengan keyakinan/alergi pribadi serta memuji niat baik tuan rumah dengan tulus',
      'Menjelaskan dengan sopan jika memang ada alergi atau pantangan, sambil tetap mengapresiasi hidangan lain',
      'Mengambil hidangan lain yang lebih familiar tanpa mengomentari makanan khas tersebut',
      'Mengerutkan dahi dan mengeluhkan rasa makanan di depan rekan yang menyuguhkan',
      'Menolak keras dan menyuruh tuan rumah segera mengganti seluruh menu'
    ],
    explanation: 'Menghormati jamuan dan kuliner budaya lain dengan sopan menjaga hubungan baik lintas budaya.',
    reference_source: 'Materi TKP Sosial Budaya.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'hard',
    question_text: 'Instansi Anda merekrut beberapa pegawai baru penyandang disabilitas fisik. Upaya adaptasi sosial budaya terbaik yang dapat dilakukan tim adalah …',
    choices: [
      'Menciptakan lingkungan kerja yang ramah aksesibilitas, memperlakukan mereka setara sebagai profesional, serta menanyakan secara sopan bila ada penyesuaian fasilitas yang dibutuhkan untuk mendukung kinerja optimal',
      'Mengatur tata letak meja agar lebih mudah diakses dan menyambut mereka dengan hangat',
      'Memberikan waktu adaptasi yang wajar dan dukungan dari rekan kerja satu tim',
      'Memberikan pekerjaan yang sangat minim karena menganggap mereka tidak mampu bekerja penuh',
      'Mengucilkan atau membicarakan kondisi fisik mereka di belakang'
    ],
    explanation: 'Inklusi sosial menghormati martabat dan potensi penuh penyandang disabilitas tanpa sikap merendahkan maupun diskriminasi.',
    reference_source: 'UU No. 8 Tahun 2016; Core Values Harmonis.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'easy',
    question_text: 'Saat terjadi musibah duka cita pada keluarga rekan kerja yang berbeda agama, sikap empati yang paling tepat adalah …',
    choices: [
      'Menyampaikan belasungkawa dengan tulus, hadir melayat sesuai tata krama yang menghormati keyakinan keluarga, serta menawarkan bantuan praktis yang meringankan',
      'Mengirimkan ucapan duka cita dan doa sesuai keyakinan masing-masing dengan penuh empati',
      'Ikut berpartisipasi dalam pengumpulan dana duka bersama rekan satu divisi',
      'Menganggap tidak perlu ikut melayat karena berbeda agama',
      'Menjadikan musibah tersebut bahan candaan yang tidak sensitif'
    ],
    explanation: 'Empati kemanusiaan tidak dibatasi sekat agama atau suku dan memperkuat solidaritas sosial di lingkungan kerja.',
    reference_source: 'Pancasila Sila ke-2 & Core Values Harmonis.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'medium',
    question_text: 'Anda mendapati berita di grup warga yang menyudutkan kelompok pendatang tertentu akibat satu kasus kriminal individu. Sikap paling tepat adalah …',
    choices: [
      'Mengingatkan warga dengan bijak agar tidak menyamaratakan perilaku individu ke seluruh suku/kelompok serta mendorong proses hukum ditangani aparat berwenang secara adil',
      'Menyarankan warga menunggu informasi resmi dari kepolisian sebelum menyimpulkan',
      'Memilih tidak ikut menyebarkan berita tersebut ke grup lain',
      'Menyetujui bahwa semua pendatang memang perlu dicurigai',
      'Ikut menulis komentar provokatif yang mengusir warga pendatang'
    ],
    explanation: 'Menolak generalisasi dan stereotip negatif mencegah perpecahan sosial dan menjaga ketertiban masyarakat.',
    reference_source: 'Materi TKP Sosial Budaya.'
  },
  {
    subcategory: 'Sosial Budaya',
    difficulty: 'medium',
    question_text: 'Di kantor, sebagian rekan lebih suka gaya kerja santai dan akrab, sementara sebagian lain lebih formal dan terstruktur. Sebagai rekan kerja, sikap terbaik adalah …',
    choices: [
      'Fleksibel menyesuaikan gaya interaksi dengan tetap menjaga batas profesionalisme, rasa saling menghormati, dan standar hasil kerja yang jelas',
      'Tetap menggunakan komunikasi santun dan menghargai preferensi masing-masing rekan',
      'Bekerja secara profesional mengikuti aturan umum kantor tanpa mempermasalahkan gaya pribadi',
      'Hanya mau bekerja sama dengan rekan yang gaya komunikasinya persis sama dengan Anda',
      'Menuntut semua rekan berubah mengikuti gaya kerja pilihan Anda'
    ],
    explanation: 'Kecerdasan sosial membantu seseorang beradaptasi dengan keragaman karakter demi efektivitas kerja bersama.',
    reference_source: 'Materi TKP Sosial Budaya.'
  },

  // =========================================================================
  // 4. ADAPTASI TERHADAP PERKEMBANGAN TIK (20 soal)
  // =========================================================================
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'easy',
    question_text: 'Instansi Anda mulai menerapkan sistem persuratan elektronik (e-office) menggantikan surat kertas. Beberapa rekan senior merasa kesulitan beradaptasi. Sikap Anda adalah …',
    choices: [
      'Segera mempelajari fitur sistem baru secara tuntas, menggunakannya konsisten, serta dengan sabar membuat panduan ringkas atau mendampingi rekan senior yang membutuhkan bantuan',
      'Mempelajari dan memakai sistem baru dengan baik sambil membantu rekan jika diminta',
      'Mengikuti pelatihan wajib yang disediakan kantor dan mulai berpindah secara bertahap',
      'Tetap memakai surat kertas karena dianggap lebih aman dan terbiasa',
      'Mengeluhkan kebijakan digitalisasi karena merepotkan pekerjaan harian'
    ],
    explanation: 'Adaptasi TIK yang unggul memadukan penguasaan teknologi secara cepat dengan kepedulian membantu tim ikut bertransformasi.',
    reference_source: 'Core Values ASN BerAKHLAK (Adaptif); KepmenPANRB 674/2026.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'medium',
    question_text: 'Anda menerima email resmi palsu (phishing) yang tampak berasal dari bagian keuangan meminta Anda mengklik tautan dan memasukkan kata sandi akun dinas. Tindakan paling tepat adalah …',
    choices: [
      'Tidak mengklik tautan atau mengisi data apa pun, memeriksa alamat pengirim asli, segera melaporkan insiden tersebut kepada tim keamanan siber/TI instansi, dan memperingatkan rekan tim',
      'Menghapus email mencurigakan tersebut dan tetap menjaga kerahasiaan kata sandi Anda',
      'Menanyakan langsung kepada bagian keuangan melalui saluran resmi apakah email tersebut benar',
      'Mengklik tautan dulu untuk melihat isinya tanpa memasukkan kata sandi',
      'Langsung mengisi nama pengguna dan kata sandi karena terlihat mendesak'
    ],
    explanation: 'Kesadaran keamanan siber (cyber hygiene) wajib dimiliki ASN untuk melindungi data instansi dari pencurian kredensial.',
    reference_source: 'BSSN – Panduan Keamanan Siber ASN.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'medium',
    question_text: 'Untuk mempercepat penyusunan draf ringkasan laporan publik, Anda tertarik memanfaatkan alat kecerdasan buatan (AI) generatif. Prinsip penggunaan yang paling tepat dan aman adalah …',
    choices: [
      'Memanfaatkan AI hanya untuk data nonrahasia guna membantu struktur/draf awal, lalu selalu memverifikasi akurasi fakta dan menyuntingnya sendiri sesuai standar instansi',
      'Menggunakan AI untuk merangkum referensi umum yang tersedia secara terbuka bagi publik',
      'Menghindari memasukkan dokumen internal sampai ada panduan tertulis penggunaan AI dari pimpinan',
      'Mengunggah seluruh data pribadi warga dan dokumen rahasia negara ke layanan AI publik agar cepat selesai',
      'Langsung menyalin hasil AI tanpa membaca ulang atau memeriksa kebenaran faktanya'
    ],
    explanation: 'Adopsi AI yang bertanggung jawab menjaga kerahasiaan data strategis/pribadi serta mewajibkan verifikasi manusia (human-in-the-loop).',
    reference_source: 'Etika Pemanfaatan AI & UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'easy',
    question_text: 'Saat Anda harus menyimpan arsip kerja kolaboratif agar mudah diakses bersama tim lintas lokasi, pilihan terbaik adalah …',
    choices: [
      'Menggunakan platform penyimpanan awan (cloud) resmi instansi dengan pengaturan hak akses sesuai peran serta penamaan file yang rapi dan terstruktur',
      'Menyimpan file di server bersama kantor dan memberi tahu tim saat ada pembaruan',
      'Mengirimkan file terbaru lewat email ke seluruh anggota tim setiap selesai mengedit',
      'Menyimpan seluruh file hanya di flashdisk pribadi yang mudah hilang atau rusak',
      'Menyimpan dokumen rahasia di tautan publik tanpa kata sandi agar mudah dibuka siapa saja'
    ],
    explanation: 'Penggunaan alat kolaborasi awan resmi yang terkendali hak aksesnya meningkatkan efisiensi sekaligus menjaga keamanan informasi.',
    reference_source: 'Sistem Pemerintahan Berbasis Elektronik (SPBE).'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'medium',
    question_text: 'Anda diminta membuat rekap data dari ribuan baris tabel transaksi bulanan. Selama ini dikerjakan manual sehingga memakan waktu dua hari. Tindakan adaptif terbaik adalah …',
    choices: [
      'Mempelajari rumus lanjutan spreadsheet, pivot table, atau fitur otomasi aman agar proses rekap selesai jauh lebih cepat dan minim kesalahan hitung, lalu membagikan templatnya ke tim',
      'Menggunakan rumus dasar penjumlahan dan penyaringan agar pekerjaan lebih terbantu',
      'Meminta bantuan rekan yang lebih mahir spreadsheet untuk mengecek rumus Anda',
      'Tetap menghitung satu per satu dengan kalkulator karena belum yakin dengan rumus komputer',
      'Menunda penyelesaian laporan dengan alasan datanya terlalu banyak'
    ],
    explanation: 'Mengoptimalkan perangkat TIK yang tersedia untuk efisiensi kerja dan menekan human error adalah inti kompetensi TIK ASN.',
    reference_source: 'Adaptasi terhadap Perkembangan TIK.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'medium',
    question_text: 'Seorang rekan kerja mengunggah foto dokumen kerja ke status media sosial pribadi dan di latar belakangnya terlihat jelas data pribadi warga (NIK dan alamat). Tindakan Anda adalah …',
    choices: [
      'Segera menghubungi rekan tersebut secara pribadi dengan sopan untuk meminta unggahan segera dihapus, lalu menjelaskan risiko pelanggaran perlindungan data pribadi agar tidak terulang',
      'Memberi tahu rekan tersebut bahwa sebagian informasi sensitif terlihat pada fotonya',
      'Melaporkan kejadian tersebut kepada atasan jika rekan tidak segera merespons',
      'Membiarkannya saja karena ia tidak berniat jahat dan hanya ingin berbagi momen kerja',
      'Ikut membagikan unggahan tersebut untuk memuji kerajinan rekan kerja Anda'
    ],
    explanation: 'ASN wajib menjaga kerahasiaan data pribadi warga sesuai UU PDP dan mencegah kebocoran data akibat kelalaian digital.',
    reference_source: 'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'hard',
    question_text: 'Instansi Anda meluncurkan pembaruan besar pada aplikasi layanan publik dan mengundang staf memberi masukan uji coba (beta test). Sikap terbaik Anda adalah …',
    choices: [
      'Mencoba seluruh alur fitur secara kritis dari sudut pandang petugas maupun warga, mendokumentasikan bug beserta langkah reproduksi, dan mengusulkan perbaikan tampilan agar makin ramah pengguna',
      'Mencoba fitur utama aplikasi dan melaporkan apabila menemukan pesan galat',
      'Menunggu aplikasi selesai diuji tim TI baru mulai mempelajarinya',
      'Mengisi formulir uji coba dengan asal saja agar cepat selesai',
      'Menolak berpartisipasi karena merasa menguji aplikasi bukan tugas bidang Anda'
    ],
    explanation: 'Keterlibatan aktif pegawai dalam transformasi digital menghasilkan aplikasi layanan yang benar-benar sesuai kebutuhan operasional dan pengguna.',
    reference_source: 'Materi TKP Adaptasi TIK.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'easy',
    question_text: 'Agar akun kerja daring instansi tidak mudah dibobol pihak tak bertanggung jawab, praktik keamanan terbaik yang harus Anda terapkan adalah …',
    choices: [
      'Menggunakan kata sandi kuat yang unik, mengaktifkan autentikasi dua faktor (2FA), serta selalu mengunci layar perangkat saat meninggalkan meja',
      'Mengganti kata sandi secara berkala dan tidak membagikannya kepada orang lain',
      'Memastikan antivirus pada komputer kantor tetap aktif setiap hari',
      'Memakai tanggal lahir sebagai kata sandi agar mudah diingat seluruh rekan tim',
      'Menulis kata sandi pada kertas tempel di pinggir monitor komputer'
    ],
    explanation: 'Kombinasi kata sandi unik, 2FA, dan kebiasaan mengunci layar mencegah akses tidak sah ke akun kedinasan.',
    reference_source: 'Standar Keamanan Informasi Pemerintah.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'medium',
    question_text: 'Rapat penting lintas kota terpaksa dilaksanakan secara daring karena cuaca ekstrem. Agar rapat tetap efektif, tindakan Anda adalah …',
    choices: [
      'Menyiapkan agenda serta materi lebih awal, menguji audio-video dan koneksi sebelum mulai, mencatat kesimpulan pada layar bersama, lalu mendistribusikan notula digital segera seusai rapat',
      'Hadir tepat waktu dengan perangkat siap pakai dan menjaga etika suara saat berdiskusi',
      'Mengikuti jalannya rapat dengan mencatat poin penting di buku pribadi',
      'Mematikan kamera dan mengerjakan hal lain selama rapat berlangsung',
      'Minta rapat ditunda tanpa batas waktu karena tidak nyaman menggunakan aplikasi rapat daring'
    ],
    explanation: 'Kematangan literasi digital terlihat dari kemampuan menjaga produktivitas dan etika profesional dalam kolaborasi jarak jauh.',
    reference_source: 'Adaptasi terhadap Perkembangan TIK.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'medium',
    question_text: 'Anda menemukan artikel viral tentang perubahan aturan tunjangan ASN di grup pesan keluarga, lengkap dengan tautan aplikasi tidak resmi berakhiran mencurigakan (.apk). Tindakan Anda adalah …',
    choices: [
      'Tidak mengunduh file tersebut, memverifikasi berita lewat kanal resmi KemenPANRB/BKN, dan meluruskan informasi di grup agar anggota lain terhindar dari penipuan siber',
      'Mengecek laman resmi pemerintah terlebih dahulu sebelum memercayai pesan tersebut',
      'Menghapus pesan tersebut dari ponsel pribadi tanpa meneruskannya',
      'Menyebarkan kembali ke grup kantor untuk menanyakan apakah ada yang tahu',
      'Langsung memasang file .apk tersebut di ponsel kerja untuk melihat isinya'
    ],
    explanation: 'Kewaspadaan terhadap modus malware (.apk palsu) dan kebiasaan verifikasi sumber resmi melindungi diri serta lingkungan sekitar.',
    reference_source: 'Literasi & Keamanan Digital.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'hard',
    question_text: 'Di unit kerja Anda terdapat dua aplikasi berbeda yang mengharuskan pegawai menginput data serupa dua kali setiap hari. Sikap adaptif dan solutif Anda adalah …',
    choices: [
      'Mengusulkan analisis kebutuhan integrasi API atau penyelarasan format data bersama tim TI dan pimpinan agar pekerjaan input cukup sekali dan data selalu sinkron',
      'Membuat templat konversi sederhana agar memindahkan data dari aplikasi pertama ke kedua lebih cepat',
      'Melaporkan keluhan duplikasi input tersebut dalam rapat evaluasi unit',
      'Menjalankan input ganda setiap hari tanpa mencari cara perbaikan proses',
      'Hanya mengisi salah satu aplikasi dan mengabaikan aplikasi lainnya'
    ],
    explanation: 'Visi integrasi sistem (prinsip Satu Data / SPBE) menghilangkan silo data dan mempercepat layanan organisasi.',
    reference_source: 'Perpres No. 95 Tahun 2018 tentang SPBE; Satu Data Indonesia.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'easy',
    question_text: 'Ketika perangkat lunak presentasi di komputer kantor diperbarui ke versi terbaru dengan tata letak menu yang berbeda, respons Anda adalah …',
    choices: [
      'Meluangkan waktu singkat mengeksplorasi fitur baru dan menonton panduan resmi agar tetap mahir sekaligus memanfaatkan peningkatan produktivitasnya',
      'Mencoba mencari letak menu yang sering digunakan melalui fitur pencarian aplikasi',
      'Meminta rekan menjelaskan tombol-tombol utama yang berubah posisi',
      'Mengeluh dan meminta tim TI mengembalikan ke versi lama yang mungkin sudah tidak aman',
      'Berhenti membuat presentasi sampai ada pelatihan kelas tatap muka'
    ],
    explanation: 'Kemandirian belajar (self-directed learning) memungkinkan ASN terus mengikuti perkembangan perangkat kerja modern.',
    reference_source: 'Core Values ASN BerAKHLAK (Kompeten & Adaptif).'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'medium',
    question_text: 'Instansi Anda mulai menyediakan saluran chatbot otomatis untuk menjawab pertanyaan umum warga. Apa peran pegawai pelayanan publik yang paling tepat?',
    choices: [
      'Secara berkala memperbarui basis pengetahuan chatbot dengan informasi terbaru dan akurat, serta mengambil alih kasus kompleks atau warga yang membutuhkan empati manusia',
      'Memantau pertanyaan yang gagal dijawab chatbot dan melaporkannya ke pengelola sistem',
      'Menggunakan chatbot sebagai referensi cepat saat menjawab pertanyaan warga di loket',
      'Mengabaikan chatbot karena merasa teknologi akan mengancam posisi pegawai',
      'Menonaktifkan chatbot karena lebih suka seluruh warga menelepon kantor'
    ],
    explanation: 'Teknologi mengotomasi pertanyaan berulang sementara manusia memperkuat kualitas data serta menangani kasus kompleks secara empatik.',
    reference_source: 'Transformasi Digital Pelayanan Publik.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'medium',
    question_text: 'Komputer kerja Anda tiba-tiba menampilkan gejala tidak biasa (berjalan sangat lambat dan muncul jendela peringatan asing). Langkah pertama yang tepat adalah …',
    choices: [
      'Segera memutus koneksi jaringan/internet sementara untuk mencegah penyebaran malware, mengamankan pekerjaan yang mungkin, lalu melapor kepada tim TI resmi',
      'Melakukan pemindaian antivirus resmi dan menghubungi petugas dukungan TI',
      'Meminta rekan di tim TI melihat langsung kondisi layar komputer Anda',
      'Mematikan dan menghidupkan ulang berulang kali tanpa melapor ke tim TI',
      'Mengunduh aplikasi pembersih sembarangan dari situs tidak dikenal'
    ],
    explanation: 'Isolasi jaringan dan pelaporan cepat ke tim TI adalah protokol utama pencegahan insiden keamanan siber meluas.',
    reference_source: 'Protokol Tanggap Insiden Siber.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'hard',
    question_text: 'Untuk meningkatkan kualitas keputusan pimpinan, Anda diminta menyajikan laporan kinerja bulanan 50 halaman. Bagaimana Anda mengoptimalkan TIK?',
    choices: [
      'Menyajikan dasbor visual interaktif yang ringkas berisi indikator utama, tren, dan rekomendasi tindakan dengan tautan ke data detail yang telah diverifikasi',
      'Menambahkan grafik batang dan tabel berwarna pada dokumen laporan agar mudah dibaca',
      'Melampirkan file spreadsheet terpisah selain dokumen laporan teks lengkap',
      'Tetap menyerahkan teks padat 50 halaman tanpa ringkasan visual',
      'Menghilangkan data dukung dan hanya menyerahkan kesimpulan satu kalimat'
    ],
    explanation: 'Visualisasi data berbasis TIK membantu pimpinan memahami pola dan mengambil keputusan cepat berbasis bukti.',
    reference_source: 'Literasi Data & Adaptasi TIK.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'easy',
    question_text: 'Saat berada di tempat umum menggunakan Wi-Fi gratis, Anda perlu segera mengakses portal kepegawaian internal. Tindakan paling aman adalah …',
    choices: [
      'Menggunakan jaringan seluler pribadi (hotspot) atau VPN resmi instansi agar pertukaran data terenkripsi dan aman dari penyadapan',
      'Memastikan situs menggunakan HTTPS dan segera keluar (logout) setelah selesai',
      'Menunda akses data sensitif sampai kembali ke jaringan kantor jika tidak mendesak',
      'Tetap login biasa di Wi-Fi publik sambil memilih opsi "ingat kata sandi"',
      'Memakai komputer umum di warnet tanpa menghapus riwayat login'
    ],
    explanation: 'Wi-Fi publik terbuka rentan penyadapan (man-in-the-middle); hotspot pribadi dan VPN resmi melindungi kredensial dinas.',
    reference_source: 'Panduan Keamanan Informasi BSSN.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'medium',
    question_text: 'Anda mengetahui ada aplikasi gratis buatan pihak ketiga tidak dikenal yang bisa mempercepat pengeditan PDF, tetapi mengharuskan dokumen diunggah ke server luar. Dokumen yang akan diedit berisi daftar penerima bantuan sosial. Tindakan Anda adalah …',
    choices: [
      'Menolak menggunakan layanan pihak ketiga tersebut dan memilih fitur pengolahan PDF luring (offline) atau perangkat resmi yang disetujui instansi demi melindungi data warga',
      'Meminta saran tim TI mengenai alat pengolahan PDF aman yang dapat dipakai di komputer kantor',
      'Mengedit dokumen tersebut secara manual menggunakan perangkat kantor yang sudah ada',
      'Tetap mengunggahnya karena situs tersebut terlihat rapi dan populer',
      'Membagikan tautan situs tersebut kepada seluruh rekan agar semua ikut memakainya'
    ],
    explanation: 'Melindungi kerahasiaan data warga lebih penting daripada kepraktisan menggunakan alat pihak ketiga yang tidak terjamin keamanannya.',
    reference_source: 'UU No. 27 Tahun 2022 tentang PDP.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'medium',
    question_text: 'Instansi mengadakan kursus daring mandiri (MOOC) untuk meningkatkan literasi digital ASN yang dapat diakses kapan saja di luar jadwal wajib. Sikap Anda adalah …',
    choices: [
      'Mengatur jadwal belajar rutin untuk menuntaskan modul relevan dengan tuntas dan menerapkan ilmunya langsung guna meningkatkan efisiensi pekerjaan',
      'Mengikuti kursus sesuai waktu luang hingga selesai dan memperoleh sertifikat',
      'Mendaftar kursus dan mempelajari materi yang dirasa paling dibutuhkan saja',
      'Menjalankan video kursus tanpa menyimak hanya untuk mengejar jam pelajaran',
      'Mengabaikan kesempatan belajar daring karena merasa kemampuan sekarang sudah cukup'
    ],
    explanation: 'Pemanfaatan platform pembelajaran digital secara aktif mendukung budaya pembelajaran sepanjang hayat ASN.',
    reference_source: 'Pengembangan Kompetensi ASN – Corpu & MOOC.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'easy',
    question_text: 'Etika berkomunikasi yang paling tepat ketika mengirim email dinas penting kepada atasan atau instansi mitra adalah …',
    choices: [
      'Menuliskan subjek jelas, salam sopan, isi singkat dan terstruktur, melampirkan file yang sesuai dengan nama rapi, serta mencantumkan identitas pengirim lengkap',
      'Menuliskan isi email dengan bahasa baku dan memeriksa lampiran sebelum menekan kirim',
      'Mengirimkan pesan pengingat singkat melalui kanal chat bila email sangat mendesak',
      'Menulis seluruh pesan menggunakan huruf kapital semua agar cepat diperhatikan',
      'Mengirim lampiran kosong tanpa teks pengantar sama sekali'
    ],
    explanation: 'Etika komunikasi digital mencerminkan profesionalisme, memudahkan pelacakan dokumen, dan menghormati waktu penerima.',
    reference_source: 'Etika Komunikasi Digital ASN.'
  },
  {
    subcategory: 'Adaptasi terhadap Perkembangan TIK',
    difficulty: 'hard',
    question_text: 'Tim Anda sering lupa jadwal tenggat karena informasi tersebar di banyak grup chat. Apa inisiatif TIK sederhana yang paling efektif?',
    choices: [
      'Membangun papan tugas/kalender digital bersama (shared calendar atau task tracker resmi) yang menampilkan penanggung jawab, tenggat waktu, dan status progres secara transparan',
      'Membuat pesan rekap jadwal tugas setiap hari Senin pagi di grup utama tim',
      'Menyetel pengingat otomatis di kalender pribadi dan mengingatkan rekan bila mendekati tenggat',
      'Membiarkan tim terus mencari sendiri jadwal di riwayat pesan chat',
      'Menghentikan seluruh penggunaan grup chat tanpa solusi pengganti'
    ],
    explanation: 'Memanfaatkan perangkat manajemen proyek digital menyatukan informasi dan meningkatkan akuntabilitas penyelesaian tugas.',
    reference_source: 'Adaptasi terhadap Perkembangan TIK.'
  },

  // =========================================================================
  // 5. PROFESIONALISME (20 soal)
  // =========================================================================
  {
    subcategory: 'Profesionalisme',
    difficulty: 'easy',
    question_text: 'Anda diberi dua tugas mendesak secara bersamaan oleh dua pihak berbeda dengan tenggat yang sama. Langkah paling profesional adalah …',
    choices: [
      'Memetakan urgensi dan dampak kedua tugas, lalu segera berkoordinasi secara terbuka dengan atasan untuk menyepakati urutan prioritas dan dukungan yang dibutuhkan agar keduanya selesai bermutu',
      'Mengerjakan tugas yang paling berdampak besar terlebih dahulu sembari memberi tahu jadwal perkiraan tugas lainnya',
      'Meminta tambahan waktu yang realistis untuk tugas yang tingkat urgensinya sedikit lebih rendah',
      'Mengerjakan keduanya terburu-buru sekaligus tanpa memeriksa kualitas hasil',
      'Memilih mengerjakan tugas yang paling mudah dan mengabaikan tugas lainnya'
    ],
    explanation: 'Profesionalisme tercermin dari manajemen prioritas, komunikasi proaktif, dan komitmen pada mutu hasil kerja.',
    reference_source: 'Core Values ASN BerAKHLAK (Kompeten & Akuntabel).'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'medium',
    question_text: 'Ketika Anda melakukan kesalahan teknis dalam pekerjaan yang mengakibatkan laporan harus direvisi, sikap paling profesional adalah …',
    choices: [
      'Mengakui kesalahan secara jujur kepada atasan, segera melakukan koreksi hingga tuntas, serta menyusun langkah pengecekan ulang agar kesalahan serupa tidak terulang',
      'Segera memperbaiki kesalahan tersebut dan menyerahkan revisi disertai penjelasan singkat',
      'Meminta rekan memeriksa kembali hasil revisi Anda untuk memastikan tidak ada kesalahan lagi',
      'Menyembunyikan kesalahan dengan harapan tidak disadari pembaca laporan',
      'Menyalahkan instruksi atasan atau komputer kantor yang dianggap membingungkan'
    ],
    explanation: 'Tanggung jawab atas kesalahan serta komitmen perbaikan berkelanjutan membedakan pekerja profesional sejati.',
    reference_source: 'Core Values ASN BerAKHLAK (Akuntabel).'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'medium',
    question_text: 'Anda ditugaskan menangani proyek dengan standar kompetensi baru yang belum pernah Anda kerjakan sebelumnya. Respons Anda adalah …',
    choices: [
      'Menjadikan hal tersebut peluang belajar, segera mempelajari regulasi dan literatur teknis, berkonsultasi dengan ahli berpengalaman, serta menyusun rencana kerja terukur agar target tercapai',
      'Menerima tugas dengan baik sambil mencari bimbingan awal dari rekan senior',
      'Mengusulkan pelatihan singkat terkait proyek kepada atasan sembari mulai membaca referensi',
      'Mengerjakan sebisanya saja tanpa berusaha mendalami standar teknis baru',
      'Menolak penugasan karena merasa belum pernah melakukannya'
    ],
    explanation: 'Kompetensi berkembang melalui kemauan belajar hal baru dan sikap pantang menyerah menghadapi tantangan jabatan.',
    reference_source: 'Core Values ASN BerAKHLAK (Kompeten).'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'easy',
    question_text: 'Waktu pulang kerja telah tiba, namun ada satu tugas penting yang tenggatnya besok pagi dan masih memerlukan 20 menit penyelesaian akhir. Sikap Anda adalah …',
    choices: [
      'Menyelesaikan tugas tersebut dengan teliti selama sekitar 20 menit hingga siap diserahkan tepat waktu esok pagi',
      'Menyelesaikan bagian utama lalu tiba sedikit lebih pagi esok hari untuk pengecekan akhir',
      'Menginformasikan progres terkini kepada atasan bila berencana menyelesaikannya pagi hari',
      'Langsung pulang tanpa memberi kabar karena jam kerja sudah tepat selesai',
      'Mengirimkan file setengah jadi dengan bagian yang masih kosong'
    ],
    explanation: 'Komitmen terhadap ketepatan waktu dan kualitas hasil akhir merupakan cerminan profesionalisme dan tanggung jawab.',
    reference_source: 'Materi TKP Profesionalisme.'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'hard',
    question_text: 'Saat rapat kerja, atasan menyetujui usulan yang menurut data lapangan Anda memiliki celah risiko anggaran cukup besar. Sikap profesional Anda adalah …',
    choices: [
      'Menyampaikan data, analisis risiko, dan alternatif solusi secara sopan, objektif, dan berlandaskan bukti agar keputusan pimpinan tetap akuntabel dan aman bagi organisasi',
      'Mengajukan pertanyaan klarifikasi terkait potensi risiko tersebut saat sesi tanya jawab rapat',
      'Mengirimkan catatan analisis singkat secara pribadi kepada atasan usai rapat',
      'Mendiamkan risiko tersebut agar atasan tidak merasa tersinggung',
      'Menyindir keputusan atasan di belakang forum bersama rekan kerja lain'
    ],
    explanation: 'Loyalitas profesional ASN berarti berani memberi masukan konstruktif berbasis data untuk melindungi organisasi dari risiko kebijakan.',
    reference_source: 'Core Values ASN BerAKHLAK (Akuntabel & Loyal).'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'medium',
    question_text: 'Anda menerima keluhan atau masalah pribadi keluarga menjelang waktu presentasi penting kepada mitra eksternal. Cara menjaga profesionalisme adalah …',
    choices: [
      'Mengatur komunikasi singkat untuk memastikan keluarga tertangani dengan baik, lalu menenangkan diri dan fokus penuh menuntaskan presentasi sesuai standar sebelum kembali mengurus urusan pribadi',
      'Menenangkan diri sejenak dan menjalankan presentasi sesuai alur yang sudah disiapkan',
      'Meminta bantuan rekan menyiapkan slide jika konsentrasi sedikit terganggu',
      'Melakukan presentasi dengan nada emosional dan mengeluhkan masalah pribadi di hadapan mitra',
      'Meninggalkan ruang rapat mendadak tanpa pemberitahuan apa pun'
    ],
    explanation: 'Kematangan emosional dan kemampuan memisahkan urusan pribadi dari kewajiban profesional menjaga reputasi diri dan institusi.',
    reference_source: 'Materi TKP Profesionalisme.'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'medium',
    question_text: 'Rekan kerja di sebelah Anda sering membicarakan keburukan rekan lain (bergosip) di jam kerja dan mengajak Anda ikut berkomentar. Sikap paling profesional adalah …',
    choices: [
      'Tidak ikut bergosip, mengalihkan pembicaraan secara halus ke tugas kerja atau hal positif, dan mengingatkan dengan bijak bahwa masalah sebaiknya dibahas langsung secara profesional',
      'Mendengarkan seperlunya tanpa ikut menambahkan komentar negatif lalu kembali bekerja',
      'Berpindah fokus mengerjakan tugas komputer menggunakan daftar kerja Anda',
      'Ikut menanggapi sedikit agar tetap dianggap akrab oleh rekan tersebut',
      'Ikut menyebarkan rumor tersebut kepada pegawai lain di ruangan berbeda'
    ],
    explanation: 'Menghindari gosip menjaga fokus produktivitas kerja, integritas diri, serta iklim organisasi yang sehat.',
    reference_source: 'Etika Kerja ASN.'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'easy',
    question_text: 'Bagaimana sikap profesional ketika menerima pekerjaan rutin yang tampak berulang dan sederhana setiap hari?',
    choices: [
      'Tetap mengerjakannya dengan teliti sesuai standar, menjaga konsistensi kualitas, sembari mencari ide penyederhanaan proses agar semakin efektif',
      'Mengerjakannya dengan disiplin dan tepat waktu setiap hari',
      'Memeriksa ulang hasil kerja secara berkala untuk mencegah kebosanan memicu kesalahan',
      'Mengerjakan secara asal-asalan karena dianggap pekerjaan tidak penting',
      'Sering menumpuk pekerjaan tersebut hingga akhir pekan'
    ],
    explanation: 'Profesionalisme tidak memilih-milih tugas; pekerjaan rutin tetap dilaksanakan teliti karena menopang keandalan layanan instansi.',
    reference_source: 'Materi TKP Profesionalisme.'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'hard',
    question_text: 'Atasan Anda meminta Anda melakukan suatu tindakan administratif yang jelas melanggar prosedur hukum dan berpotensi merugikan keuangan negara. Tindakan paling tepat adalah …',
    choices: [
      'Menolak dengan santun namun tegas disertai penjelasan aturan hukum yang dilanggar serta menawarkan alternatif langkah yang sah, dan mendokumentasikan koordinasi sesuai prosedur',
      'Meminta konfirmasi tertulis sekaligus berkonsultasi dengan bagian hukum/inspektorat sebelum mengambil tindakan',
      'Menanyakan dasar hukum yang dapat dipakai agar tindakan tidak menimbulkan temuan audit',
      'Melaksanakannya saja karena merasa bawahan cukup patuh tanpa memikirkan risiko hukum',
      'Melaksanakannya diam-diam asalkan atasan berjanji melindungi Anda'
    ],
    explanation: 'Kepatuhan ASN adalah pada hukum dan peraturan perundang-undangan yang sah, bukan perintah yang melanggar hukum.',
    reference_source: 'UU No. 30 Tahun 2014 & UU No. 20 Tahun 2023 tentang ASN.'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'medium',
    question_text: 'Anda selesai menyelesaikan seluruh target tugas dua jam lebih awal dari biasanya. Hal paling produktif yang sebaiknya dilakukan adalah …',
    choices: [
      'Memeriksa kembali kualitas pekerjaan yang sudah selesai, menyiapkan kebutuhan tugas berikutnya, atau menawarkan bantuan secara tulus kepada rekan satu tim yang sedang kelebihan beban',
      'Merapikan arsip kerja dan mempersiapkan daftar prioritas untuk keesokan hari',
      'Menggunakan waktu tersisa untuk membaca artikel peningkatan kompetensi kerja',
      'Bermain gim atau menonton video hiburan dengan suara keras di meja kerja',
      'Pulang diam-diam sebelum jam kerja berakhir'
    ],
    explanation: 'Disiplin memanfaatkan waktu kerja untuk mutu, pengembangan diri, dan dukungan tim mencerminkan etos kerja unggul.',
    reference_source: 'Core Values ASN BerAKHLAK (Kompeten & Kolaboratif).'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'medium',
    question_text: 'Hasil evaluasi kinerja tahunan Anda menunjukkan satu indikator yang masih berada di bawah ekspektasi pimpinan. Respons paling tepat adalah …',
    choices: [
      'Menerima evaluasi secara lapang dada, meminta umpan balik spesifik untuk memahami celah perbaikan, lalu menyusun rencana pengembangan diri yang terukur untuk semester berikutnya',
      'Menganalisis catatan evaluasi dan bertekad meningkatkan target yang masih kurang',
      'Berdiskusi dengan rekan yang nilainya tinggi untuk mempelajari strategi kerja mereka',
      'Merasa kecewa dan menurunkan semangat kerja karena merasa kurang dihargai',
      'Menyalahkan penilai karena dianggap tidak objektif dan pilih kasih'
    ],
    explanation: 'Pola pikir bertumbuh (growth mindset) mengubah umpan balik evaluasi menjadi bahan peningkatan kompetensi nyata.',
    reference_source: 'Materi TKP Profesionalisme.'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'easy',
    question_text: 'Anda membawa barang inventaris kantor seperti laptop dinas untuk mendukung pekerjaan lembur. Bagaimana cara memperlakukannya?',
    choices: [
      'Menjaga kebersihan, keamanan fisik, dan menggunakannya secara bijak hanya untuk keperluan dinas serta mengembalikan atau melaporkannya bila ada kerusakan',
      'Menggunakannya secara hati-hati dan menyimpannya di tempat aman setelah dipakai',
      'Memakai laptop tersebut sesuai kebutuhan kerja sambil memastikan baterainya terjaga',
      'Meminjamkannya kepada anggota keluarga untuk bermain gim atau keperluan pribadi',
      'Membiarkannya di ruang terbuka tanpa pengawasan karena merasa bukan barang pribadi'
    ],
    explanation: 'Merawat aset negara dengan rasa memiliki dan tanggung jawab merupakan bagian dari akuntabilitas profesional.',
    reference_source: 'Core Values ASN BerAKHLAK (Akuntabel).'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'medium',
    question_text: 'Dalam situasi kerja dengan tekanan tinggi menjelang tenggat laporan nasional, sikap menjaga performa tim terbaik adalah …',
    choices: [
      'Tetap tenang dan terorganisasi, memecah pekerjaan ke target kecil yang realistis, memantau progres secara berkala, serta menjaga komunikasi saling menguatkan dalam tim',
      'Fokus menuntaskan bagian tanggung jawab sendiri dengan teliti agar tidak menghambat tim',
      'Mengusulkan jeda singkat teratur agar anggota tim tidak kelelahan berlebihan',
      'Panik dan terus mendesak rekan kerja dengan nada tinggi',
      'Menyerah dan meminta seluruh tenggat dibatalkan'
    ],
    explanation: 'Resiliensi dan ketenangan di bawah tekanan menghasilkan keputusan tepat serta menjaga konsistensi kualitas kerja.',
    reference_source: 'Materi TKP Profesionalisme.'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'hard',
    question_text: 'Sebagai ASN, Anda memiliki akun media sosial pribadi yang sering diikuti oleh masyarakat di daerah tugas. Bagaimana sikap profesional menjaga netralitas di tahun politik?',
    choices: [
      'Menjaga netralitas penuh dengan tidak berkampanye, tidak menyukai/membagikan konten dukungan pasangan calon, dan tetap mengedepankan informasi layanan publik yang objektif',
      'Menahan diri dari segala komentar politik di media sosial baik di jam kerja maupun di luar jam kerja',
      'Mengingatkan keluarga secara halus bahwa ASN terikat aturan netralitas publik',
      'Memberi tanda suka pada unggahan kampanye salah satu kandidat karena merasa itu hak pribadi',
      'Menuliskan ajakan memilih kandidat tertentu di bio profil media sosial Anda'
    ],
    explanation: 'Netralitas ASN dalam pemilu/pilkada bersifat wajib demi menjamin pelayanan publik tetap adil dan bebas konflik kepentingan.',
    reference_source: 'UU No. 20 Tahun 2023 tentang ASN – Asas Netralitas.'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'easy',
    question_text: 'Anda dijadwalkan mengikuti rapat penting pukul 09.00 di luar kantor. Kondisi lalu lintas diperkirakan padat akibat hujan. Langkah profesional Anda adalah …',
    choices: [
      'Berangkat jauh lebih awal memperhitungkan kondisi cuaca dan kemacetan agar tiba sebelum waktu mulai rapat dalam kondisi siap',
      'Memeriksa rute alternatif melalui peta digital lalu segera berangkat',
      'Mengabari panitia lebih awal apabila melihat potensi keterlambatan di perjalanan',
      'Berangkat pada waktu biasa seperti saat cuaca cerah tanpa persiapan',
      'Membatalkan kehadiran mendadak lima menit sebelum rapat dimulai'
    ],
    explanation: 'Antisipasi risiko keterlambatan menunjukkan penghormatan terhadap waktu orang lain dan kedisiplinan kerja.',
    reference_source: 'Materi TKP Profesionalisme.'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'medium',
    question_text: 'Rekan Anda lupa menyertakan satu lampiran penting pada dokumen presentasi yang akan digunakan pimpinan dalam satu jam. Tindakan Anda adalah …',
    choices: [
      'Segera membantu mencarikan dan menyiapkan lampiran yang tervalidasi, menyatukannya bersama rekan, serta mengecek ulang keseluruhan berkas agar siap dipakai pimpinan tepat waktu',
      'Mengingatkan rekan tersebut segera dan menawarkan bantuan memeriksa data pendukung',
      'Memberitahukan kekurangan tersebut dengan sopan agar rekan segera melengkapinya',
      'Menunggu pimpinan menyadari sendiri kekurangan itu saat presentasi berlangsung',
      'Menertawakan kelalaian rekan di depan staf lain tanpa ikut membantu'
    ],
    explanation: 'Kepedulian terhadap hasil akhir organisasi mendorong tindakan cepat menyelamatkan kualitas bersama daripada sekadar menyalahkan.',
    reference_source: 'Core Values ASN BerAKHLAK (Akuntabel & Kolaboratif).'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'medium',
    question_text: 'Anda memiliki ide perbaikan kerja yang dapat menghemat biaya ATK kantor secara signifikan, namun mungkin membutuhkan waktu penyesuaian. Sikap Anda adalah …',
    choices: [
      'Menyusun proposal singkat berisi perhitungan penghematan, langkah pelaksanaan, dan mitigasi hambatan lalu menyampaikannya secara profesional kepada pimpinan',
      'Mendiskusikan ide tersebut bersama rekan satu tim untuk memperkaya konsep sebelum diajukan',
      'Menyampaikan usulan secara lisan dalam rapat rutin evaluasi anggaran',
      'Menyimpan ide tersebut sendiri karena khawatir dianggap sok tahu',
      'Mengubah penggunaan anggaran ATK tanpa persetujuan pejabat berwenang'
    ],
    explanation: 'Inisiatif profesional selalu didukung data dan disampaikan melalui mekanisme organisasi yang sah.',
    reference_source: 'Materi TKP Profesionalisme & Adaptif.'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'easy',
    question_text: 'Dalam menyampaikan laporan kemajuan proyek mingguan kepada atasan, informasi yang belum selesai 100% sebaiknya disajikan dengan cara …',
    choices: [
      'Jujur memaparkan persentase progres sebenarnya, kendala yang dihadapi, serta rencana aksi spesifik beserta perkiraan tanggal penyelesaian',
      'Menyampaikan capaian yang sudah selesai dan menyebutkan bagian yang sedang dalam proses',
      'Mencatat tenggat baru setelah berkonsultasi singkat dengan tim pelaksana',
      'Mengklaim seluruh pekerjaan hampir selesai padahal baru dimulai sedikit',
      'Menghindari rapat laporan mingguan agar tidak ditanya progres'
    ],
    explanation: 'Transparansi progres memungkinkan pengambilan keputusan dini untuk mengatasi hambatan proyek.',
    reference_source: 'Core Values ASN BerAKHLAK (Akuntabel).'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'hard',
    question_text: 'Anda menemukan informasi strategis yang sifatnya rahasia instansi tidak sengaja tersimpan di folder umum yang dapat dibaca seluruh pegawai magang. Tindakan Anda adalah …',
    choices: [
      'Segera mengamankan/melaporkan akses folder tersebut kepada pengelola sistem dan atasan tanpa membaca lebih jauh atau menyalin isinya, demi menjaga kerahasiaan negara',
      'Mengingatkan pemilik dokumen untuk segera memindahkan berkas ke folder terbatas',
      'Menutup akses tampilan folder tersebut dan memberi tahu bagian TI melalui jalur resmi',
      'Membaca isi dokumen rahasia tersebut dulu karena penasaran',
      'Mengunduh dan membagikannya ke rekan dekat di luar kantor'
    ],
    explanation: 'Kepatuhan menjaga rahasia jabatan dan negara merupakan kewajiban moral dan hukum setiap ASN.',
    reference_source: 'UU No. 20 Tahun 2023 tentang ASN – Core Values Loyal.'
  },
  {
    subcategory: 'Profesionalisme',
    difficulty: 'medium',
    question_text: 'Setelah mengikuti pelatihan kompetensi di luar kota yang dibiayai negara, wujud tanggung jawab profesional terbaik Anda adalah …',
    choices: [
      'Membuat laporan hasil pelatihan terstruktur, membagikan intisari materi kepada tim, dan menerapkan keterampilan baru tersebut dalam perbaikan kinerja nyata',
      'Menyusun laporan tertulis tepat waktu dan menyimpan sertifikat serta modul untuk referensi unit',
      'Menerapkan ilmu yang relevan pada pekerjaan pribadi sehari-hari',
      'Menganggap pelatihan sekadar kesempatan berwisata dan istirahat dari rutinitas kantor',
      'Tidak menyerahkan laporan pelatihan karena merasa tidak ada yang akan membacanya'
    ],
    explanation: 'Investasi biaya negara untuk pengembangan kompetensi wajib dikembalikan dalam bentuk peningkatan kinerja nyata dan transfer pengetahuan.',
    reference_source: 'Materi TKP Profesionalisme & Akuntabel.'
  },

  // =========================================================================
  // 6. ANTI RADIKALISME (20 soal)
  // =========================================================================
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'easy',
    question_text: 'Seorang rekan kerja sering membagikan tautan artikel di grup kantor yang secara tersirat merendahkan Pancasila dan mengajak mengganti sistem pemerintahan NKRI. Sikap paling tepat adalah …',
    choices: [
      'Mengingatkan dengan tenang dan santun bahwa sebagai ASN kita terikat sumpah setia kepada Pancasila dan NKRI, tidak ikut menyebarkan konten tersebut, serta melaporkan pola penyebaran ke atasan/unit pengawasan bila berulang',
      'Menegaskan di grup secara sopan agar topik diskusi tetap menjaga etika kebangsaan dan aturan ASN',
      'Melaporkan temuan tersebut secara tertutup kepada atasan langsung untuk pembinaan',
      'Memilih diam saja dan menonaktifkan notifikasi grup agar tidak ikut terlibat',
      'Ikut menyebarkan tautan tersebut untuk memicu perdebatan seru di grup'
    ],
    explanation: 'ASN memiliki kewajiban konstitusional menjaga kesetiaan terhadap Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika serta mencegah penyebaran paham radikal.',
    reference_source: 'SKB 11 Menteri tentang Penanganan Radikalisme ASN; KepmenPANRB 674/2026.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'medium',
    question_text: 'Anda diajak menghadiri forum kajian tertutup di luar kantor oleh kenalan baru, namun dalam undangannya tercantum narasi yang memusuhi kelompok berbeda dan membenarkan tindakan kekerasan demi ideologi. Sikap Anda adalah …',
    choices: [
      'Menolak dengan tegas dan sopan, mengingatkan pentingnya persatuan dan jalan damai, serta melaporkan aktivitas mencurigakan yang mengarah pada radikalisme kepada pihak berwenang bila ada indikasi nyata ancaman',
      'Menolak undangan tersebut dan menjauhi ajakan kegiatan serupa ke depannya',
      'Memilih tidak hadir tanpa membalas pesan ajakan tersebut',
      'Hadir sekadar ingin tahu karena penasaran dengan isi ceramahnya',
      'Mengajak rekan kerja lain ikut hadir bersama Anda'
    ],
    explanation: 'Kewaspadaan dini dan ketegasan menolak ajakan kelompok intoleran/radikal melindungi diri dan masyarakat dari paparan ideologi kekerasan.',
    reference_source: 'Materi TKP Anti Radikalisme; BNPT RI.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'medium',
    question_text: 'Di media sosial muncul unggahan provokatif yang menyalahkan satu agama tertentu sebagai penyebab krisis ekonomi dan menyerukan persekusi. Respons paling tepat adalah …',
    choices: [
      'Tidak menyebarkan konten tersebut, melaporkan akun/unggahan melalui fitur pelaporan platform dan kanal resmi pengaduan konten negatif (Kemkomdigi/pihak berwenang), serta turut menggaungkan narasi damai berbasis fakta',
      'Melaporkan unggahan ujaran kebencian tersebut agar segera ditindak platform',
      'Mengabaikannya dan tidak memberikan interaksi apa pun agar jangkauannya tidak meluas',
      'Membalas dengan komentar caci maki agar pengunggah merasa takut',
      'Membagikannya ulang ke grup warga agar semua orang ikut marah'
    ],
    explanation: 'Sikap proaktif memutus rantai hoaks kebencian dan melaporkannya lewat jalur hukum/resmi mencegah eskalasi konflik horizontal.',
    reference_source: 'UU ITE & Strategi Pencegahan Ekstremisme Digital.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'easy',
    question_text: 'Seseorang yang bekerja di lingkungan pelayanan publik menolak melayani pemohon hanya karena berbeda keyakinan. Sebagai sesama pegawai, tindakan Anda adalah …',
    choices: [
      'Segera mengambil alih pelayanan agar hak warga tetap terpenuhi dengan ramah dan setara, lalu melaporkan tindakan diskriminatif tersebut secara objektif kepada atasan untuk pembinaan sesuai aturan disiplin',
      'Membantu melayani warga tersebut dengan baik sambil menenangkan rekan Anda secara pribadi',
      'Mengingatkan rekan tersebut bahwa aturan mengharuskan pelayanan tanpa memandang keyakinan',
      'Membiarkan warga tersebut tidak terlayani karena tidak mau ikut campur urusan rekan',
      'Mendukung sikap rekan tersebut sebagai wujud kebebasan berekspresi'
    ],
    explanation: 'Pelayanan publik wajib bebas diskriminasi; sikap intoleran dalam tugas tidak dapat ditoleransi dan harus dibina melalui mekanisme resmi.',
    reference_source: 'UUD NRI 1945 & UU Pelayanan Publik.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'hard',
    question_text: 'Anda mengetahui adik atau kerabat dekat mulai menunjukkan perubahan perilaku ekstrem: sering mengonsumsi propaganda kekerasan daring, memutus kontak dengan keluarga karena dianggap berbeda paham, dan membenci simbol negara. Langkah terbaik adalah …',
    choices: [
      'Mendekatinya secara empatik dengan komunikasi terbuka tanpa menghakimi, mengajak dialog bersama tokoh moderat atau keluarga tepercaya, serta berkonsultasi dengan layanan deradikalisasi/BNPT bila risiko makin serius',
      'Mengajak berdiskusi santai dari hati ke hati untuk memahami alasan perubahan pandangannya',
      'Membatasi akses konten provokatif di rumah dan memperbanyak kegiatan positif bersama keluarga',
      'Membiarkannya karena menganggap itu sekadar fase pencarian jati diri sementara',
      'Langsung mengusir atau memutus seluruh hubungan keluarga tanpa upaya pendampingan'
    ],
    explanation: 'Deteksi dini di lingkungan keluarga melalui pendekatan empatik, dialog moderasi, dan kolaborasi dengan pihak ahli sangat efektif mencegah radikalisasi lebih jauh.',
    reference_source: 'Panduan Deteksi Dini Radikalisme – BNPT RI.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'medium',
    question_text: 'Dalam upacara peringatan hari kemerdekaan di instansi, seorang rekan dengan sengaja menolak memberi hormat kepada bendera Merah Putih karena keyakinan kelompok barunya yang anti-negara. Sikap Anda adalah …',
    choices: [
      'Menyelesaikan upacara dengan khidmat, kemudian melaporkan kejadian secara objektif dan tenang kepada pimpinan agar dapat dilakukan klarifikasi serta pembinaan wawasan kebangsaan sesuai ketentuan ASN',
      'Mengajak rekan tersebut berdiskusi secara tenang setelah upacara mengenai makna penghormatan simbol negara',
      'Mengingatkan secara halus bahwa penghormatan bendera merupakan kewajiban tata tertib upacara resmi',
      'Mengabaikan sepenuhnya perilaku tersebut seolah tidak terjadi apa-apa',
      'Memaki dan mempermalukannya secara fisik di tengah lapangan upacara'
    ],
    explanation: 'Ketegasan pada konsensus kebangsaan harus dijalankan secara elegan melalui prosedur pembinaan resmi tanpa main hakim sendiri.',
    reference_source: 'UU No. 24 Tahun 2009 & Disiplin PNS.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'medium',
    question_text: 'Ciri utama yang membedakan sikap kritis konstruktif terhadap kebijakan pemerintah dari paham radikalisme anti-negara adalah …',
    choices: [
      'Kritik konstruktif disampaikan secara damai melalui saluran konstitusional untuk memperbaiki bangsa, sedangkan radikalisme ingin merombak tatanan negara secara ekstrem atau menghalalkan kekerasan serta intoleransi',
      'Kritik konstruktif hanya menggunakan bahasa formal, sedangkan radikalisme memakai bahasa santai',
      'Kritik konstruktif dilakukan di dalam negeri, sedangkan radikalisme selalu dilakukan di luar negeri',
      'Keduanya tidak memiliki perbedaan karena sama-sama mempertanyakan kebijakan',
      'Masyarakat sama sekali tidak boleh menyampaikan kritik kepada pemerintah'
    ],
    explanation: 'Demokrasi Pancasila menjamin kritik damai yang membangun (check and balance), namun menolak segala bentuk ekstremisme kekerasan dan penolakan terhadap konstitusi.',
    reference_source: 'Materi TKP Anti Radikalisme.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'hard',
    question_text: 'Sebuah kegiatan donasi sosial yang beredar di lingkungan kantor tampak mencurigakan karena tidak memiliki izin resmi, pengelolanya tidak transparan, dan pernah disebut terkait jaringan terlarang. Sikap Anda adalah …',
    choices: [
      'Menahan diri untuk tidak menyumbang, memverifikasi legalitas lembaga melalui kanal resmi (Kemensos/PPATK/aparat), dan melaporkan kecurigaan kepada unit pengawasan instansi bila terbukti tidak resmi',
      'Memastikan legalitas lembaga penggalang dana terlebih dahulu sebelum memutuskan berpartisipasi',
      'Memilih menyalurkan donasi melalui lembaga filantropi resmi yang sudah terdaftar jelas',
      'Tetap ikut berdonasi besar karena merasa tujuannya pasti baik tanpa memeriksa sumbernya',
      'Menyebarkan tautan donasi mencurigakan tersebut ke seluruh grup alumni Anda'
    ],
    explanation: 'Kewaspadaan terhadap penyalahgunaan donasi kemanusiaan membantu memutus aliran pendanaan aktivitas ilegal maupun terorisme.',
    reference_source: 'Pencegahan Pendanaan Terorisme – PPATK & BNPT.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'easy',
    question_text: 'Bagaimana cara menanamkan sikap moderasi dan anti-radikalisme kepada generasi muda di lingkungan masyarakat?',
    choices: [
      'Mengajarkan budaya dialog lintas perbedaan, berpikir kritis terhadap informasi digital, empati kemanusiaan, serta keteladanan hidup rukun dalam bingkai Pancasila',
      'Mengadakan kegiatan olahraga dan seni bersama warga dari berbagai latar belakang',
      'Menganjurkan mereka membaca buku sejarah bangsa Indonesia dari sumber tepercaya',
      'Melarang mereka berdiskusi mengenai isu kebangsaan dan keberagaman',
      'Membiarkan mereka belajar agama dan politik sendiri dari video anonim tanpa bimbingan'
    ],
    explanation: 'Pendidikan karakter, literasi digital, dan interaksi lintas budaya merupakan vaksin terbaik melawan paham ekstremisme.',
    reference_source: 'Program Moderasi Beragama & Wawasan Kebangsaan.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'medium',
    question_text: 'Seorang penceramah tamu dalam acara internal kantor tiba-tiba menyisipkan ujaran kebencian terhadap golongan minoritas di tengah materinya. Sebagai panitia pelaksana, tindakan Anda adalah …',
    choices: [
      'Segera berkoordinasi dengan moderator/pimpinan untuk mengarahkan kembali materi ke tema profesional atau menghentikan sesi secara sopan, serta menyampaikan klarifikasi resmi dan mengevaluasi kurasi narasumber ke depannya',
      'Mengingatkan moderator melalui catatan singkat agar segera mengarahkan sesi ke tanya jawab yang menyejukkan',
      'Mencatat penyimpangan materi tersebut dan melaporkannya kepada pimpinan usai acara',
      'Membiarkan penceramah melanjutkan hingga tuntas tanpa tindakan maupun evaluasi',
      'Ikut bertepuk tangan dan memuji pernyataan yang memecah belah tersebut'
    ],
    explanation: 'Panitia acara pemerintah bertanggung jawab menjaga netralitas dan mencegah penyebaran ujaran kebencian di ruang publik instansi.',
    reference_source: 'Etika Penyelenggaraan Kegiatan Pemerintah & SKB 11 Menteri.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'medium',
    question_text: 'Saat berdiskusi di ruang publik, seseorang menyatakan bahwa "demokrasi dan Pancasila sudah tidak cocok, sehingga kekerasan diperlukan untuk mengubah negara". Respons terbaik Anda adalah …',
    choices: [
      'Menolak narasi kekerasan dengan tegas namun tenang, menjelaskan bahwa Pancasila lahir dari kesepakatan luhur yang melindungi seluruh warga, serta mengarahkan perbaikan bangsa melalui jalur konstitusional damai',
      'Menyampaikan pandangan pribadi secara santun bahwa persatuan dan jalur damai jauh lebih baik',
      'Mengajak mengakhiri perdebatan apabila pihak tersebut mulai bersikap agresif',
      'Diam saja dan mengangguk agar terlihat sopan',
      'Ikut membenarkan bahwa kekerasan kadang perlu dilakukan untuk perubahan cepat'
    ],
    explanation: 'Keteguhan membela ideologi negara dilakukan secara persuasif, rasional, dan menolak segala pembenaran kekerasan.',
    reference_source: 'Materi TKP Anti Radikalisme.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'easy',
    question_text: 'Prinsip "Bhinneka Tunggal Ika" menjadi penangkal utama paham radikalisme karena mengajarkan bahwa …',
    choices: [
      'Perbedaan suku, agama, ras, dan pendapat adalah kekayaan bangsa yang harus dirawat dalam persatuan, bukan alasan untuk memusuhi atau menyingkirkan pihak lain',
      'Seluruh warga negara wajib menyamakan pakaian dan adat istiadat di seluruh daerah',
      'Kelompok mayoritas memiliki hak menentukan boleh tidaknya minoritas tinggal di suatu daerah',
      'Persatuan hanya bisa tercapai bila tidak ada perbedaan pandangan sama sekali',
      'Setiap suku sebaiknya hidup terpisah di wilayahnya masing-masing'
    ],
    explanation: 'Paham radikal bersifat eksklusif dan hitam-putih, sedangkan Bhinneka Tunggal Ika menumbuhkan inklusivitas dan persaudaraan kebangsaan.',
    reference_source: 'Empat Konsensus Kebangsaan.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'hard',
    question_text: 'Anda mendapati situs web palsu meniru tampilan instansi pemerintah yang menyebarkan manifesto ekstremis dan ajakan boikot hukum negara. Langkah paling tepat adalah …',
    choices: [
      'Mendokumentasikan tautan serta bukti tangkapan layar secara aman, segera melaporkannya kepada tim keamanan siber instansi, Kemkomdigi, dan aparat berwenang agar segera diblokir dan diklarifikasi ke publik',
      'Melaporkan alamat situs tersebut kepada pengelola situs resmi instansi Anda',
      'Mengingatkan rekan kerja agar tidak tertipu atau menyebarkan tautan palsu tersebut',
      'Membagikan tautan situs palsu itu ke grup besar agar banyak orang ikut membaca',
      'Membiarkannya saja karena mengira bukan tanggung jawab instansi Anda'
    ],
    explanation: 'Penanganan cepat terhadap pencatutan identitas pemerintah untuk propaganda ekstremis melindungi wibawa negara dan keamanan masyarakat.',
    reference_source: 'Keamanan Siber & Anti Radikalisme.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'medium',
    question_text: 'Dalam komunitas hobi di luar kantor, salah satu anggota baru selalu memaksa semua anggota setuju bahwa kelompok di luar komunitasnya adalah musuh yang harus dijauhi. Sikap Anda adalah …',
    choices: [
      'Menegaskan nilai keterbukaan komunitas secara santun, mengajak anggota tetap menghormati perbedaan pergaulan, dan menjaga jarak sehat jika perilaku intoleran terus berlanjut',
      'Mengajak obrolan santai bahwa berteman dengan beragam kalangan justru memperluas wawasan',
      'Berinteraksi sewajarnya hanya seputar topik hobi tanpa mengikuti doktrinnya',
      'Mengurangi pergaulan dengan teman luar komunitas agar tidak dimarahi anggota tersebut',
      'Ikut memusuhi siapa pun yang tidak sepaham dengan anggota baru itu'
    ],
    explanation: 'Mentalitas eksklusif ("kami versus mereka") merupakan benih radikalisme yang harus diimbangi dengan sikap inklusif dan terbuka.',
    reference_source: 'Materi TKP Anti Radikalisme.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'medium',
    question_text: 'Seorang peserta seleksi di ruang tunggu melontarkan pernyataan bahwa ia mau menjadi ASN hanya untuk mengubah aturan negara dari dalam agar sesuai ideologi kelompok ekstremnya. Sebagai panitia yang mendengar langsung, Anda …',
    choices: [
      'Mencatat keterangan secara objektif beserta konteksnya dan melaporkannya melalui jalur resmi kepada pimpinan panitia seleksi sesuai mekanisme pengawasan integritas ASN',
      'Menyampaikan pernyataan itu kepada koordinator pengawas ruang untuk menjadi perhatian',
      'Mengingatkan secara tenang bahwa setiap calon ASN wajib setia pada Pancasila dan UUD 1945',
      'Mengabaikannya karena merasa ucapan tersebut mungkin hanya candaan',
      'Mendukung niatnya karena menganggap semua ideologi boleh masuk birokrasi'
    ],
    explanation: 'Seleksi ASN menjunjung syarat kesetiaan kepada Pancasila dan NKRI; pelaporan faktual lewat jalur resmi menjaga keamanan institusi.',
    reference_source: 'PermenPANRB No. 6 Tahun 2024 tentang Pengadaan Pegawai ASN.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'easy',
    question_text: 'Sikap menghormati pemeluk agama lain yang sedang menjalankan ibadah di dekat tempat kerja tanpa mengganggu atau mengejek merupakan wujud …',
    choices: [
      'Toleransi beragama yang memperkuat kerukunan dan mencegah munculnya bibit intoleransi',
      'Sikap acuh tak acuh karena merasa agama orang lain bukan urusan kita',
      'Upaya mencampuradukkan seluruh tata cara ibadah antaragama',
      'Kelemahan iman karena terlalu sering berteman dengan orang berbeda agama',
      'Kewajiban yang hanya berlaku bila sedang diawasi pimpinan kantor'
    ],
    explanation: 'Toleransi berarti menghormati kebebasan beragama orang lain tanpa mengganggu maupun memaksakan keyakinan.',
    reference_source: 'UUD NRI 1945 Pasal 29 ayat (2).'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'hard',
    question_text: 'Ketika rekan kerja menyebarkan potongan video ceramah yang telah dipelintir konteksnya sehingga memicu amarah terhadap etnis tertentu, tindakan Anda adalah …',
    choices: [
      'Mencari video atau sumber asli yang utuh terlebih dahulu, membagikan klarifikasi faktual secara tenang di grup yang sama, serta mengingatkan bahaya provokasi potongan video di luar konteks',
      'Mengingatkan rekan tersebut agar mengecek keutuhan video sebelum membagikannya lagi',
      'Menahan diri tidak meneruskan video tersebut dan meminta admin grup menjaga etika diskusi',
      'Langsung ikut marah dan menyebarkan potongan video itu ke grup lain',
      'Membuat narasi balas dendam serupa terhadap etnis lain'
    ],
    explanation: 'Verifikasi konteks (tabayyun/cek fakta) mematahkan strategi propaganda disinformasi yang kerap memicu radikalisasi dan konflik sosial.',
    reference_source: 'Literasi Digital & Anti Radikalisme.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'medium',
    question_text: 'Salah satu tanda awal proses radikalisasi yang penting dikenali masyarakat adalah …',
    choices: [
      'Menyempitnya pandangan menjadi serba hitam-putih, intoleransi terhadap perbedaan, serta kecenderungan menganggap pihak di luar kelompoknya salah dan halal disakiti',
      'Aktif mengikuti organisasi kemasyarakatan resmi yang terdaftar di pemerintah',
      'Rajin membaca berita politik nasional untuk memahami isu publik',
      'Menyampaikan pendapat berbeda secara sopan dalam forum diskusi warga',
      'Menjaga tradisi lokal daerah asal sembari menghormati budaya lain'
    ],
    explanation: 'Memahami ciri awal (intoleransi, eksklusivitas ekstrem, klaim kebenaran tunggal disertai kekerasan) memungkinkan pencegahan dini sebelum terjadi tindakan melawan hukum.',
    reference_source: 'BNPT RI – Kenali Ciri Radikalisme.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'medium',
    question_text: 'Instansi Anda membentuk tim kerja pencegahan intoleransi dan penguatan wawasan kebangsaan di lingkungan kantor. Bagaimana partisipasi Anda?',
    choices: [
      'Aktif berkontribusi merancang kegiatan dialog lintas budaya, sosialisasi moderasi yang membumi, dan menjadi teladan keseharian dalam menjaga persatuan di kantor',
      'Hadir aktif dan mendukung setiap program penguatan kebangsaan yang diselenggarakan tim',
      'Membagikan poster dan materi resmi dari tim ke grup kerja masing-masing',
      'Menganggap kegiatan tersebut hanya formalitas yang tidak terlalu penting',
      'Menolak hadir karena merasa wawasan kebangsaan tidak relevan dengan pekerjaan teknis'
    ],
    explanation: 'Partisipasi aktif membangun budaya kerja inklusif menutup ruang tumbuh kembang paham radikal di lingkungan birokrasi.',
    reference_source: 'SKB 11 Menteri tentang Penanganan Radikalisme ASN.'
  },
  {
    subcategory: 'Anti Radikalisme',
    difficulty: 'easy',
    question_text: 'Apa yang dimaksud dengan sikap "main hakim sendiri" dalam menyikapi perbedaan pandangan atau dugaan pelanggaran sosial?',
    choices: [
      'Tindakan kekerasan atau penghukuman sepihak di luar hukum yang justru merusak ketertiban dan bertentangan dengan prinsip negara hukum Indonesia',
      'Upaya melaporkan dugaan pelanggaran kepada polisi melalui prosedur resmi',
      'Langkah mediasi damai dengan pendampingan tokoh masyarakat',
      'Bentuk bela negara yang dibenarkan bagi seluruh warga tanpa aturan',
      'Cara paling cepat dan adil untuk menyelesaikan setiap konflik warga'
    ],
    explanation: 'Sebagai negara hukum (Pasal 1 ayat 3 UUD 1945), setiap pelanggaran wajib diselesaikan melalui mekanisme hukum resmi, bukan kekerasan sepihak.',
    reference_source: 'UUD NRI 1945 Pasal 1 ayat (3); Anti Radikalisme.'
  }
];
