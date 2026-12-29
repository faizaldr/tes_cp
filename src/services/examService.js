import { create, getAll, getById, update } from './databaseService.js';

export function remainingSeconds(attempt, now = Date.now()) {
  if (!attempt || attempt.status !== 'in_progress') return 0;
  return Math.max(0, Math.ceil((attempt.expires_at - now) / 1000));
}

export function evaluatePassing(category, score) {
  const failures = [];
  for (const key of ['twk', 'tiu', 'tkp']) {
    if (category[`min_${key}`] != null && score[key] < category[`min_${key}`]) {
      failures.push(`${key.toUpperCase()} ${score[key]} di bawah ${category[`min_${key}`]}`);
    }
  }
  const total = score.twk + score.tiu + score.tkp;
  if (category.min_cumulative != null && total < category.min_cumulative) {
    failures.push(`Total ${total} di bawah ${category.min_cumulative}`);
  }
  if (category.code === 'olahragawan' && category.min_cumulative == null && category.min_tiu == null) {
    return { met: true, label: 'Mengikuti pemeringkatan kategori', notes: 'Memenuhi simulasi kategori ini tidak menjamin lolos seleksi akhir.' };
  }
  return {
    met: failures.length === 0,
    label: failures.length ? 'Belum memenuhi ambang batas simulasi' : 'Memenuhi ambang batas simulasi',
    notes: failures.length ? failures.join('; ') : 'Simulasi ambang batas berdasarkan konfigurasi lokal. Ini bukan keputusan resmi seleksi.'
  };
}

export async function startAttempt(userId, { now = Date.now() } = {}) {
  const attempts = await getAll('exam_attempts');
  const active = attempts.find((attempt) => attempt.user_id === userId && attempt.status === 'in_progress');
  if (active) return active;
  const configuration = (await getAll('exam_configurations')).find((item) => item.is_active);
  if (!configuration) throw new Error('Konfigurasi simulasi belum tersedia.');
  const profile = (await getAll('user_profiles')).find((item) => item.user_id === userId);
  const category = (await getAll('exam_categories')).find((item) => item.code === (profile?.exam_category || 'umum'));
  if (!category) throw new Error('Kategori ujian tidak tersedia.');
  const isBlind = category.code === 'disabilitas_netra' || (category.code === 'disabilitas' && profile?.is_visually_impaired);
  const duration = isBlind ? configuration.disability_blind_duration_minutes : (category.duration_minutes || configuration.default_duration_minutes);
  const allQuestions = (await getAll('questions')).filter((item) => item.status === 'published');
  const counts = { TWK: configuration.twk_count, TIU: configuration.tiu_count, TKP: configuration.tkp_count };
  const chosen = [];
  for (const [type, count] of Object.entries(counts)) {
    const pool = allQuestions.filter((item) => item.category === type);
    if (pool.length < count) throw new Error(`Soal ${type} belum cukup untuk komposisi simulasi.`);
    if (pool.length > count) {
      const shuffled = [...pool];
      for (let i = shuffled.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      chosen.push(...shuffled.slice(0, count));
    } else {
      chosen.push(...pool);
    }
  }
  const snapshot = chosen.map((question, index) => ({
    question_id: question.id, number: index + 1, category: question.category, subcategory: question.subcategory,
    question_code: question.question_code, question_text: question.question_text, explanation: question.explanation,
    reference_source: question.reference_source, options: question.options.map((option) => ({ ...option }))
  }));
  return create('exam_attempts', {
    user_id: userId, status: 'in_progress', started_at: now, expires_at: now + duration * 60_000,
    duration_minutes: duration, category_snapshot: { ...category }, configuration_snapshot: { ...configuration },
    questions: snapshot, answers: {}, bookmarks: []
  });
}

export async function saveAnswer(attemptId, questionNumber, optionLabel, { now = Date.now() } = {}) {
  const attempt = await getById('exam_attempts', attemptId);
  if (!attempt || attempt.status !== 'in_progress' || remainingSeconds(attempt, now) === 0) {
    throw new Error('Waktu simulasi telah habis atau percobaan sudah ditutup.');
  }
  if (!attempt.questions.some((question) => question.number === Number(questionNumber))) throw new Error('Nomor soal tidak valid.');
  const answers = { ...attempt.answers };
  if (optionLabel) answers[String(questionNumber)] = optionLabel;
  else delete answers[String(questionNumber)];
  return update('exam_attempts', attemptId, { answers });
}

export async function toggleBookmark(attemptId, questionNumber) {
  const attempt = await getById('exam_attempts', attemptId);
  if (!attempt || attempt.status !== 'in_progress') throw new Error('Percobaan tidak aktif.');
  const current = new Set(attempt.bookmarks ?? []);
  const key = Number(questionNumber);
  current.has(key) ? current.delete(key) : current.add(key);
  return update('exam_attempts', attemptId, { bookmarks: [...current] });
}

export async function finishAttempt(attemptId, { now = Date.now(), timedOut = false } = {}) {
  const attempt = await getById('exam_attempts', attemptId);
  if (!attempt) throw new Error('Percobaan tidak ditemukan.');
  const existing = (await getAll('exam_results')).find((result) => result.attempt_id === attemptId);
  if (existing) return existing;
  const score = { twk: 0, tiu: 0, tkp: 0 };
  let answered = 0;
  const details = {};
  for (const question of attempt.questions) {
    const chosen = question.options.find((item) => item.label === attempt.answers[String(question.number)]);
    if (chosen) answered += 1;
    const points = chosen?.score_weight ?? 0;
    const bucket = question.category.toLowerCase();
    score[bucket] += points;
    const key = `${question.category}:${question.subcategory}`;
    details[key] ??= { category: question.category, subcategory: question.subcategory, total_questions: 0, answered_count: 0, score_obtained: 0, max_possible_score: 0 };
    details[key].total_questions += 1;
    details[key].answered_count += chosen ? 1 : 0;
    details[key].score_obtained += points;
    details[key].max_possible_score += 5;
  }
  const passing = evaluatePassing(attempt.category_snapshot, score);
  const result = await create('exam_results', {
    user_id: attempt.user_id, attempt_id: attemptId, category_code: attempt.category_snapshot.code,
    total_questions: attempt.questions.length, answered_count: answered,
    unanswered_count: attempt.questions.length - answered, ...score,
    total_score: score.twk + score.tiu + score.tkp, passing_grade_met: passing.met,
    passing_status_label: passing.label, evaluation_notes: passing.notes, calculated_at: now
  });
  for (const item of Object.values(details)) {
    await create('exam_result_details', {
      result_id: result.id, ...item,
      percentage: item.max_possible_score ? Math.round((item.score_obtained / item.max_possible_score) * 100) : 0
    });
  }
  await update('exam_attempts', attemptId, { status: timedOut || remainingSeconds(attempt, now) === 0 ? 'timed_out' : 'completed', submitted_at: now });
  await create('audit_logs', { user_id: attempt.user_id, action: 'exam.completed', entity_id: attemptId, created_at: new Date(now).toISOString() });
  return result;
}

export async function listUserResults(userId) {
  return (await getAll('exam_results')).filter((result) => result.user_id === userId).sort((a, b) => b.calculated_at - a.calculated_at);
}
