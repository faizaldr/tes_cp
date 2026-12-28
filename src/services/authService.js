import { AUTH_SESSION_KEY, readStorage, removeStorage, writeStorage } from './storageService.js';
import { create, getAll, getById } from './databaseService.js';

const SESSION_TTL_MS = 4 * 60 * 60 * 1000;

export async function login(email, password, { now = Date.now() } = {}) {
  if (!String(email).trim() || !String(password).trim()) throw new Error('Email dan kata sandi wajib diisi.');
  const user = (await getAll('users')).find((item) => item.email.toLowerCase() === email.trim().toLowerCase());
  if (!user || !user.is_active) throw new Error('Akun tidak ditemukan atau tidak aktif pada data demo ini.');
  const session = { userId: user.id, expiresAt: now + SESSION_TTL_MS, mode: 'demo' };
  writeStorage(AUTH_SESSION_KEY, session, globalThis.sessionStorage);
  return user;
}

export async function register({ name, email, password, category = 'umum' }) {
  const normalizedEmail = String(email ?? '').trim().toLowerCase();
  if (!String(name ?? '').trim() || !normalizedEmail || !String(password ?? '').trim()) {
    throw new Error('Nama, email, dan kata sandi wajib diisi.');
  }
  if ((await getAll('users')).some((user) => user.email.toLowerCase() === normalizedEmail)) {
    throw new Error('Email tersebut sudah terdaftar pada data lokal.');
  }
  const user = await create('users', {
    name: String(name).trim(), email: normalizedEmail, role_id: 'role-participant', role: 'participant',
    is_active: true, is_demo: true
  });
  await create('user_profiles', { user_id: user.id, exam_category: category, is_visually_impaired: false });
  await login(normalizedEmail, password);
  return user;
}

export async function currentUser({ now = Date.now() } = {}) {
  const session = readStorage(AUTH_SESSION_KEY, globalThis.sessionStorage);
  if (!session || session.expiresAt <= now) {
    removeStorage(AUTH_SESSION_KEY, globalThis.sessionStorage);
    return null;
  }
  const user = await getById('users', session.userId);
  return user?.is_active ? user : null;
}

export function logout() {
  removeStorage(AUTH_SESSION_KEY, globalThis.sessionStorage);
}
