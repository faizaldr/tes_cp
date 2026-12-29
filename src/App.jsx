import { createContext, lazy, Suspense, useContext, useEffect, useState } from 'react';
import { HashRouter, Link, Navigate, NavLink, Outlet, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import {
  Activity, ArrowDownToLine, ArrowLeft, ArrowRight, Award, BookOpen, Bookmark, Check, ChevronDown, CircleHelp,
  Clock3, Database, FileQuestion, GraduationCap, LogOut, Menu, Plus, Search, ShieldCheck,
  Sparkles, Target, TimerReset, Users, X
} from 'lucide-react';
import {
  create, downloadJson, exportDatabase, getDatabase, importDatabase, initializeDatabase,
  remove, resetDatabase, update
} from './services/databaseService.js';
import { currentUser, login, logout, register } from './services/authService.js';
import { finishAttempt, remainingSeconds, saveAnswer, startAttempt, toggleBookmark } from './services/examService.js';

const AppContext = createContext(null);
const ResponsiveScoreChart = lazy(() => import('./components/ResponsiveScoreChart.jsx'));
const useApp = () => useContext(AppContext);
const fmt = new Intl.NumberFormat('id-ID');
const dateLabel = (value) => value ? new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
const roleLabel = (role) => ({ participant: 'Peserta', reviewer: 'Reviewer', admin: 'Administrator' })[role] ?? role;

function App() {
  const [db, setDb] = useState(null);
  const [user, setUser] = useState(null);
  const [bootError, setBootError] = useState('');
  const refresh = async () => setDb(await getDatabase());
  useEffect(() => {
    let active = true;
    initializeDatabase().then(async (data) => {
      if (!active) return;
      setDb(data);
      setUser(await currentUser());
    }).catch((error) => active && setBootError(error.message));
    return () => { active = false; };
  }, []);
  if (bootError) {
    return <main className="mx-auto max-w-xl p-8"><h1 className="text-2xl font-bold">Data demo tidak tersedia</h1><p className="mt-2 text-slate-600">{bootError}</p><p className="mt-4 text-sm">Jalankan <code>npm run db:generate</code>, lalu muat ulang aplikasi.</p></main>;
  }
  if (!db) return <div className="grid min-h-screen place-items-center text-slate-600" role="status">Menyiapkan simulasi CAT…</div>;
  return (
    <HashRouter>
      <AppContext.Provider value={{ db, user, setUser, refresh }}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<DashboardRedirect />} />
            <Route path="/participant/dashboard" element={<RoleGate roles={['participant', 'admin']}><ParticipantDashboard /></RoleGate>} />
            <Route path="/participant/profile" element={<RoleGate roles={['participant', 'admin']}><ProfilePage /></RoleGate>} />
            <Route path="/participant/study" element={<RoleGate roles={['participant', 'admin']}><StudyAvailability><StudyPage /></StudyAvailability></RoleGate>} />
            <Route path="/participant/history" element={<RoleGate roles={['participant', 'admin']}><HistoryPage /></RoleGate>} />
            <Route path="/exam/prepare" element={<RoleGate roles={['participant', 'admin']}><ExamPreparePage /></RoleGate>} />
            <Route path="/exam/prepare/:sessionId" element={<RoleGate roles={['participant', 'admin']}><ExamPreparePage /></RoleGate>} />
            <Route path="/exam/:attemptId" element={<RoleGate roles={['participant', 'admin']}><ExamRoute /></RoleGate>} />
            <Route path="/exam/:attemptId/question/:number" element={<RoleGate roles={['participant', 'admin']}><ExamRoute /></RoleGate>} />
            <Route path="/exam/:attemptId/confirm" element={<RoleGate roles={['participant', 'admin']}><ExamConfirmPage /></RoleGate>} />
            <Route path="/results/:resultId" element={<RoleGate roles={['participant', 'admin']}><ResultPage /></RoleGate>} />
            <Route path="/smart-learning" element={<RoleGate roles={['participant', 'admin']}><StudyAvailability><LearningHub /></StudyAvailability></RoleGate>} />
            <Route path="/smart-learning/materials" element={<RoleGate roles={['participant', 'admin']}><StudyAvailability><LearningHub /></StudyAvailability></RoleGate>} />
            <Route path="/smart-learning/materials/:slug" element={<RoleGate roles={['participant', 'admin']}><StudyAvailability><LearningMaterialPage /></StudyAvailability></RoleGate>} />
            <Route path="/smart-learning/keywords" element={<RoleGate roles={['participant', 'admin']}><StudyAvailability><LearningHub /></StudyAvailability></RoleGate>} />
            <Route path="/smart-learning/comparisons" element={<RoleGate roles={['participant', 'admin']}><StudyAvailability><LearningHub /></StudyAvailability></RoleGate>} />
            <Route path="/smart-learning/flashcards" element={<RoleGate roles={['participant', 'admin']}><StudyAvailability><LearningHub /></StudyAvailability></RoleGate>} />
            <Route path="/smart-learning/quick-memo" element={<RoleGate roles={['participant', 'admin']}><StudyAvailability><LearningHub /></StudyAvailability></RoleGate>} />
            <Route path="/smart-learning/difficult-mode" element={<RoleGate roles={['participant', 'admin']}><StudyAvailability><LearningHub /></StudyAvailability></RoleGate>} />
            <Route path="/smart-learning/history" element={<RoleGate roles={['participant', 'admin']}><StudyAvailability><LearningHub /></StudyAvailability></RoleGate>} />
            <Route path="/reviewer/dashboard" element={<RoleGate roles={['reviewer', 'admin']}><ReviewerPage /></RoleGate>} />
            <Route path="/reviewer/questions/:questionId" element={<RoleGate roles={['reviewer', 'admin']}><ReviewerPage /></RoleGate>} />
            <Route path="/admin/dashboard" element={<RoleGate roles={['admin']}><AdminPage section="dashboard" /></RoleGate>} />
            <Route path="/admin/users" element={<RoleGate roles={['admin']}><AdminPage section="users" /></RoleGate>} />
            <Route path="/admin/questions" element={<RoleGate roles={['admin']}><AdminPage section="questions" /></RoleGate>} />
            <Route path="/admin/questions/create" element={<RoleGate roles={['admin']}><AdminPage section="questions" /></RoleGate>} />
            <Route path="/admin/questions/import" element={<RoleGate roles={['admin']}><DataPage /></RoleGate>} />
            <Route path="/admin/smart-learning" element={<RoleGate roles={['admin']}><AdminPage section="learning" /></RoleGate>} />
            <Route path="/admin/smart-learning/create" element={<RoleGate roles={['admin']}><AdminPage section="learning" /></RoleGate>} />
            <Route path="/admin/smart-learning/:materialId/edit" element={<RoleGate roles={['admin']}><AdminPage section="learning" /></RoleGate>} />
            <Route path="/admin/config" element={<RoleGate roles={['admin']}><AdminPage section="config" /></RoleGate>} />
            <Route path="/admin/schedules" element={<RoleGate roles={['admin']}><AdminPage section="schedules" /></RoleGate>} />
            <Route path="/admin/reports" element={<RoleGate roles={['admin']}><AdminPage section="reports" /></RoleGate>} />
            <Route path="/data" element={<DataPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppContext.Provider>
    </HashRouter>
  );
}

function PublicLayout() {
  return <><header className="public-header"><Link to="/" className="brand"><span className="brand-mark">CAT</span><span>CPNS <b>2026</b></span></Link><nav><Link to="/login">Masuk</Link><Link className="nav-cta" to="/register">Buat akun demo</Link></nav></header><main className="public-content"><Outlet /></main><SiteFooter /></>;
}

function ProtectedLayout() {
  const { user, setUser } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  const links = user.role === 'admin'
    ? [['/admin/dashboard', 'Ringkasan'], ['/admin/questions', 'Bank soal'], ['/admin/smart-learning', 'Smart Learning'], ['/admin/config', 'Konfigurasi'], ['/admin/schedules', 'Jadwal'], ['/admin/users', 'Pengguna'], ['/admin/reports', 'Laporan'], ['/data', 'Data demo']]
    : user.role === 'reviewer'
      ? [['/reviewer/dashboard', 'Antrean review'], ['/data', 'Data demo']]
      : [['/participant/dashboard', 'Dashboard'], ['/participant/study', 'Bank soal'], ['/smart-learning', 'Smart Learning'], ['/participant/history', 'Riwayat'], ['/participant/profile', 'Profil'], ['/data', 'Data demo']];
  const signOut = () => { logout(); setUser(null); };
  return <div className="app-shell">
    <header className="app-header">
      <Link to="/dashboard" className="brand"><span className="brand-mark">CAT</span><span>CPNS <b>2026</b></span></Link>
      <button className="mobile-menu" aria-label="Buka navigasi" onClick={() => setMobileOpen((value) => !value)}><Menu size={20} /></button>
      <nav className={`main-nav ${mobileOpen ? 'is-open' : ''}`}>{links.map(([path, label]) => <NavLink key={path} to={path} onClick={() => setMobileOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>)}</nav>
      <div className="user-menu"><div className="user-chip"><span className="avatar">{user.name.slice(0, 1)}</span><span><b>{user.name}</b><small>{roleLabel(user.role)} · demo</small></span></div><button className="icon-btn" onClick={signOut} aria-label="Keluar"><LogOut size={18} /></button></div>
    </header>
    <div className="demo-banner"><ShieldCheck size={15} /> Simulasi lokal saja — autentikasi dan data dapat diubah dari browser; jangan gunakan data pribadi.</div>
    <main className="main-content"><Outlet /></main>
    <SiteFooter />
  </div>;
}

function RoleGate({ roles, children }) {
  const { user } = useApp();
  return roles.includes(user.role) ? children : <AccessDenied />;
}

function StudyAvailability({ children }) {
  const { db, user } = useApp();
  const active = db.tables.exam_attempts.find((attempt) => attempt.user_id === user.id && attempt.status === 'in_progress');
  if (!active) return children;
  return <Card className="notice-box"><Clock3 size={19} /><div><b>Simulasi sedang berlangsung.</b><p>Selesaikan atau lanjutkan sesi aktif sebelum membuka materi belajar.</p><Link className="button secondary" to={`/exam/${active.id}/question/1`}>Lanjutkan simulasi</Link></div></Card>;
}

function PageTitle({ eyebrow, title, description, actions }) {
  return <div className="page-title"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h1>{title}</h1>{description && <p>{description}</p>}</div>{actions && <div className="title-actions">{actions}</div>}</div>;
}

function Card({ children, className = '' }) {
  return <section className={`card ${className}`}>{children}</section>;
}

function Metric({ label, value, note, icon: Icon = Activity, tone = 'blue' }) {
  void Icon; // JSX component names are not recognized by the base ESLint parser.
  return <Card className="metric"><div className={`metric-icon ${tone}`}><Icon size={20} /></div><div><span className="metric-label">{label}</span><strong>{value}</strong>{note && <small>{note}</small>}</div></Card>;
}

function Button({ children, variant = 'primary', className = '', ...props }) {
  return <button className={`button ${variant} ${className}`} {...props}>{children}</button>;
}

function Field({ label, error, children, hint }) {
  return <label className="field"><span>{label}</span>{children}{hint && <small>{hint}</small>}{error && <small className="field-error">{error}</small>}</label>;
}

function DataTable({ columns, data, emptyText = 'Belum ada data.' }) {
  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });
  if (!data.length) return <div className="empty-state"><CircleHelp size={22} /><p>{emptyText}</p></div>;
  return <div className="table-scroll"><table className="data-table"><thead>{table.getHeaderGroups().map((group) => <tr key={group.id}>{group.headers.map((header) => <th key={header.id}>{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}</th>)}</tr>)}</thead><tbody>{table.getRowModel().rows.map((row) => <tr key={row.id}>{row.getVisibleCells().map((cell) => <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>)}</tbody></table></div>;
}

function LandingPage() {
  const { user } = useApp();
  return <div className="landing">
    <section className="hero"><div className="hero-copy"><span className="eyebrow light">PERSIAPAN SKD CPNS 2026</span><h1>Latihan lebih terarah.<br /><em>Hadapi CAT dengan percaya diri.</em></h1><p>Simulasi belajar mandiri untuk memahami pola soal TWK, TIU, dan TKP — lengkap dengan timer, pembahasan, dan pelacakan progres.</p><div className="hero-actions"><Link className="button primary" to={user ? '/dashboard' : '/register'}>{user ? 'Lanjutkan belajar' : 'Mulai simulasi'} <ArrowRight size={17} /></Link><Link className="button outline-light" to="/login">Masuk akun demo</Link></div><small className="independent-note">Platform simulasi independen. Bukan aplikasi resmi BKN.</small></div><div className="hero-card"><div className="hero-card-top"><span className="brand-mark">CAT</span><span className="pill green">LATIHAN MANDIRI</span></div><h2>Simulasi SKD</h2><p>Contoh komposisi latihan</p><div className="progress-row"><span>TWK</span><div><i style={{ width: '28%' }} /></div><b>30 soal</b></div><div className="progress-row"><span>TIU</span><div><i style={{ width: '34%' }} /></div><b>35 soal</b></div><div className="progress-row"><span>TKP</span><div><i style={{ width: '42%' }} /></div><b>45 soal</b></div><div className="hero-timer"><Clock3 size={17} /><span>Durasi standar</span><b>100 menit</b></div></div></section>
    <section className="landing-features"><div><span className="eyebrow">RUANG BELAJAR</span><h2>Satu tempat untuk berlatih dan mengevaluasi diri</h2></div><div className="feature-grid"><Feature icon={Target} title="Simulasi CAT" text="Coba 110 soal acak dari bank 300 soal dengan timer, navigasi, tanda ragu-ragu, dan hasil per bagian." /><Feature icon={BookOpen} title="Bank soal" text="Cari 300 latihan TWK, TIU, dan TKP dengan penjelasan dan pembahasan." /><Feature icon={GraduationCap} title="Smart Learning" text="Ulang materi, gunakan kartu belajar, dan catat progres penguasaan." /></div></section>
    <section className="notice-box"><ShieldCheck size={20} /><div><b>Demo edukasi, bukan layanan resmi</b><p>Data tersimpan hanya di browser ini. Autentikasi dan hasil latihan dapat dimanipulasi dan tidak untuk penggunaan produksi.</p></div></section>
  </div>;
}

function Feature({ icon: Icon, title, text }) {
  void Icon; // JSX component names are not recognized by the base ESLint parser.
  return <Card className="feature-card"><div className="feature-icon"><Icon size={21} /></div><h3>{title}</h3><p>{text}</p></Card>;
}

function LoginPage() {
  const { setUser } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState('');
  const schema = z.object({ email: z.string().email('Masukkan email demo yang valid.'), password: z.string().min(1, 'Kolom ini hanya untuk melewati formulir demo.') });
  const { register: bind, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });
  const onSubmit = async (data) => {
    try { setUser(await login(data.email, data.password)); navigate(location.state?.from || '/dashboard'); }
    catch (exception) { setError(exception.message); }
  };
  const presets = [['peserta@cat.local', 'Peserta'], ['reviewer@cat.local', 'Reviewer'], ['admin@cat.local', 'Admin']];
  return <AuthCard eyebrow="SELAMAT DATANG" title="Masuk ke ruang belajar" description="Gunakan salah satu akun demo yang tersedia. Kata sandi tidak disimpan atau diverifikasi.">
    {error && <div className="alert error" role="alert">{error}</div>}
    <form className="form-stack" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Field label="Email demo" error={errors.email?.message}><input autoComplete="username" placeholder="peserta@cat.local" {...bind('email')} /></Field>
      <Field label="Kata sandi demo" error={errors.password?.message} hint="Isi teks apa saja; autentikasi ini hanya simulasi lokal."><input type="password" autoComplete="current-password" placeholder="Tidak diverifikasi" {...bind('password')} /></Field>
      <Button disabled={isSubmitting}>{isSubmitting ? 'Memproses…' : 'Masuk'}</Button>
    </form>
    <div className="demo-accounts"><b>Akun demonstrasi</b><div>{presets.map(([email, label]) => <button key={email} onClick={() => { document.querySelector('input[autocomplete="username"]').value = email; document.querySelector('input[autocomplete="username"]').dispatchEvent(new Event('input', { bubbles: true })); }} type="button">{label} <small>{email}</small></button>)}</div></div>
    <p className="auth-bottom">Belum ada akun demo? <Link to="/register">Daftar peserta</Link></p>
  </AuthCard>;
}

function AuthCard({ eyebrow, title, description, children }) {
  return <div className="auth-page"><div className="auth-aside"><div className="brand-mark">CAT</div><h2>Persiapan CPNS<br />lebih terstruktur.</h2><p>Belajar sedikit demi sedikit, ukur progres, dan ulangi materi yang perlu diperkuat.</p></div><Card className="auth-card"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p>{children}</Card></div>;
}

function RegisterPage() {
  const { setUser } = useApp();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const schema = z.object({
    name: z.string().min(2, 'Nama harus berisi minimal 2 karakter.'),
    email: z.string().email('Format email tidak valid.'),
    password: z.string().min(8, 'Gunakan minimal 8 karakter pada demo ini.'),
    confirm: z.string(),
    category: z.string()
  }).refine((value) => value.password === value.confirm, { message: 'Konfirmasi kata sandi tidak cocok.', path: ['confirm'] });
  const { register: bind, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { category: 'umum' } });
  const onSubmit = async ({ name, email, password, category }) => {
    try { setUser(await register({ name, email, password, category })); navigate('/participant/dashboard'); }
    catch (exception) { setError(exception.message); }
  };
  return <AuthCard eyebrow="AKUN LOKAL DEMO" title="Buat akun peserta" description="Data profil baru hanya disimpan pada browser yang sedang digunakan.">
    {error && <div className="alert error" role="alert">{error}</div>}
    <form className="form-stack" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Field label="Nama tampilan" error={errors.name?.message}><input {...bind('name')} /></Field>
      <Field label="Email" error={errors.email?.message}><input type="email" autoComplete="email" {...bind('email')} /></Field>
      <Field label="Kategori simulasi"><select {...bind('category')}>{useApp().db.tables.exam_categories.map((category) => <option key={category.id} value={category.code}>{category.name}</option>)}</select></Field>
      <Field label="Kata sandi demo" error={errors.password?.message}><input type="password" {...bind('password')} /></Field>
      <Field label="Ulangi kata sandi" error={errors.confirm?.message}><input type="password" {...bind('confirm')} /></Field>
      <Button disabled={isSubmitting}>Buat akun demo</Button>
    </form><p className="auth-bottom">Sudah punya akun? <Link to="/login">Masuk</Link></p>
  </AuthCard>;
}

