import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'public/database');
const tableNames = [
  'users', 'password_reset_tokens', 'sessions', 'cache', 'cache_locks', 'jobs', 'job_batches', 'failed_jobs',
  'roles', 'permissions', 'permission_role', 'exam_configurations', 'exam_categories', 'user_profiles',
  'question_categories', 'questions', 'question_options', 'question_media', 'question_reviews',
  'exam_schedules', 'exam_sessions', 'exam_attempts', 'exam_attempt_questions', 'exam_answers', 'exam_bookmarks',
  'exam_results', 'exam_result_details', 'audit_logs', 'learning_categories', 'learning_topics', 'legal_references',
  'learning_materials', 'learning_keywords', 'memory_techniques', 'learning_examples', 'learning_comparisons',
  'learning_questions', 'learning_question_options', 'learning_flashcards', 'learning_material_question',
  'learning_material_relations', 'learning_progress', 'learning_reviews', 'learning_sessions', 'learning_bookmarks',
  'learning_content_versions', 'ai_learning_generations'
];
const tables = Object.fromEntries(tableNames.map((name) => [name, []]));
const roles = [
  { id: 'role-admin', name: 'admin', display_name: 'Administrator' },
  { id: 'role-reviewer', name: 'reviewer', display_name: 'Reviewer' },
  { id: 'role-participant', name: 'participant', display_name: 'Peserta' }
];
const demoUsers = [
  { id: 'demo-admin', name: 'Admin Demo', email: 'admin@cat.local', role_id: 'role-admin', role: 'admin', is_active: true, is_demo: true },
  { id: 'demo-reviewer', name: 'Reviewer Demo', email: 'reviewer@cat.local', role_id: 'role-reviewer', role: 'reviewer', is_active: true, is_demo: true },
  { id: 'demo-participant', name: 'Peserta Demo', email: 'peserta@cat.local', role_id: 'role-participant', role: 'participant', is_active: true, is_demo: true }
];
tables.roles = roles;
tables.users = demoUsers;
tables.permissions = [
  { id: 'permission-review', name: 'question.review', display_name: 'Review soal' },
  { id: 'permission-manage', name: 'content.manage', display_name: 'Kelola data demo' }
];
tables.permission_role = [
  { id: 'pr-reviewer', role_id: 'role-reviewer', permission_id: 'permission-review' },
  { id: 'pr-admin', role_id: 'role-admin', permission_id: 'permission-manage' }
];
tables.user_profiles = demoUsers.map((user) => ({
  id: `profile-${user.id}`, user_id: user.id, exam_category: 'umum',
  phone: '', nik: '', education_level: 'S1', target_formation: '', is_visually_impaired: false
}));
tables.exam_configurations = [{
  id: 'config-2026-demo', version_code: 'DEMO-SKD-2026', title: 'Simulasi SKD CPNS 2026',
  regulation_reference: 'Konfigurasi demonstrasi; periksa peraturan resmi terbaru',
  twk_count: 30, tiu_count: 35, tkp_count: 45, total_questions: 110, max_score: 550,
  default_duration_minutes: 100, disability_blind_duration_minutes: 130, is_active: true
}];
tables.exam_categories = [
  { id: 'cat-umum', code: 'umum', name: 'Kebutuhan Umum', min_twk: 65, min_tiu: 80, min_tkp: 166, min_cumulative: null, duration_minutes: 100, is_active: true },
  { id: 'cat-cum-laude', code: 'cum_laude', name: 'Lulusan Terbaik (Cum Laude)', min_twk: null, min_tiu: 85, min_tkp: null, min_cumulative: 311, duration_minutes: 100, is_active: true },
  { id: 'cat-diaspora', code: 'diaspora', name: 'Diaspora', min_twk: null, min_tiu: 85, min_tkp: null, min_cumulative: 311, duration_minutes: 100, is_active: true },
  { id: 'cat-disabilitas', code: 'disabilitas', name: 'Penyandang Disabilitas', min_twk: null, min_tiu: 60, min_tkp: null, min_cumulative: 286, duration_minutes: 100, is_active: true },
  { id: 'cat-netra', code: 'disabilitas_netra', name: 'Disabilitas Sensorik Netra', min_twk: null, min_tiu: 60, min_tkp: null, min_cumulative: 286, duration_minutes: 130, is_active: true },
  { id: 'cat-papua', code: 'putra_papua', name: 'Putra/Putri Papua', min_twk: null, min_tiu: 60, min_tkp: null, min_cumulative: 286, duration_minutes: 100, is_active: true },
  { id: 'cat-atlet', code: 'olahragawan', name: 'Olahragawan Berprestasi', min_twk: null, min_tiu: null, min_tkp: null, min_cumulative: null, duration_minutes: 100, is_active: true }
];
tables.question_categories = [
  ...['TWK', 'TIU', 'TKP'].map((type, idx) => ({ id: `qcat-${type}`, code: type, name: type, type: 'main', parent_id: null, is_active: true, sort_order: idx + 1 })),
  ...[
    ['Nasionalisme', 'TWK'], ['Integritas', 'TWK'], ['Pilar Negara', 'TWK'], ['UUD 1945', 'TWK'],
    ['Analogi', 'TIU'], ['Deret Angka', 'TIU'], ['Berhitung', 'TIU'], ['Penalaran', 'TIU'],
    ['Pelayanan Publik', 'TKP'], ['Profesionalisme', 'TKP'], ['Jejaring Kerja', 'TKP'], ['Sosial Budaya', 'TKP']
  ].map(([name, type], idx) => ({ id: `qsub-${idx + 1}`, code: `${type}-${idx + 1}`, name, type: 'subcategory', parent_id: `qcat-${type}`, is_active: true }))
];

