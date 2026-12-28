import { beforeEach, describe, expect, it } from 'vitest';
import {
  create, filter, getAll, importDatabase, initializeDatabase, paginate,
  remove, resetDatabase, search, update
} from '../src/services/databaseService.js';
import { DATABASE_KEY } from '../src/services/storageService.js';
import { clearBrowserStorage, makeSeed } from './fixtures.js';

describe('versioned local database', () => {
  beforeEach(() => {
    clearBrowserStorage();
  });

  it('initializes once and keeps changed data across reinitialization', async () => {
    const seed = makeSeed();
    await initializeDatabase({ seedData: seed, forceReload: true });
    await create('users', { id: 'user-2', email: 'new@cat.local', role: 'participant' });
    await initializeDatabase({ seedData: makeSeed({ users: [] }), forceReload: true });
    expect((await getAll('users')).map((user) => user.id)).toContain('user-2');
    expect(localStorage.getItem(DATABASE_KEY)).toContain('user-2');
  });

  it('supports CRUD, search, filter and bounded pagination', async () => {
    await initializeDatabase({ seedData: makeSeed(), forceReload: true });
    const row = await create('learning_categories', { name: 'Pancasila', status: 'published' });
    expect((await search('learning_categories', 'pan', ['name'])).map((item) => item.id)).toContain(row.id);
    expect(await filter('learning_categories', { status: 'published' })).toHaveLength(1);
    await update('learning_categories', row.id, { name: 'Wawasan Kebangsaan' });
    expect((await getAll('learning_categories'))[0].name).toBe('Wawasan Kebangsaan');
    expect(await paginate(await getAll('learning_categories'), 99, 1)).toMatchObject({ page: 1, total: 1, pages: 1 });
    expect(await remove('learning_categories', row.id)).toBe(true);
    expect(await getAll('learning_categories')).toEqual([]);
  });

  it('rejects duplicate ids and invalid imports without replacing stored data', async () => {
    const seed = makeSeed();
    await initializeDatabase({ seedData: seed, forceReload: true });
    await expect(create('users', { id: 'user-1', email: 'duplicate@cat.local' })).rejects.toThrow('Id sudah digunakan');
    await expect(importDatabase({ schemaVersion: 99, tables: {} })).rejects.toThrow('Versi atau struktur');
    expect(await getAll('users')).toHaveLength(1);
  });

  it('validates key relationships in imported JSON', async () => {
    await initializeDatabase({ seedData: makeSeed(), forceReload: true });
    const invalid = makeSeed({ user_profiles: [{ id: 'orphan', user_id: 'missing-user' }] });
    await expect(importDatabase(invalid)).rejects.toThrow('Profil merujuk');
  });

  it('reset only removes the app database and restores seed state', async () => {
    const seed = makeSeed();
    localStorage.setItem('another-app:settings', 'keep');
    await initializeDatabase({ seedData: seed, forceReload: true });
    await create('users', { id: 'temporary', email: 'temp@cat.local' });
    await resetDatabase({ seedData: seed });
    expect(await getAll('users')).toHaveLength(1);
    expect(localStorage.getItem('another-app:settings')).toBe('keep');
  });
});