function DashboardRedirect() {
  const { user } = useApp();
  const destination = user.role === 'admin' ? '/admin/dashboard' : user.role === 'reviewer' ? '/reviewer/dashboard' : '/participant/dashboard';
  return <Navigate to={destination} replace />;
}

function ParticipantDashboard() {
  const { db, user, refresh } = useApp();
  const profile = db.tables.user_profiles.find((item) => item.user_id === user.id);
  const category = db.tables.exam_categories.find((item) => item.code === profile?.exam_category) ?? db.tables.exam_categories[0];
  const active = db.tables.exam_attempts.find((item) => item.user_id === user.id && item.status === 'in_progress');
  const results = db.tables.exam_results.filter((item) => item.user_id === user.id).slice(-4).reverse();
  const navigate = useNavigate();
  const start = async () => { try { const attempt = await startAttempt(user.id); await refresh(); navigate(`/exam/${attempt.id}/question/1`); } catch (error) { window.alert(error.message); } };
  return <>
    <PageTitle eyebrow="AREA PESERTA" title={`Selamat datang, ${user.name}`} description={`${category?.name ?? 'Kebutuhan Umum'} · ${profile?.is_visually_impaired ? 130 : category?.duration_minutes ?? 100} menit durasi latihan`} actions={<><Link className="button secondary" to="/participant/study"><BookOpen size={16} /> Mode belajar</Link><Link className="button ghost" to="/participant/profile">Ubah profil</Link></>} />
    {active && <div className="alert warning"><Clock3 size={17} /><div><b>Simulasi sedang berlangsung.</b> Timer tersimpan di browser ini. <Link to={`/exam/${active.id}/question/1`}>Lanjutkan ujian</Link></div></div>}
    <div className="metric-grid"><Metric label="Komposisi latihan" value="110 soal" note="30 TWK · 35 TIU · 45 TKP" icon={FileQuestion} /><Metric label="Durasi standar" value={`${profile?.is_visually_impaired ? 130 : category?.duration_minutes ?? 100} menit`} note={profile?.is_visually_impaired ? 'Penyesuaian profil demo aktif' : 'Kategori simulasi 2026'} icon={Clock3} tone="violet" /><Metric label="Skor tertinggi" value={fmt.format(Math.max(0, ...results.map((result) => result.total_score)))} note="Dari hasil lokal tersimpan" icon={Award} tone="amber" /><Metric label="Latihan selesai" value={results.length} note="Tersimpan di browser ini" icon={Activity} tone="green" /></div>
    <div className="dashboard-grid"><Card><div className="card-heading"><div><span className="eyebrow">MULAI BERLATIH</span><h2>Sesi simulasi CAT</h2></div><span className="pill green">TERSEDIA</span></div><p className="muted">Kerjakan seluruh komposisi latihan dengan timer yang berjalan berdasarkan jam perangkat.</p><div className="session-card"><div className="session-icon"><Target size={23} /></div><div><b>Latihan Mandiri SKD CPNS 2026</b><small>30 TWK · 35 TIU · 45 TKP · 100 menit</small></div><Button onClick={start}>{active ? 'Lanjutkan' : 'Mulai simulasi'} <ArrowRight size={16} /></Button></div></Card><Card><div className="card-heading"><h2>Hasil terakhir</h2><Link to="/participant/history">Lihat riwayat <ArrowRight size={15} /></Link></div>{results.length ? <div className="result-list">{results.map((result) => <Link className="result-row" key={result.id} to={`/results/${result.id}`}><div><b>{fmt.format(result.total_score)} poin</b><small>{dateLabel(result.calculated_at)}</small></div><span className={`pill ${result.passing_grade_met ? 'green' : 'red'}`}>{result.passing_grade_met ? 'Memenuhi simulasi' : 'Perlu latihan'}</span></Link>)}</div> : <EmptyState text="Selesaikan simulasi pertama untuk melihat ringkasan hasil." />}</Card></div>
    <Card className="callout"><div className="feature-icon"><Sparkles size={20} /></div><div><b>Belajar dengan ritme yang konsisten</b><p>Materi edukasi dan progres demo tersedia di Smart Learning.</p></div><Link className="button ghost" to="/smart-learning">Buka Smart Learning</Link></Card>
  </>;
}