const twkThemes = [
  ['Pancasila', 'Dalam rapat warga, keputusan bersama tetap menghormati perbedaan. Sikap ini paling mencerminkan nilai …', ['Persatuan dalam keberagaman', 'Kepentingan pribadi', 'Pemaksaan pendapat', 'Pengutamaan kelompok sendiri', 'Penghindaran musyawarah'], 0, 'Menghargai perbedaan dan menjaga persatuan sejalan dengan nilai kebangsaan.'],
  ['UUD 1945', 'Pelayanan publik yang setara tanpa membedakan latar belakang warga mencerminkan prinsip …', ['Persamaan kedudukan warga', 'Pembatasan hak tanpa dasar', 'Diskriminasi administratif', 'Pelayanan berdasarkan kedekatan', 'Pengabaian kewajiban negara'], 0, 'Hak warga dan pelayanan publik harus dijalankan secara adil sesuai hukum.'],
  ['Integritas', 'Seorang ASN menemukan kesalahan pada laporan yang telah ia kirim. Tindakan paling berintegritas adalah …', ['Mengakui dan segera memperbaiki kesalahan', 'Menyembunyikan laporan', 'Menyalahkan rekan', 'Menghapus bukti', 'Menunggu sampai diketahui orang lain'], 0, 'Integritas menuntut kejujuran, tanggung jawab, dan koreksi terbuka.'],
  ['Nasionalisme', 'Ketika menerima tugas lintas daerah, aparatur sebaiknya …', ['Memberikan layanan setara kepada seluruh warga', 'Mendahulukan warga dari daerah asalnya', 'Menolak warga dari daerah lain', 'Mengutamakan kepentingan kelompok', 'Mengabaikan standar layanan'], 0, 'Nasionalisme dalam pelayanan publik mengutamakan kepentingan bangsa dan kesetaraan warga.'],
  ['Bela Negara', 'Partisipasi warga dalam menjaga ketertiban lingkungan merupakan contoh …', ['Kontribusi bela negara sesuai peran warga', 'Pengambilalihan tugas pengadilan', 'Pembatasan hak orang lain', 'Pemisahan diri dari masyarakat', 'Pengabaian tanggung jawab sosial'], 0, 'Bela negara dilakukan sesuai kapasitas dan ketentuan hukum.']
];
const tiuTopics = ['Analogi', 'Deret Angka', 'Berhitung', 'Penalaran'];
const tkpSituations = [
  'Seorang warga datang dengan berkas yang belum lengkap menjelang batas waktu layanan.',
  'Tim Anda harus menyelesaikan pekerjaan mendesak sementara dua anggota berbeda pendapat.',
  'Anda menemukan informasi keliru beredar di grup kerja dan berpotensi membingungkan publik.',
  'Warga penyandang disabilitas memerlukan bantuan akses untuk memperoleh layanan.',
  'Rekan meminta Anda melewati prosedur agar proses terlihat lebih cepat.'
];
const tkpChoices = [
  ['Mendengarkan kebutuhan, menjelaskan aturan, lalu membantu langkah yang sah', 'Menjelaskan kekurangan dengan sopan dan menawarkan kanal tindak lanjut', 'Meminta rekan membantu sambil menjaga urutan layanan', 'Menolak tanpa penjelasan agar antrean cepat', 'Mengabaikan dan melanjutkan pekerjaan lain'],
  ['Menyepakati prioritas berbasis data dan membagi tindak lanjut bersama', 'Mengajak tim berdiskusi singkat dan mencatat keputusan', 'Meminta atasan menetapkan prioritas', 'Memilih cara sendiri tanpa memberi kabar', 'Menunda seluruh pekerjaan'],
  ['Memeriksa sumber resmi lalu membagikan klarifikasi yang terverifikasi', 'Menghubungi pengirim dan meminta koreksi dengan bukti', 'Menyimpan tautan untuk dilaporkan ke penanggung jawab', 'Meneruskan agar orang lain menilai', 'Membalas dengan informasi yang belum dicek']
];
const questions = [];
const questionOptions = [];
for (let index = 0; index < 30; index += 1) {
  const [subcategory, questionText, choices, correct, explanation] = twkThemes[index % twkThemes.length];
  const id = `twk-${String(index + 1).padStart(3, '0')}`;
  const options = choices.map((text, optionIndex) => ({
    id: `${id}-${String.fromCharCode(65 + optionIndex)}`, label: String.fromCharCode(65 + optionIndex),
    text, score_weight: optionIndex === correct ? 5 : 0, is_correct: optionIndex === correct
  }));
  questions.push({ id, question_code: `TWK-${String(index + 1).padStart(3, '0')}`, category: 'TWK', subcategory, difficulty: index % 3 === 0 ? 'easy' : 'medium', question_type: 'multiple_choice', question_text: `${questionText} (latihan ${index + 1})`, options, explanation, reference_source: 'Materi edukasi demonstrasi; verifikasi peraturan resmi.', status: 'published' });
  questionOptions.push(...options.map((option) => ({ id: option.id, question_id: id, ...option })));
}
for (let index = 0; index < 35; index += 1) {
  const id = `tiu-${String(index + 1).padStart(3, '0')}`;
  const start = 2 + (index % 9);
  const step = 2 + (index % 7);
  const answer = start + step * 4;
  const labels = [answer, answer + 2, answer - 2, answer + 4, answer - 4];
  const options = labels.map((value, optionIndex) => ({
    id: `${id}-${String.fromCharCode(65 + optionIndex)}`, label: String.fromCharCode(65 + optionIndex),
    text: String(value), score_weight: optionIndex === 0 ? 5 : 0, is_correct: optionIndex === 0
  }));
  questions.push({ id, question_code: `TIU-${String(index + 1).padStart(3, '0')}`, category: 'TIU', subcategory: tiuTopics[index % tiuTopics.length], difficulty: index % 3 === 0 ? 'easy' : 'medium', question_type: 'multiple_choice', question_text: `Tentukan angka berikutnya: ${start}, ${start + step}, ${start + 2 * step}, ${start + 3 * step}, …`, options, explanation: `Pola bertambah ${step}; suku berikutnya adalah ${answer}.`, reference_source: 'Latihan numerik demonstrasi.', status: 'published' });
  questionOptions.push(...options.map((option) => ({ id: option.id, question_id: id, ...option })));
}
for (let index = 0; index < 45; index += 1) {
  const id = `tkp-${String(index + 1).padStart(3, '0')}`;
  const choices = tkpChoices[index % tkpChoices.length].map((text, optionIndex) => ({
    id: `${id}-${String.fromCharCode(65 + optionIndex)}`, label: String.fromCharCode(65 + optionIndex),
    text, score_weight: 5 - optionIndex, is_correct: false
  }));
  questions.push({ id, question_code: `TKP-${String(index + 1).padStart(3, '0')}`, category: 'TKP', subcategory: ['Pelayanan Publik', 'Profesionalisme', 'Jejaring Kerja', 'Sosial Budaya'][index % 4], difficulty: 'medium', question_type: 'situational_judgment', question_text: tkpSituations[index % tkpSituations.length], options: choices, explanation: 'Nilai pilihan merepresentasikan kualitas respons pada latihan ini; pertimbangkan empati, integritas, kolaborasi, dan prosedur.', reference_source: 'Latihan situasional demonstrasi.', status: 'published' });
  questionOptions.push(...choices.map((option) => ({ id: option.id, question_id: id, ...option })));
}
tables.questions = questions;
tables.question_options = questionOptions;
tables.learning_categories = [
  { id: 'learn-cat-civic', code: 'TWK', name: 'Wawasan Kebangsaan', slug: 'wawasan-kebangsaan', is_active: true, sort_order: 1 },
  { id: 'learn-cat-values', code: 'ASN', name: 'Nilai dan Pelayanan ASN', slug: 'nilai-pelayanan-asn', is_active: true, sort_order: 2 }
];
tables.learning_topics = [
  { id: 'topic-pancasila', learning_category_id: 'learn-cat-civic', code: 'PANCASILA', title: 'Nilai Pancasila', slug: 'nilai-pancasila', is_active: true },
  { id: 'topic-service', learning_category_id: 'learn-cat-values', code: 'PELAYANAN', title: 'Pelayanan Publik', slug: 'pelayanan-publik', is_active: true }
];
tables.legal_references = [
  { id: 'reference-demo', document_code: 'DEMO-REFERENCE', document_name: 'Rujukan belajar demonstrasi', official_text: 'Ringkasan ini adalah placeholder edukasi dan bukan kutipan hukum resmi.', is_verified: false }
];
tables.learning_materials = [
  { id: 'material-pancasila', learning_category_id: 'learn-cat-civic', learning_topic_id: 'topic-pancasila', legal_reference_id: 'reference-demo', material_code: 'SL-PANCASILA', slug: 'nilai-pancasila', title: 'Mengenali nilai Pancasila dalam layanan', difficulty: 'easy', simple_explanation: 'Gunakan nilai kemanusiaan, musyawarah, persatuan, dan keadilan sebagai lensa saat menilai situasi.', exam_relevance: 'Latihan memahami nilai kebangsaan.', quick_review: 'Persatuan • musyawarah • keadilan • kemanusiaan', status: 'published', is_often_confused: false, is_hard_to_memorize: false, version: 1 },
  { id: 'material-integrity', learning_category_id: 'learn-cat-values', learning_topic_id: 'topic-service', legal_reference_id: 'reference-demo', material_code: 'SL-INTEGRITY', slug: 'integritas-asn', title: 'Integritas dalam pekerjaan ASN', difficulty: 'medium', simple_explanation: 'Konsisten antara nilai, ucapan, dan tindakan; jujur atas kesalahan serta menjaga amanah.', exam_relevance: 'Latihan pengambilan keputusan dan etika kerja.', quick_review: 'Jujur • bertanggung jawab • konsisten', status: 'published', is_often_confused: true, is_hard_to_memorize: false, version: 1 },
  { id: 'material-service', learning_category_id: 'learn-cat-values', learning_topic_id: 'topic-service', legal_reference_id: 'reference-demo', material_code: 'SL-SERVICE', slug: 'pelayanan-publik', title: 'Layanan publik yang inklusif', difficulty: 'easy', simple_explanation: 'Dengarkan kebutuhan, jelaskan prosedur, jaga kesetaraan akses, dan tindak lanjuti dengan jelas.', exam_relevance: 'Latihan menilai kualitas layanan.', quick_review: 'Dengar • jelaskan • bantu • tindak lanjuti', status: 'published', is_often_confused: false, is_hard_to_memorize: false, version: 1 }
];
tables.learning_keywords = [
  { id: 'keyword-one', learning_material_id: 'material-pancasila', keyword: 'musyawarah', keyword_type: 'primary', meaning: 'Mencari keputusan bersama dengan menghormati pendapat.' },
  { id: 'keyword-two', learning_material_id: 'material-integrity', keyword: 'akuntabilitas', keyword_type: 'primary', meaning: 'Kesediaan menjelaskan dan mempertanggungjawabkan tindakan.' }
];
tables.memory_techniques = [
  { id: 'memory-one', learning_material_id: 'material-service', method: 'mnemonic', title: 'Dengar–Jelas–Bantu', content: 'Tiga langkah ringkas untuk mengingat respons layanan yang empatik.' }
];
tables.learning_examples = [
  { id: 'example-one', learning_material_id: 'material-service', title: 'Kebutuhan akses', case_description: 'Warga membutuhkan bantuan memahami alur layanan.', application_note: 'Tanyakan kebutuhannya, jelaskan opsi, dan dampingi tanpa mengambil alih.' }
];
tables.learning_comparisons = [
  { id: 'comparison-one', primary_material_id: 'material-pancasila', compared_material_id: 'material-integrity', comparison_title: 'Nilai bersama dan integritas', theme: 'Etika', key_differences: 'Nilai kebangsaan memberi arah; integritas menjaga konsistensi tindakan.', confusion_alert: 'Jangan samakan kepatuhan buta dengan tanggung jawab.' }
];
tables.learning_flashcards = [
  { id: 'flashcard-one', learning_material_id: 'material-integrity', front: 'Apa tanda integritas saat membuat kesalahan?', back: 'Mengakui, memperbaiki, dan mempertanggungjawabkan dampaknya.' }
];
tables.exam_schedules = [{ id: 'schedule-demo', title: 'Latihan Mandiri SKD 2026', description: 'Sesi lokal terbuka untuk demonstrasi CAT.', is_active: true }];
tables.exam_sessions = [{ id: 'session-demo', exam_schedule_id: 'schedule-demo', session_code: 'DEMO-OPEN', title: 'Sesi terbuka (demo)', status: 'open' }];

const seed = { schemaVersion: 1, seedVersion: '2026.1', generatedAt: '2026-01-01T00:00:00.000Z', tables };
await mkdir(output, { recursive: true });
await writeFile(resolve(output, 'seed.json'), `${JSON.stringify(seed, null, 2)}\n`);
const manifest = { schemaVersion: seed.schemaVersion, seedVersion: seed.seedVersion, tables: tableNames, dataset: 'Synthetic local demonstration data; not official BKN content.' };
await writeFile(resolve(output, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
await Promise.all(tableNames.map((name) => writeFile(resolve(output, `${name}.json`), `${JSON.stringify(tables[name], null, 2)}\n`)));
console.log(`Generated ${tableNames.length} table JSON files, including ${questions.length} synthetic demo questions.`);
