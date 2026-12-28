import { beforeEach, describe, expect, it } from 'vitest';
import { currentUser, login, logout, register } from '../src/services/authService.js';
import { getAll, initializeDatabase } from '../src/services/databaseService.js';
import { AUTH_SESSION_KEY } from '../src/services/storageService.js';
import { clearBrowserStorage, makeSeed } from './fixtures.js';

describe('browser-only demo authentication', () => {
  beforeEach(async () => {
    clearBrowserStorage();
    await initializeDatabase({ seedData: makeSeed(), forceReload: true });
  });

  it('creates a temporary session for an active seeded account without storing a password', async () => {
    expect(await login('uji@cat.local', 'any-demo-entry', { now: 1000 })).toMatchObject({ id: 'user-1' });
    expect(await currentUser({ now: 1001 })).toMatchObject({ email: 'uji@cat.local' });
    expect(sessionStorage.getItem(AUTH_SESSION_KEY)).not.toContain('any-demo-entry');
    expect((await getAll('users'))[0]).not.toHaveProperty('password');
    expect(await currentUser({ now: 1000 + 4 * 60 * 60 * 1000 + 1 })).toBeNull();
  });

  it('rejects blank credentials, unknown and inactive accounts', async () => {
    await expect(login('', '')).rejects.toThrow('wajib diisi');
    await expect(login('missing@cat.local', 'x')).rejects.toThrow('tidak ditemukan');
    await expect(login('inactive@cat.local', 'x')).rejects.toThrow('tidak ditemukan');
  });

  it('registers a local participant without persisting submitted credentials and logs out', async () => {
    const user = await register({ name: 'Demo Baru', email: 'baru@cat.local', password: 'not-stored', category: 'umum' });
    expect(user.role).toBe('participant');
    expect(await currentUser()).toMatchObject({ id: user.id });
    expect(await getAll('user_profiles')).toHaveLength(2);
    expect((await getAll('users')).find((entry) => entry.id === user.id)).not.toHaveProperty('password');
    logout();
    expect(await currentUser()).toBeNull();
  });
});