function EmptyState({ text }) {
  return <div className="empty-state"><CircleHelp size={23} /><p>{text}</p></div>;
}

function ProfilePage() {
  const { db, user, setUser, refresh } = useApp();
  const profile = db.tables.user_profiles.find((item) => item.user_id === user.id) ?? {};
  const [message, setMessage] = useState('');
  const save = async (event) => {
    event.preventDefault();
    const { name, ...data } = Object.fromEntries(new FormData(event.currentTarget).entries());
    const patch = { ...data, is_visually_impaired: data.is_visually_impaired === 'on' };
    const safeName = name.trim();
    if (safeName.length < 2) {
      setMessage('Nama tampilan minimal dua karakter.');
      return;
    }
    await update('users', user.id, { name: safeName });
    setUser({ ...user, name: safeName });
    if (profile.id) await update('user_profiles', profile.id, patch);
    else await create('user_profiles', { ...patch, user_id: user.id });
    await refresh();
    setMessage('Profil demo tersimpan pada browser ini.');
  };
  return <><PageTitle eyebrow="AKUN PESERTA" title="Profil & kategori" description="Perubahan kategori memengaruhi durasi dan ambang batas simulasi." /><Card className="form-card">{message && <div className="alert success">{message}</div>}<form onSubmit={save} className="form-grid">
    <Field label="Nama tampilan"><input name="name" defaultValue={user.name} /></Field>
    <Field label="Pendidikan"><select name="education_level" defaultValue={profile.education_level ?? 'S1'}><option>SMA</option><option>D3</option><option>S1</option><option>S2</option><option>S3</option></select></Field>
    <Field label="Kategori kebutuhan"><select name="exam_category" defaultValue={profile.exam_category ?? 'umum'}>{db.tables.exam_categories.map((item) => <option key={item.id} value={item.code}>{item.name}</option>)}</select></Field>
    <Field label="Target formasi (opsional)"><input name="target_formation" defaultValue={profile.target_formation ?? ''} /></Field>
    <label className="check-field"><input type="checkbox" name="is_visually_impaired" defaultChecked={profile.is_visually_impaired} /> Saya ingin menggunakan simulasi durasi akses netra (130 menit)</label>
    <div className="form-actions"><Button>Simpan profil lokal</Button><span className="muted">Jangan masukkan NIK atau data pribadi nyata.</span></div>
  </form></Card></>;
}

function StudyPage() {
  const { db } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [visibleAnswers, setVisibleAnswers] = useState({});
  const [page, setPage] = useState(1);
  const pageSize = 8;
  const published = db.tables.questions.filter((question) => question.status === 'published');
  const subcategories = [...new Set(published.filter((question) => !category || question.category === category).map((question) => question.subcategory))];
  const questions = published.filter((question) => (!category || question.category === category) && (!subcategory || question.subcategory === subcategory) && (!difficulty || question.difficulty === difficulty) && `${question.question_code} ${question.question_text} ${question.subcategory}`.toLowerCase().includes(query.toLowerCase()));
  const pages = Math.max(1, Math.ceil(questions.length / pageSize));
  const currentPage = Math.min(page, pages);
  const rows = questions.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  return <><PageTitle eyebrow="MODE BELAJAR" title="Bank soal" description={`Latihan variatif ${fmt.format(published.length)} soal TWK, TIU, dan TKP sesuai kisi-kisi SKD CPNS. Bukan bank soal resmi BKN.`} /><Card>
    <div className="filters"><label className="search-field"><Search size={16} /><input placeholder="Cari kata, kode, atau subkategori" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} /></label><select aria-label="Filter kategori" value={category} onChange={(event) => { setCategory(event.target.value); setSubcategory(''); setPage(1); }}><option value="">Semua kategori</option><option>TWK</option><option>TIU</option><option>TKP</option></select><select aria-label="Filter subkategori" value={subcategory} onChange={(event) => { setSubcategory(event.target.value); setPage(1); }}><option value="">Semua materi</option>{subcategories.map((item) => <option key={item} value={item}>{item}</option>)}</select><select aria-label="Filter kesulitan" value={difficulty} onChange={(event) => { setDifficulty(event.target.value); setPage(1); }}><option value="">Semua tingkat</option><option value="easy">Mudah</option><option value="medium">Menengah</option><option value="hard">Sulit</option></select></div>
    <div className="question-stack">{rows.map((question) => <article className="question-card" key={question.id}><div className="question-meta"><span className="pill blue">{question.category}</span><span>{question.question_code}</span><span>{question.subcategory}</span><span className="pill">{question.difficulty === 'easy' ? 'Mudah' : question.difficulty === 'hard' ? 'Sulit' : 'Menengah'}</span></div><h3>{question.question_text}</h3><ol className="option-list">{question.options.map((option) => <li key={option.label}><span>{option.label}</span>{option.text}</li>)}</ol>{visibleAnswers[question.id] && <div className="answer-box"><b>Jawaban terbaik: {question.options.find((item) => item.is_correct || (question.category === 'TKP' && item.score_weight === 5))?.label ?? '—'}</b><p>{question.explanation}</p><small>Rujukan: {question.reference_source}</small></div>}<button className="text-action" onClick={() => setVisibleAnswers((value) => ({ ...value, [question.id]: !value[question.id] }))}>{visibleAnswers[question.id] ? 'Sembunyikan pembahasan' : 'Lihat jawaban & pembahasan'} <ChevronDown size={15} /></button></article>)}</div>
    {rows.length === 0 && <EmptyState text="Tidak ada soal yang sesuai dengan filter." />}
    <div className="pagination"><span>{fmt.format(questions.length)} soal tersedia</span><div><Button variant="ghost" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Sebelumnya</Button><span>Halaman {currentPage} / {pages}</span><Button variant="ghost" disabled={currentPage === pages} onClick={() => setPage(currentPage + 1)}>Berikutnya</Button></div></div>
  </Card></>;
}

