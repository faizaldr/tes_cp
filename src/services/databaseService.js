import { DATABASE_KEY, readStorage, removeStorage, writeStorage } from './storageService.js';

export const SCHEMA_VERSION = 1;
export const TABLES = [
  'users', 'password_reset_tokens', 'sessions', 'cache', 'cache_locks', 'jobs', 'job_batches', 'failed_jobs',
  'roles', 'permissions', 'permission_role', 'exam_configurations', 'exam_categories', 'user_profiles',
  'question_categories', 'questions', 'question_options', 'question_media', 'question_reviews',
  'exam_schedules', 'exam_sessions', 'exam_attempts', 'exam_attempt_questions', 'exam_answers',
  'exam_bookmarks', 'exam_results', 'exam_result_details', 'audit_logs', 'learning_categories',
  'learning_topics', 'legal_references', 'learning_materials', 'learning_keywords', 'memory_techniques',
  'learning_examples', 'learning_comparisons', 'learning_questions', 'learning_question_options',
  'learning_flashcards', 'learning_material_question', 'learning_material_relations', 'learning_progress',
  'learning_reviews', 'learning_sessions', 'learning_bookmarks', 'learning_content_versions',
  'ai_learning_generations'
];

let databaseCache = null;
let initialization = null;

const clone = (value) => structuredClone(value);

function normalizeDatabase(value) {
  if (!value || value.schemaVersion !== SCHEMA_VERSION || !value.tables || typeof value.tables !== 'object') {
    throw new Error('Versi atau struktur database tidak didukung.');
  }
  const tables = Object.fromEntries(TABLES.map((name) => [name, value.tables[name] ?? []]));
  for (const [name, rows] of Object.entries(tables)) {
    if (!Array.isArray(rows)) throw new Error(`Tabel ${name} harus berupa array.`);
    const ids = new Set();
    for (const row of rows) {
      if (!row || typeof row !== 'object' || row.id === undefined || row.id === null) {
        throw new Error(`Data tabel ${name} harus mempunyai id.`);
      }
      if (ids.has(String(row.id))) throw new Error(`Id duplikat pada tabel ${name}: ${row.id}.`);
      ids.add(String(row.id));
    }
  }
  const userIds = new Set(tables.users.map((row) => String(row.id)));
  const questionIds = new Set(tables.questions.map((row) => String(row.id)));
  if (tables.user_profiles.some((row) => !userIds.has(String(row.user_id)))) {
    throw new Error('Profil merujuk ke akun yang tidak tersedia.');
  }
  if (tables.question_options.some((row) => !questionIds.has(String(row.question_id)))) {
    throw new Error('Pilihan jawaban merujuk ke soal yang tidak tersedia.');
  }
  return { schemaVersion: SCHEMA_VERSION, exportedAt: value.exportedAt ?? null, tables };
}

async function fetchSeed() {
  const response = await fetch(`${import.meta.env.BASE_URL}database/seed.json`);
  if (!response.ok) throw new Error('Data awal tidak dapat dimuat. Coba muat ulang aplikasi.');
  return response.json();
}

export async function initializeDatabase({ seedData, forceReload = false } = {}) {
  if (databaseCache && !forceReload) return clone(databaseCache);
  if (initialization && !forceReload) return initialization;
  initialization = (async () => {
    const stored = readStorage(DATABASE_KEY);
    if (stored && stored.schemaVersion === SCHEMA_VERSION) {
      databaseCache = normalizeDatabase(stored);
    } else {
      const seed = normalizeDatabase(seedData ?? await fetchSeed());
      databaseCache = { ...seed, exportedAt: null };
      writeStorage(DATABASE_KEY, databaseCache);
    }
    return clone(databaseCache);
  })();
  try {
    return await initialization;
  } finally {
    initialization = null;
  }
}

export async function getDatabase() {
  if (!databaseCache) await initializeDatabase();
  return clone(databaseCache);
}

export async function getAll(table) {
  const db = await getDatabase();
  if (!TABLES.includes(table)) throw new Error(`Tabel tidak dikenal: ${table}.`);
  return db.tables[table];
}

export async function getById(table, id) {
  return (await getAll(table)).find((row) => String(row.id) === String(id)) ?? null;
}

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

async function persistTable(table, rows) {
  if (!TABLES.includes(table)) throw new Error(`Tabel tidak dikenal: ${table}.`);
  databaseCache.tables[table] = rows;
  databaseCache.exportedAt = null;
  writeStorage(DATABASE_KEY, databaseCache);
  return clone(rows);
}

export async function create(table, data) {
  const rows = await getAll(table);
  const row = { ...data, id: data.id ?? makeId(), created_at: data.created_at ?? new Date().toISOString() };
  if (rows.some((item) => String(item.id) === String(row.id))) throw new Error('Id sudah digunakan.');
  await persistTable(table, [...rows, row]);
  return clone(row);
}

export async function update(table, id, patch) {
  const rows = await getAll(table);
  const index = rows.findIndex((item) => String(item.id) === String(id));
  if (index < 0) throw new Error('Data yang akan diubah tidak ditemukan.');
  const next = { ...rows[index], ...patch, id: rows[index].id, updated_at: new Date().toISOString() };
  rows[index] = next;
  await persistTable(table, rows);
  return clone(next);
}

export async function remove(table, id) {
  const rows = await getAll(table);
  const next = rows.filter((item) => String(item.id) !== String(id));
  if (next.length === rows.length) return false;
  await persistTable(table, next);
  return true;
}

export async function replaceTable(table, rows) {
  const candidate = normalizeDatabase({ schemaVersion: SCHEMA_VERSION, tables: { ...databaseCache?.tables, [table]: rows } });
  databaseCache = candidate;
  writeStorage(DATABASE_KEY, databaseCache);
  return clone(candidate.tables[table]);
}

export async function search(table, keyword, fields = []) {
  const needle = String(keyword ?? '').trim().toLocaleLowerCase();
  const rows = await getAll(table);
  if (!needle) return rows;
  return rows.filter((row) => (fields.length ? fields : Object.keys(row))
    .some((field) => String(row[field] ?? '').toLocaleLowerCase().includes(needle)));
}

export async function filter(table, criteria = {}) {
  const rows = await getAll(table);
  return rows.filter((row) => Object.entries(criteria).every(([key, value]) => {
    if (value === '' || value === null || value === undefined) return true;
    return String(row[key]) === String(value);
  }));
}

export async function paginate(rows, page = 1, limit = 10) {
  const safeLimit = Math.max(1, Number(limit) || 10);
  const total = rows.length;
  const pages = Math.max(1, Math.ceil(total / safeLimit));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), pages);
  return { data: rows.slice((currentPage - 1) * safeLimit, currentPage * safeLimit), page: currentPage, limit: safeLimit, total, pages };
}

export async function importDatabase(value) {
  const validated = normalizeDatabase(value);
  databaseCache = validated;
  writeStorage(DATABASE_KEY, databaseCache);
  return clone(databaseCache);
}

export async function exportDatabase() {
  const db = await getDatabase();
  return { ...db, exportedAt: new Date().toISOString() };
}

export async function resetDatabase({ seedData } = {}) {
  databaseCache = null;
  initialization = null;
  removeStorage(DATABASE_KEY);
  return initializeDatabase({ seedData, forceReload: true });
}

export function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export const databaseService = { getAll, getById, create, update, remove, search, filter, paginate, importDatabase, exportDatabase, resetDatabase };