function ExamPreparePage() {
  const { db, user, refresh } = useApp();
  const navigate = useNavigate();
  const active = db.tables.exam_attempts.find((attempt) => attempt.user_id === user.id && attempt.status === 'in_progress');
  const profile = db.tables.user_profiles.find((item) => item.user_id === user.id);
  const category = db.tables.exam_categories.find((item) => item.code === profile?.exam_category) ?? db.tables.exam_categories[0];
  const config = db.tables.exam_configurations.find((item) => item.is_active);
  const begin = async () => {
    try { const attempt = await startAttempt(user.id); await refresh(); navigate(`/exam/${attempt.id}/question/1`); }
    catch (error) { window.alert(error.message); }
  };
  return <><PageTitle eyebrow="SIMULASI CAT" title="Persiapan ujian" description="Baca instruksi sebelum memulai. Timer memakai jam perangkat dan dapat dimanipulasi." /><div className="exam-intro-grid"><Card><h2>Komposisi latihan</h2><div className="exam-breakdown"><div><span className="exam-dot twk" /><b>TWK</b><span>30 soal</span><small>Nilai benar × 5</small></div><div><span className="exam-dot tiu" /><b>TIU</b><span>35 soal</span><small>Nilai benar × 5</small></div><div><span className="exam-dot tkp" /><b>TKP</b><span>45 soal</span><small>Bobot pilihan 1–5</small></div></div><div className="notice-box compact"><CircleHelp size={18} /><p>Skor dan ambang batas adalah simulasi lokal untuk latihan, bukan penilaian atau keputusan resmi.</p></div></Card><Card className="prep-card"><span className="eyebrow">KATEGORI PROFIL</span><h2>{category.name}</h2><div className="prep-stat"><Clock3 size={18} /><span>Waktu tersedia</span><b>{profile?.is_visually_impaired || category.code === 'disabilitas_netra' ? 130 : category.duration_minutes || config.default_duration_minutes} menit</b></div><div className="prep-stat"><FileQuestion size={18} /><span>Jumlah soal</span><b>{config.total_questions}</b></div><ul className="check-list"><li><Check size={16} /> Jawaban tersimpan otomatis di browser.</li><li><Check size={16} /> Waktu terus berjalan setelah halaman dimuat ulang.</li><li><Check size={16} /> Selesaikan sebelum waktu habis.</li></ul><Button onClick={begin}>{active ? 'Lanjutkan simulasi' : 'Mulai simulasi'} <ArrowRight size={16} /></Button></Card></div></>;
}

function ExamRoute() {
  const { attemptId, number } = useParams();
  return number ? <ExamPlayer attemptId={attemptId} number={Number(number)} /> : <Navigate to={`/exam/${attemptId}/question/1`} replace />;
}

function ExamPlayer({ attemptId, number }) {
  const { db, refresh } = useApp();
  const navigate = useNavigate();
  const attempt = db.tables.exam_attempts.find((item) => item.id === attemptId);
  const [seconds, setSeconds] = useState(attempt ? remainingSeconds(attempt) : 0);
  const question = attempt?.questions.find((item) => item.number === number);
  useEffect(() => {
    if (!attempt || attempt.status !== 'in_progress') return undefined;
    const timer = window.setInterval(async () => {
      const remain = remainingSeconds(attempt);
      setSeconds(remain);
      if (remain <= 0) {
        window.clearInterval(timer);
        const result = await finishAttempt(attempt.id, { timedOut: true });
        await refresh();
        navigate(`/results/${result.id}`, { replace: true });
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [attempt?.id, attempt?.expires_at, navigate, refresh]);
  if (!attempt) return <NotFoundPage />;
  if (attempt.status !== 'in_progress') return <Navigate to={`/results/${db.tables.exam_results.find((item) => item.attempt_id === attempt.id)?.id}`} replace />;
  if (!question) return <Navigate to={`/exam/${attempt.id}/question/1`} replace />;
  const answeredCount = Object.keys(attempt.answers ?? {}).length;
  const choose = async (label) => { await saveAnswer(attempt.id, number, label); await refresh(); };
  const mark = async () => { await toggleBookmark(attempt.id, number); await refresh(); };
  const time = `${String(Math.floor(seconds / 3600)).padStart(2, '0')}:${String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  const formatCategory = question.category;
  return <div className="exam-layout"><div className="exam-main"><div className="exam-toolbar"><div><span className="eyebrow">SIMULASI BERLANGSUNG</span><h1>{formatCategory} <span>·</span> Soal {number} dari {attempt.questions.length}</h1></div><div className={`timer ${seconds < 300 ? 'urgent' : ''}`} aria-live="polite"><Clock3 size={18} /><span>{time}</span></div></div><div className="exam-progress"><i style={{ width: `${(number / attempt.questions.length) * 100}%` }} /></div><Card className="exam-question"><div className="question-meta"><span className="pill blue">{question.category}</span><span>{question.question_code}</span><span>{question.subcategory}</span></div><h2>{question.question_text}</h2><div className="exam-options">{question.options.map((option) => <button key={option.label} className={attempt.answers?.[String(number)] === option.label ? 'selected' : ''} onClick={() => choose(option.label)}><b>{option.label}</b><span>{option.text}</span>{attempt.answers?.[String(number)] === option.label && <Check size={17} />}</button>)}</div><div className="exam-actions"><Button variant="ghost" onClick={mark}><Bookmark size={16} /> {attempt.bookmarks?.includes(number) ? 'Hapus tanda ragu' : 'Tandai ragu-ragu'}</Button><span>{answeredCount} dijawab · {attempt.bookmarks?.length ?? 0} ditandai</span></div></Card><div className="exam-footer"><Button variant="ghost" disabled={number <= 1} onClick={() => navigate(`/exam/${attempt.id}/question/${number - 1}`)}><ArrowLeft size={16} /> Sebelumnya</Button>{number < attempt.questions.length ? <Button onClick={() => navigate(`/exam/${attempt.id}/question/${number + 1}`)}>Berikutnya <ArrowRight size={16} /></Button> : <Link className="button primary" to={`/exam/${attempt.id}/confirm`}>Tinjau jawaban <ArrowRight size={16} /></Link>}</div></div><aside className="exam-sidebar"><Card><div className="card-heading"><h2>Navigasi soal</h2><span className="pill">{answeredCount}/{attempt.questions.length}</span></div><div className="question-grid">{attempt.questions.map((item) => <button key={item.number} className={`${item.number === number ? 'current' : ''} ${attempt.answers?.[String(item.number)] ? 'answered' : ''} ${attempt.bookmarks?.includes(item.number) ? 'bookmarked' : ''}`} aria-label={`Soal ${item.number}`} onClick={() => navigate(`/exam/${attempt.id}/question/${item.number}`)}>{item.number}</button>)}</div><div className="legend"><span><i className="current" /> Sedang dibuka</span><span><i className="answered" /> Dijawab</span><span><i className="bookmarked" /> Ragu-ragu</span></div><Link className="finish-link" to={`/exam/${attempt.id}/confirm`}>Selesaikan simulasi</Link></Card><div className="notice-box compact"><TimerReset size={17} /><p>Jangan tutup tab jika ingin menghindari gangguan timer lokal.</p></div></aside></div>;
}

function ExamConfirmPage() {
  const { attemptId } = useParams();
  const { db, refresh } = useApp();
  const navigate = useNavigate();
  const attempt = db.tables.exam_attempts.find((item) => item.id === attemptId);
  if (!attempt) return <NotFoundPage />;
  const answered = Object.keys(attempt.answers ?? {}).length;
  const unanswered = attempt.questions.length - answered;
  const complete = async () => {
    if (!window.confirm(`Selesaikan simulasi? ${unanswered} soal belum dijawab.`)) return;
    const result = await finishAttempt(attempt.id);
    await refresh();
    navigate(`/results/${result.id}`);
  };
  return <><PageTitle eyebrow="TINJAU JAWABAN" title="Konfirmasi penyelesaian" description="Setelah selesai, jawaban dikunci pada data lokal ini." /><Card className="confirm-card"><div className="confirm-stats"><Metric label="Sudah dijawab" value={answered} icon={Check} tone="green" /><Metric label="Belum dijawab" value={unanswered} icon={CircleHelp} tone="amber" /><Metric label="Ditandai ragu" value={attempt.bookmarks?.length ?? 0} icon={Bookmark} tone="violet" /></div><div className="form-actions"><Link className="button ghost" to={`/exam/${attempt.id}/question/1`}><ArrowLeft size={16} /> Kembali ke soal</Link><Button onClick={complete}>Selesaikan & hitung hasil</Button></div></Card></>;
}

function ResultPage() {
  const { resultId } = useParams();
  const { db, user } = useApp();
  const result = db.tables.exam_results.find((item) => item.id === resultId);
  if (!result || (result.user_id !== user.id && user.role !== 'admin')) return <NotFoundPage />;
  const details = db.tables.exam_result_details.filter((item) => item.result_id === result.id);
  const attempt = db.tables.exam_attempts.find((item) => item.id === result.attempt_id);
  const chartData = [{ name: 'TWK', nilai: result.twk }, { name: 'TIU', nilai: result.tiu }, { name: 'TKP', nilai: result.tkp }];
  return <><PageTitle eyebrow="HASIL SIMULASI LOKAL" title="Ringkasan hasil" description={`Dihitung ${dateLabel(result.calculated_at)} · ${result.total_questions} soal`} actions={<Link className="button ghost" to="/participant/history"><ArrowLeft size={16} /> Riwayat</Link>} /><div className="result-summary"><Card className="score-total"><span className="eyebrow">SKOR SIMULASI</span><strong>{fmt.format(result.total_score)}</strong><span className={`pill ${result.passing_grade_met ? 'green' : 'red'}`}>{result.passing_status_label}</span><p>{result.evaluation_notes}</p></Card><Card><div className="card-heading"><h2>Nilai per komponen</h2></div><div className="chart-wrap"><Suspense fallback={<div className="empty-state" role="status">Memuat grafik…</div>}><ResponsiveScoreChart data={chartData} /></Suspense></div></Card></div><div className="metric-grid"><Metric label="TWK" value={fmt.format(result.twk)} note="Benar × 5 poin" icon={Award} /><Metric label="TIU" value={fmt.format(result.tiu)} note="Benar × 5 poin" icon={Target} tone="violet" /><Metric label="TKP" value={fmt.format(result.tkp)} note="Bobot pilihan 1–5" icon={Activity} tone="green" /><Metric label="Terjawab" value={`${result.answered_count}/${result.total_questions}`} note={`${result.unanswered_count} belum dijawab`} icon={FileQuestion} tone="amber" /></div><Card><div className="card-heading"><h2>Rincian topik</h2></div><DataTable columns={[{ accessorKey: 'category', header: 'Bagian' }, { accessorKey: 'subcategory', header: 'Topik' }, { accessorKey: 'answered_count', header: 'Dijawab' }, { accessorKey: 'score_obtained', header: 'Poin' }, { accessorKey: 'percentage', header: 'Penguasaan', cell: (info) => `${info.getValue()}%` }]} data={details} emptyText="Rincian belum tersedia." /></Card>{attempt && <Card><h2>Pembahasan simulasi</h2><p className="muted">Gunakan hasil ini untuk menentukan materi yang perlu dipelajari kembali. Jawaban berada pada browser ini dan bukan bukti kelulusan resmi.</p><div className="review-answer-list">{attempt.questions.slice(0, 8).map((question) => <div key={question.question_id}><b>{question.question_code} · {question.category}</b><p>{question.explanation}</p></div>)}</div></Card>}</>;
}

function HistoryPage() {
  const { db, user } = useApp();
  const rows = db.tables.exam_results.filter((item) => item.user_id === user.id).sort((a, b) => b.calculated_at - a.calculated_at);
  return <><PageTitle eyebrow="PROGRES" title="Riwayat simulasi" description="Hasil disimpan lokal pada browser yang sedang digunakan." /><Card><DataTable columns={[{ accessorKey: 'calculated_at', header: 'Tanggal', cell: (info) => dateLabel(info.getValue()) }, { accessorKey: 'total_score', header: 'Skor total', cell: (info) => fmt.format(info.getValue()) }, { accessorKey: 'twk', header: 'TWK' }, { accessorKey: 'tiu', header: 'TIU' }, { accessorKey: 'tkp', header: 'TKP' }, { accessorKey: 'passing_status_label', header: 'Status' }, { id: 'action', header: '', cell: ({ row }) => <Link to={`/results/${row.original.id}`}>Lihat hasil</Link> }]} data={rows} emptyText="Belum ada simulasi selesai. Mulai dari dashboard peserta." /></Card></>;
}

function LearningHub() {
  const { db, user, refresh } = useApp();
  const location = useLocation();
  const path = location.pathname;
  const [query, setQuery] = useState('');
  const [flash, setFlash] = useState(0);
  const materials = db.tables.learning_materials.filter((item) => item.status === 'published');
  const progress = db.tables.learning_progress.filter((item) => item.user_id === user.id);
  const dueCount = progress.filter((item) => item.next_review_at && item.next_review_at <= Date.now()).length;
  const nav = [
    ['/smart-learning', 'Ringkasan'], ['/smart-learning/materials', 'Materi'], ['/smart-learning/keywords', 'Kata kunci'],
    ['/smart-learning/comparisons', 'Perbandingan'], ['/smart-learning/flashcards', 'Flashcard'],
    ['/smart-learning/quick-memo', 'Quick memo'], ['/smart-learning/difficult-mode', 'Ulangi'], ['/smart-learning/history', 'Riwayat']
  ];
  const titles = {
    '/smart-learning': ['SMART LEARNING', 'Belajar terstruktur'],
    '/smart-learning/materials': ['MATERI DEMO', 'Pustaka belajar'],
    '/smart-learning/keywords': ['PETA INGATAN', 'Kata kunci'],
    '/smart-learning/comparisons': ['BANDINGKAN', 'Konsep yang sering tertukar'],
    '/smart-learning/flashcards': ['KARTU BELAJAR', 'Flashcard'],
    '/smart-learning/quick-memo': ['ULAS CEPAT', 'Quick memo'],
    '/smart-learning/difficult-mode': ['PENGUATAN', 'Ulangi materi sulit'],
    '/smart-learning/history': ['PROGRES', 'Riwayat belajar']
  };
  const [eyebrow, title] = titles[path] ?? titles['/smart-learning'];
  const difficultMaterials = path.endsWith('difficult-mode')
    ? materials.filter((item) => progress.some((record) => record.learning_material_id === item.id && record.is_difficult))
    : materials;
  const filtered = difficultMaterials.filter((item) => `${item.title} ${item.simple_explanation}`.toLowerCase().includes(query.toLowerCase()));
  const bookmark = async (materialId) => {
    const existing = db.tables.learning_bookmarks.find((item) => item.user_id === user.id && item.learning_material_id === materialId);
    if (existing) await remove('learning_bookmarks', existing.id);
    else await create('learning_bookmarks', { user_id: user.id, learning_material_id: materialId });
    refresh();
  };
  const outcome = async (materialId, status) => {
    const current = db.tables.learning_progress.find((item) => item.user_id === user.id && item.learning_material_id === materialId);
    const nextScore = Math.min(100, (current?.mastery_score ?? 0) + (status === 'mastered' ? 25 : status === 'almost_memorized' ? 15 : -15));
    const reviewDays = status === 'mastered' ? 7 : status === 'almost_memorized' ? 3 : 1;
    const record = { user_id: user.id, learning_material_id: materialId, mastery_status: status, mastery_score: Math.max(0, nextScore), repetition_step: reviewDays, is_difficult: status === 'needs_review', next_review_at: Date.now() + reviewDays * 86400000, last_studied_at: Date.now() };
    if (current) await update('learning_progress', current.id, record); else await create('learning_progress', record);
    await create('learning_sessions', { user_id: user.id, learning_material_id: materialId, mode: path.split('/').pop() || 'topic', score: nextScore, total_items: 1, duration_seconds: 60, completed_at: Date.now() });
    await refresh();
  };
  return <><PageTitle eyebrow={eyebrow} title={title} description="Materi contoh lokal. Rujukan hukum dan konten ini harus diverifikasi sebelum penggunaan resmi." /><div className="learning-tabs">{nav.map(([href, label]) => <NavLink end={href === '/smart-learning'} key={href} to={href}>{label}</NavLink>)}</div>
    {path === '/smart-learning' ? <><div className="metric-grid"><Metric label="Materi tersedia" value={materials.length} note="Contoh untuk demonstrasi" icon={BookOpen} /><Metric label="Topik ditandai" value={progress.length} note="Progres lokal" icon={Bookmark} tone="violet" /><Metric label="Perlu diulang" value={dueCount} note="Jadwal review demo" icon={TimerReset} tone="amber" /><Metric label="Kartu belajar" value={db.tables.learning_flashcards.length} note="Disimpan di browser" icon={GraduationCap} tone="green" /></div><div className="learning-grid">{materials.map((item) => <MaterialCard key={item.id} material={item} bookmarked={db.tables.learning_bookmarks.some((bookmark) => bookmark.user_id === user.id && bookmark.learning_material_id === item.id)} onBookmark={bookmark} onOutcome={outcome} />)}</div></>
      : path.endsWith('flashcards') ? <Card className="flashcard-panel"><div className="card-heading"><h2>Kartu ingatan</h2><span>{flash + 1} / {Math.max(1, db.tables.learning_flashcards.length)}</span></div>{db.tables.learning_flashcards.length ? <><div className="flashcard"><span className="eyebrow">PERTANYAAN</span><h2>{db.tables.learning_flashcards[flash % db.tables.learning_flashcards.length].front}</h2><details><summary>Lihat jawaban</summary><p>{db.tables.learning_flashcards[flash % db.tables.learning_flashcards.length].back}</p></details></div><Button onClick={() => setFlash((value) => value + 1)}>Kartu berikutnya <ArrowRight size={16} /></Button></> : <EmptyState text="Kartu belum tersedia." />}</Card>
      : path.endsWith('keywords') ? <div className="learning-grid">{db.tables.learning_keywords.map((keyword) => <Card key={keyword.id}><span className="pill blue">{keyword.keyword_type}</span><h2>{keyword.keyword}</h2><p>{keyword.meaning}</p></Card>)}</div>
      : path.endsWith('comparisons') ? <div className="learning-grid">{db.tables.learning_comparisons.map((item) => <Card key={item.id}><span className="eyebrow">{item.theme}</span><h2>{item.comparison_title}</h2><p>{item.key_differences}</p><div className="notice-box compact"><CircleHelp size={17} /><p>{item.confusion_alert}</p></div></Card>)}</div>
      : path.endsWith('history') ? <Card><DataTable columns={[{ accessorKey: 'completed_at', header: 'Selesai', cell: (info) => dateLabel(info.getValue()) }, { accessorKey: 'mode', header: 'Mode' }, { accessorKey: 'score', header: 'Skor' }, { accessorKey: 'duration_seconds', header: 'Detik' }]} data={db.tables.learning_sessions.filter((item) => item.user_id === user.id)} emptyText="Progres belajar akan muncul setelah mencatat hasil materi." /></Card>
      : <><Card><div className="filters"><label className="search-field"><Search size={16} /><input placeholder="Cari materi…" value={query} onChange={(event) => setQuery(event.target.value)} /></label></div></Card><div className="learning-grid">{filtered.map((item) => <MaterialCard key={item.id} material={item} bookmarked={db.tables.learning_bookmarks.some((bookmark) => bookmark.user_id === user.id && bookmark.learning_material_id === item.id)} onBookmark={bookmark} onOutcome={outcome} mode={path.split('/').pop()} />)}</div>{filtered.length === 0 && <EmptyState text="Belum ada materi untuk filter ini." />}</>}
  </>;
}

function MaterialCard({ material, bookmarked, onBookmark, onOutcome, mode = 'topic' }) {
  return <Card className="material-card"><div className="material-top"><span className="pill blue">{material.difficulty === 'easy' ? 'Dasar' : 'Menengah'}</span><button aria-label={bookmarked ? 'Hapus bookmark' : 'Simpan bookmark'} className={`icon-btn ${bookmarked ? 'bookmarked' : ''}`} onClick={() => onBookmark(material.id)}><Bookmark size={17} /></button></div><h2><Link to={`/smart-learning/materials/${material.slug}`}>{material.title}</Link></h2><p>{material.simple_explanation}</p><div className="quick-review"><b>Ulas cepat</b><span>{material.quick_review}</span></div><div className="material-actions"><button onClick={() => onOutcome(material.id, 'mastered')}>Sudah paham</button><button onClick={() => onOutcome(material.id, 'almost_memorized')}>Hampir hafal</button><button onClick={() => onOutcome(material.id, 'needs_review')}>Perlu diulang</button></div><small>Mode: {mode} · <Link to={`/smart-learning/materials/${material.slug}`}>Buka materi</Link></small></Card>;
}

function LearningMaterialPage() {
  const { slug } = useParams();
  const { db, user, refresh } = useApp();
  const material = db.tables.learning_materials.find((item) => item.slug === slug && (item.status === 'published' || user.role === 'admin'));
  if (!material) return <NotFoundPage />;
  const related = db.tables.learning_keywords.filter((item) => item.learning_material_id === material.id);
  const handleProgress = async (status) => {
    const existing = db.tables.learning_progress.find((item) => item.user_id === user.id && item.learning_material_id === material.id);
    const progress = {
      user_id: user.id, learning_material_id: material.id, mastery_status: status,
      mastery_score: status === 'mastered' ? Math.min(100, (existing?.mastery_score ?? 0) + 25) : existing?.mastery_score ?? 0,
      repetition_step: 1, next_review_at: Date.now() + 86400000,
      last_studied_at: Date.now(), is_difficult: status === 'needs_review'
    };
    if (existing) await update('learning_progress', existing.id, progress);
    else await create('learning_progress', progress);
    await refresh();
  };
  const askAI = () => window.alert('AI eksternal tidak tersedia pada SPA statis ini. Tidak ada prompt yang dikirim ke layanan pihak ketiga.');
  return <><PageTitle eyebrow="MATERI BELAJAR" title={material.title} description={material.exam_relevance} actions={<Link to="/smart-learning/materials" className="button ghost"><ArrowLeft size={16} /> Kembali ke materi</Link>} /><div className="learning-detail-grid"><Card><span className="eyebrow">PENJELASAN SEDERHANA</span><p className="material-body">{material.simple_explanation}</p><div className="notice-box compact"><BookOpen size={18} /><p>{material.legal_reference_id ? 'Rujukan pada data ini bersifat demonstrasi, bukan kutipan hukum resmi.' : 'Tambahkan rujukan yang telah diverifikasi sebelum penggunaan resmi.'}</p></div><div className="quick-review"><b>Inti cepat</b><span>{material.quick_review}</span></div><div className="keyword-list">{related.map((item) => <span className="pill blue" key={item.id}>{item.keyword}: {item.meaning}</span>)}</div><div className="material-actions"><button onClick={() => handleProgress('mastered')}>Sudah dikuasai</button><button onClick={() => handleProgress('almost_memorized')}>Hampir hafal</button><button onClick={() => handleProgress('needs_review')}>Belum hafal</button></div><Button variant="ghost" onClick={askAI}><Sparkles size={16} /> Minta draft penjelasan (demo)</Button></Card><Card><span className="eyebrow">KISI-KISI LATIHAN</span><h2>Contoh penerapan</h2><p>{db.tables.learning_examples.find((item) => item.learning_material_id === material.id)?.case_description ?? 'Gunakan prinsip materi untuk menganalisis sebuah skenario.'}</p><p className="muted">{db.tables.learning_examples.find((item) => item.learning_material_id === material.id)?.application_note ?? 'Pilih tindakan yang berintegritas, inklusif, dan sesuai aturan.'}</p></Card></div></>;
}

function ReviewerPage() {
  const { db, refresh } = useApp();
  const { questionId } = useParams();
  const [status, setStatus] = useState('review');
  const queue = db.tables.questions.filter((item) => status === 'all' || item.status === status);
  const active = queue.find((item) => item.id === questionId) ?? queue[0];
  const decide = async (action) => {
    if (!active) return;
    const nextStatus = action === 'approved' ? 'published' : action === 'rejected' ? 'rejected' : 'draft';
    await update('questions', active.id, { status: nextStatus, reviewed_by: 'demo-reviewer' });
    await create('question_reviews', { id: `review-${Date.now()}`, question_id: active.id, reviewer_id: 'demo-reviewer', action, notes: `Keputusan lokal: ${action}` });
    await create('audit_logs', { user_id: 'demo-reviewer', action: `question.${action}`, entity_id: active.id, created_at: new Date().toISOString() });
    await refresh();
  };
  return <><PageTitle eyebrow="RUANG REVIEW" title="Antrean soal" description="Keputusan review hanya mengubah data lokal pada browser ini." /><div className="reviewer-grid"><Card><div className="filters"><label>Filter status <select value={status} onChange={(event) => setStatus(event.target.value)}><option value="review">Perlu review</option><option value="draft">Draft</option><option value="published">Terbit</option><option value="rejected">Ditolak</option><option value="all">Semua</option></select></label></div><div className="review-list">{queue.map((item) => <Link key={item.id} className={active?.id === item.id ? 'selected' : ''} to={`/reviewer/questions/${item.id}`}><b>{item.question_code}</b><span>{item.category} · {item.subcategory}</span><small>{item.status}</small></Link>)}</div></Card><Card>{active ? <><div className="question-meta"><span className="pill blue">{active.category}</span><span>{active.question_code}</span><span>{active.status}</span></div><h2>{active.question_text}</h2><ol className="option-list">{active.options.map((option) => <li key={option.label}><span>{option.label}</span>{option.text}</li>)}</ol><p className="muted">{active.explanation}</p><div className="form-actions"><Button onClick={() => decide('approved')}><Check size={16} /> Setujui</Button><Button variant="secondary" onClick={() => decide('revision_requested')}>Minta revisi</Button><Button variant="danger" onClick={() => decide('rejected')}>Tolak</Button></div></> : <EmptyState text="Tidak ada soal pada status ini." />}</Card></div></>;
}

function AdminPage({ section }) {
  const { db, refresh } = useApp();
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const [config, setConfig] = useState(db.tables.exam_categories[0]);
  const titles = { dashboard: ['ADMINISTRATOR', 'Ringkasan operasi'], users: ['PENGELOLAAN', 'Pengguna demo'], questions: ['KONTEN', 'Bank soal'], learning: ['KONTEN', 'Smart Learning'], config: ['KONFIGURASI', 'Kategori & ambang simulasi'], schedules: ['OPERASIONAL', 'Jadwal latihan'], reports: ['PELAPORAN', 'Hasil & audit lokal'] };
  const [eyebrow, title] = titles[section] ?? titles.dashboard;
  const updateRole = async (userId, role) => {
    await update('users', userId, { role, role_id: `role-${role}` });
    setNotice('Peran akun demo diperbarui.');
    await refresh();
  };
  const toggleQuestion = async (question) => {
    const status = question.status === 'published' || question.status === 'review' ? 'draft' : 'review';
    await update('questions', question.id, { status });
    setNotice(status === 'review' ? 'Soal dikirim ke antrean review.' : 'Soal dikembalikan ke draft.');
    await refresh();
  };
  const addUser = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const email = data.email.trim().toLowerCase();
    if (db.tables.users.some((item) => item.email.toLowerCase() === email)) {
      setNotice('Email demo tersebut sudah ada.');
      return;
    }
    const user = await create('users', {
      name: data.name.trim(), email, role: data.role, role_id: `role-${data.role}`,
      is_active: true, is_demo: true
    });
    await create('user_profiles', { user_id: user.id, exam_category: 'umum', is_visually_impaired: false });
    form.reset();
    setNotice('Akun lokal demo berhasil dibuat. Tidak ada kata sandi yang disimpan.');
    await refresh();
  };
  const addQuestion = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const id = `custom-${Date.now()}`;
    const category = data.category;
    const isTkp = category === 'TKP';
    const options = ['A', 'B', 'C', 'D', 'E'].map((label, index) => ({ id: `${id}-${label}`, label, text: `${label}. Pilihan latihan ${label}`, score_weight: isTkp ? 5 - index : index === 0 ? 5 : 0, is_correct: !isTkp && index === 0 }));
    await create('questions', { id, question_code: `DEMO-${Date.now().toString().slice(-6)}`, category, subcategory: data.subcategory || category, question_type: isTkp ? 'situational_judgment' : 'multiple_choice', difficulty: 'medium', question_text: data.question_text, explanation: 'Tambahkan pembahasan setelah melakukan review.', reference_source: 'Materi lokal demonstrasi.', status: 'draft', options });
    for (const option of options) await create('question_options', { ...option, question_id: id });
    form.reset();
    setNotice('Soal demo ditambahkan sebagai draft.');
    await refresh();
  };
  const addMaterial = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    await create('learning_materials', { id: `material-${Date.now()}`, learning_category_id: 'learn-cat-civic', material_code: `SL-${Date.now()}`, slug: `materi-${Date.now()}`, title: data.title, simple_explanation: data.simple_explanation, exam_relevance: 'Materi demonstrasi', quick_review: data.quick_review, difficulty: 'medium', status: 'draft', version: 1 });
    form.reset();
    setNotice('Materi demo dibuat sebagai draft.');
    await refresh();
  };
  const saveCategory = async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    await update('exam_categories', config.id, { min_twk: data.min_twk === '' ? null : Number(data.min_twk), min_tiu: data.min_tiu === '' ? null : Number(data.min_tiu), min_tkp: data.min_tkp === '' ? null : Number(data.min_tkp), min_cumulative: data.min_cumulative === '' ? null : Number(data.min_cumulative), duration_minutes: Number(data.duration_minutes) });
    setNotice('Konfigurasi simulasi tersimpan lokal.');
    await refresh();
  };
  const toggleSchedule = async (schedule) => { await update('exam_schedules', schedule.id, { is_active: !schedule.is_active }); await refresh(); };
  const editQuestion = async (question, questionText) => {
    await update('questions', question.id, { question_text: questionText });
    setNotice('Teks soal demo diperbarui.');
    await refresh();
  };
  const editMaterial = async (material, data) => {
    await update('learning_materials', material.id, {
      title: data.title, simple_explanation: data.simple_explanation, quick_review: data.quick_review,
      version: (material.version ?? 1) + 1
    });
    setNotice('Materi demo diperbarui dan versinya dinaikkan.');
    await refresh();
  };
  const deleteMaterial = async (material) => {
    const relatedTables = [
      'learning_keywords', 'memory_techniques', 'learning_examples', 'learning_flashcards',
      'learning_progress', 'learning_sessions', 'learning_bookmarks', 'learning_reviews',
      'learning_content_versions', 'learning_questions', 'learning_material_question'
    ];
    const hasRelations = relatedTables.some((table) => db.tables[table].some((item) => item.learning_material_id === material.id))
      || db.tables.learning_material_relations.some((item) => item.source_material_id === material.id || item.target_material_id === material.id)
      || db.tables.learning_comparisons.some((item) => item.primary_material_id === material.id || item.compared_material_id === material.id);
    if (hasRelations) {
      setNotice('Materi memiliki relasi/progres lokal; hapus atau pindahkan relasi terlebih dahulu.');
      return;
    }
    if (!window.confirm(`Hapus materi "${material.title}" dari data lokal?`)) return;
    await remove('learning_materials', material.id);
    setNotice('Materi dihapus dari data lokal.');
    await refresh();
  };
  const deleteQuestion = async (question) => {
    const activeUse = db.tables.exam_attempts.some((attempt) => attempt.status === 'in_progress' && attempt.questions.some((item) => item.question_id === question.id));
    if (activeUse) {
      setNotice('Soal tidak dapat dihapus karena sedang dipakai dalam simulasi aktif.');
      return;
    }
    if (!window.confirm(`Hapus ${question.question_code} dari bank soal lokal?`)) return;
    for (const option of db.tables.question_options.filter((item) => item.question_id === question.id)) {
      await remove('question_options', option.id);
    }
    await remove('questions', question.id);
    setNotice('Soal dan pilihan terkait dihapus dari data lokal.');
    await refresh();
  };
  const filteredUsers = db.tables.users.filter((item) => `${item.name} ${item.email} ${item.role}`.toLowerCase().includes(query.toLowerCase()));
  const filteredQuestions = db.tables.questions.filter((item) => `${item.question_code} ${item.question_text} ${item.category}`.toLowerCase().includes(query.toLowerCase()));
  return <><PageTitle eyebrow={eyebrow} title={title} description="Perubahan hanya berlaku pada database demo browser ini." />
    <div className="admin-tabs">{[['dashboard', 'Ringkasan'], ['users', 'Pengguna'], ['questions', 'Soal'], ['learning', 'Materi'], ['config', 'Kategori'], ['schedules', 'Jadwal'], ['reports', 'Laporan']].map(([key, label]) => <Link className={key === section ? 'active' : ''} key={key} to={`/admin/${key === 'dashboard' ? 'dashboard' : key === 'config' ? 'config' : key === 'schedules' ? 'schedules' : key === 'reports' ? 'reports' : key === 'learning' ? 'smart-learning' : key}`}>{label}</Link>)}</div>
    {notice && <div className="alert success">{notice}<button onClick={() => setNotice('')} aria-label="Tutup notifikasi"><X size={15} /></button></div>}
    {section === 'dashboard' && <><div className="metric-grid"><Metric label="Akun demo" value={db.tables.users.length} icon={Users} /><Metric label="Bank soal" value={db.tables.questions.length} note={`${fmt.format(db.tables.questions.length)} soal latihan SKD`} icon={FileQuestion} tone="violet" /><Metric label="Simulasi selesai" value={db.tables.exam_results.length} icon={Award} tone="green" /><Metric label="Materi belajar" value={db.tables.learning_materials.length} icon={BookOpen} tone="amber" /></div><div className="dashboard-grid"><Card><h2>Aktivitas lokal terbaru</h2><DataTable columns={[{ accessorKey: 'action', header: 'Kegiatan' }, { accessorKey: 'created_at', header: 'Waktu', cell: (info) => dateLabel(info.getValue()) }]} data={db.tables.audit_logs.slice(-6).reverse()} emptyText="Belum ada aktivitas pada browser." /></Card><Card><h2>Kelola simulator</h2><p className="muted">Data contoh, konfigurasi, dan alur dapat diedit dari menu admin. Perubahan tidak terkirim ke server.</p><Link className="button secondary" to="/data"><Database size={16} /> Data demo</Link></Card></div></>}
    {section === 'users' && <><Card><div className="filters"><label className="search-field"><Search size={16} /><input placeholder="Cari nama, email, atau peran" value={query} onChange={(event) => setQuery(event.target.value)} /></label></div><DataTable columns={[{ accessorKey: 'name', header: 'Nama' }, { accessorKey: 'email', header: 'Email demo' }, { accessorKey: 'role', header: 'Peran', cell: ({ row }) => <select aria-label={`Peran ${row.original.name}`} value={row.original.role} onChange={(event) => updateRole(row.original.id, event.target.value)}><option value="participant">Peserta</option><option value="reviewer">Reviewer</option><option value="admin">Admin</option></select> }, { accessorKey: 'is_active', header: 'Status', cell: ({ row }) => <button className={`pill ${row.original.is_active ? 'green' : 'red'}`} onClick={async () => { await update('users', row.original.id, { is_active: !row.original.is_active }); await refresh(); }}>{row.original.is_active ? 'Aktif' : 'Nonaktif'}</button> }]} data={filteredUsers} /></Card><Card><h2>Buat akun demo</h2><form className="form-grid" onSubmit={addUser}><Field label="Nama tampilan"><input name="name" required minLength="2" /></Field><Field label="Email contoh (gunakan alamat fiktif)"><input name="email" type="email" required /></Field><Field label="Peran"><select name="role"><option value="participant">Peserta</option><option value="reviewer">Reviewer</option><option value="admin">Admin</option></select></Field><div className="form-actions"><Button><Plus size={16} /> Buat akun lokal</Button></div></form><p className="muted">Tidak ada kata sandi yang diminta atau disimpan. Peran dan akun dapat diubah dari browser; ini bukan kontrol akses produksi.</p></Card></>}
    {section === 'questions' && <><Card><div className="filters"><label className="search-field"><Search size={16} /><input placeholder="Cari soal" value={query} onChange={(event) => setQuery(event.target.value)} /></label><Link className="button ghost" to="/admin/questions/import"><ArrowDownToLine size={16} /> Impor / ekspor JSON</Link></div><DataTable columns={[{ accessorKey: 'question_code', header: 'Kode' }, { accessorKey: 'category', header: 'Bagian' }, { accessorKey: 'subcategory', header: 'Topik' }, { accessorKey: 'status', header: 'Status' }, { id: 'action', header: 'Aksi', cell: ({ row }) => <QuestionActionCell question={row.original} onStatus={toggleQuestion} onEdit={editQuestion} onDelete={deleteQuestion} /> }]} data={filteredQuestions} /></Card><Card><h2>Tambah soal lokal</h2><form className="form-grid" onSubmit={addQuestion}><Field label="Kategori"><select name="category"><option>TWK</option><option>TIU</option><option>TKP</option></select></Field><Field label="Topik"><input name="subcategory" required /></Field><Field label="Teks soal"><textarea className="wide-field" name="question_text" required minLength="10" /></Field><div className="form-actions"><Button><Plus size={16} /> Simpan sebagai draft</Button></div></form></Card></>}
    {section === 'learning' && <><Card><h2>Materi belajar lokal</h2><DataTable columns={[{ accessorKey: 'title', header: 'Materi' }, { accessorKey: 'status', header: 'Status' }, { accessorKey: 'version', header: 'Versi' }, { id: 'action', header: 'Aksi', cell: ({ row }) => <MaterialActionCell material={row.original} onEdit={editMaterial} onDelete={deleteMaterial} onStatus={async (material) => { await update('learning_materials', material.id, { status: material.status === 'published' ? 'draft' : 'published' }); await refresh(); }} /> }]} data={db.tables.learning_materials} /></Card><Card><h2>Tambah materi demo</h2><form className="form-grid" onSubmit={addMaterial}><Field label="Judul"><input name="title" required /></Field><Field label="Ringkasan cepat"><input name="quick_review" required /></Field><Field label="Penjelasan"><textarea className="wide-field" name="simple_explanation" required minLength="10" /></Field><div className="form-actions"><Button><Plus size={16} /> Tambahkan draft</Button></div></form></Card><div className="notice-box"><Sparkles size={18} /><p>AI eksternal tidak terhubung. Konten draft harus diverifikasi editor sebelum dipublikasikan.</p></div></>}
    {section === 'config' && <Card><div className="filters"><Field label="Kategori"><select value={config.id} onChange={(event) => setConfig(db.tables.exam_categories.find((item) => item.id === event.target.value))}>{db.tables.exam_categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></Field></div><form className="form-grid" key={config.id} onSubmit={saveCategory}>{[['min_twk', 'Ambang TWK'], ['min_tiu', 'Ambang TIU'], ['min_tkp', 'Ambang TKP'], ['min_cumulative', 'Ambang kumulatif'], ['duration_minutes', 'Durasi (menit)']].map(([name, label]) => <Field key={name} label={label}><input type="number" min="0" name={name} defaultValue={config[name] ?? ''} /></Field>)}<div className="form-actions"><Button>Simpan konfigurasi lokal</Button></div></form><p className="muted">Konfigurasi ini bersifat simulasi dan dapat diubah dari DevTools.</p></Card>}
    {section === 'schedules' && <Card><div className="card-heading"><h2>Sesi latihan</h2><Button variant="secondary" onClick={async () => { await create('exam_schedules', { id: `schedule-${Date.now()}`, title: `Sesi demo ${db.tables.exam_schedules.length + 1}`, is_active: true }); await refresh(); }}>Tambah jadwal demo</Button></div><DataTable columns={[{ accessorKey: 'title', header: 'Judul' }, { accessorKey: 'is_active', header: 'Status', cell: ({ row }) => <button className="pill" onClick={() => toggleSchedule(row.original)}>{row.original.is_active ? 'Terbuka' : 'Ditutup'}</button> }]} data={db.tables.exam_schedules} /></Card>}
    {section === 'reports' && <><Card><h2>Hasil simulasi browser ini</h2><DataTable columns={[{ accessorKey: 'user_id', header: 'ID peserta lokal' }, { accessorKey: 'total_score', header: 'Skor' }, { accessorKey: 'passing_status_label', header: 'Status' }, { accessorKey: 'calculated_at', header: 'Tanggal', cell: (info) => dateLabel(info.getValue()) }]} data={db.tables.exam_results} /></Card><Card><h2>Audit lokal</h2><DataTable columns={[{ accessorKey: 'action', header: 'Kegiatan' }, { accessorKey: 'entity_id', header: 'Data' }, { accessorKey: 'created_at', header: 'Tanggal', cell: (info) => dateLabel(info.getValue()) }]} data={db.tables.audit_logs.slice(-20).reverse()} /></Card></>}
  </>;
}

function QuestionActionCell({ question, onStatus, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  return <div className="question-admin-actions">
    <button className="text-action" type="button" onClick={() => onStatus(question)}>
      {question.status === 'published' || question.status === 'review' ? 'Jadikan draft' : 'Kirim ke review'}
    </button>
    <button className="text-action" type="button" onClick={() => setEditing((value) => !value)}>{editing ? 'Tutup edit' : 'Edit teks'}</button>
    <button className="text-action danger-text" type="button" onClick={() => onDelete(question)}>Hapus</button>
    {editing && <form onSubmit={async (event) => {
      event.preventDefault();
      const text = new FormData(event.currentTarget).get('question_text')?.toString().trim();
      if (text?.length < 10) return;
      await onEdit(question, text);
      setEditing(false);
    }}>
      <textarea name="question_text" defaultValue={question.question_text} required minLength="10" aria-label={`Teks ${question.question_code}`} />
      <button className="button secondary" type="submit">Simpan teks</button>
    </form>}
  </div>;
}

function MaterialActionCell({ material, onEdit, onDelete, onStatus }) {
  const [editing, setEditing] = useState(false);
  return <div className="question-admin-actions">
    <button className="text-action" type="button" onClick={() => onStatus(material)}>
      {material.status === 'published' ? 'Jadikan draft' : 'Publikasikan'}
    </button>
    <button className="text-action" type="button" onClick={() => setEditing((value) => !value)}>{editing ? 'Tutup edit' : 'Edit materi'}</button>
    <button className="text-action danger-text" type="button" onClick={() => onDelete(material)}>Hapus</button>
    {editing && <form onSubmit={async (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(event.currentTarget).entries());
      if (data.title.trim().length < 2 || data.simple_explanation.trim().length < 10) return;
      await onEdit(material, data);
      setEditing(false);
    }}>
      <input name="title" defaultValue={material.title} required minLength="2" aria-label={`Judul ${material.title}`} />
      <textarea name="simple_explanation" defaultValue={material.simple_explanation} required minLength="10" aria-label={`Penjelasan ${material.title}`} />
      <input name="quick_review" defaultValue={material.quick_review} required aria-label={`Ulas cepat ${material.title}`} />
      <button className="button secondary" type="submit">Simpan materi</button>
    </form>}
  </div>;
}

function DataPage() {
  const { db, refresh, setUser } = useApp();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const exportData = async () => downloadJson('cpns-cat-2026-local-database.json', await exportDatabase());
  const importFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setError('File lebih besar dari batas demo 5 MB.'); return; }
    try {
      const parsed = JSON.parse(await file.text());
      await importDatabase(parsed);
      await refresh();
      setUser(null);
      setMessage('Database lokal berhasil diimpor. Masuk kembali menggunakan akun demo di file tersebut.');
      setError('');
    } catch (exception) { setError(exception.message || 'JSON tidak valid. Data lama tetap dipertahankan.'); }
    event.target.value = '';
  };
  const reset = async () => {
    if (!window.confirm('Reset database demo pada browser ini ke data awal?')) return;
    await resetDatabase();
    await refresh();
    setUser(null);
    setMessage('Database demo direset. Masuk kembali dengan akun demo.');
  };
  return <><PageTitle eyebrow="DATABASE SIMULASI" title="Data lokal & portabilitas" description="Database demo tersimpan hanya pada browser ini menggunakan namespace aplikasi." /><div className="metric-grid"><Metric label="Tabel migrasi" value={Object.keys(db.tables).length} note={`Schema versi ${db.schemaVersion}`} icon={Database} /><Metric label="Soal contoh" value={db.tables.questions.length} note="Konten sintetis, bukan resmi" icon={FileQuestion} tone="violet" /><Metric label="Akun demo" value={db.tables.users.length} note="Tidak menyimpan password" icon={Users} tone="green" /></div>{message && <div className="alert success">{message}</div>}{error && <div className="alert error">{error}</div>}<div className="data-actions"><Card><ArrowDownToLine size={24} /><h2>Ekspor salinan</h2><p>Unduh seluruh tabel demo sebagai JSON agar dapat dipindah atau disimpan.</p><Button onClick={exportData}>Ekspor JSON</Button></Card><Card><Database size={24} /><h2>Impor database</h2><p>Memeriksa versi schema, array tabel, ID unik, dan relasi utama sebelum mengganti data aktif.</p><Field label="Pilih file JSON"><input type="file" accept="application/json,.json" onChange={importFile} /></Field></Card><Card className="danger-card"><TimerReset size={24} /><h2>Reset data lokal</h2><p>Menghapus hanya database dan sesi milik aplikasi ini; data situs lain tidak disentuh.</p><Button variant="danger" onClick={reset}>Reset database demo</Button></Card></div><Card><h2>Ruang lingkup data</h2><p className="muted">Tabel sumber: {Object.keys(db.tables).join(', ')}.</p><p className="muted">Peramban dapat mengubah data ini. Jangan impor data pribadi, password, token, atau file rahasia.</p></Card></>;
}

function AccessDenied() {
  const { user } = useApp();
  return <div className="denied"><ShieldCheck size={28} /><h1>Akses demo dibatasi</h1><p>Akun {roleLabel(user.role)} tidak memiliki peran untuk halaman ini. Peran ini bukan batas keamanan yang sebenarnya.</p><Link className="button secondary" to="/dashboard">Kembali ke dashboard</Link></div>;
}

function NotFoundPage() {
  return <div className="denied"><CircleHelp size={28} /><h1>Halaman tidak ditemukan</h1><p>Alamat hash tidak cocok dengan halaman simulasi yang tersedia.</p><Link className="button secondary" to="/dashboard">Ke dashboard</Link></div>;
}

function SiteFooter() {
  return <footer className="site-footer"><span>Simulasi CAT CPNS 2026 · Platform independen, bukan aplikasi resmi BKN.</span><span>Demo lokal — bukan layanan seleksi dan tidak menyimpan data ke server.</span></footer>;
}

export default App;
