import { beforeEach, describe, expect, it } from 'vitest';
import { finishAttempt, remainingSeconds, saveAnswer, startAttempt } from '../src/services/examService.js';
import { getAll, initializeDatabase } from '../src/services/databaseService.js';
import { clearBrowserStorage, makeSeed } from './fixtures.js';

describe('CAT attempt lifecycle', () => {
  beforeEach(async () => {
    clearBrowserStorage();
    await initializeDatabase({ seedData: makeSeed(), forceReload: true });
  });

  it('starts a full composition snapshot and resumes the persisted timer', async () => {
    const attempt = await startAttempt('user-1', { now: 1_000 });
    expect(attempt.questions.map((question) => question.category)).toEqual(['TWK', 'TIU', 'TKP']);
    expect(attempt.duration_minutes).toBe(100);
    expect(remainingSeconds(attempt, 2_000)).toBe(5999);
    expect(await startAttempt('user-1', { now: 5_000 })).toMatchObject({ id: attempt.id });
  });

  it('uses the longer netra profile duration', async () => {
    clearBrowserStorage();
    const seed = makeSeed({
      user_profiles: [{ id: 'profile-1', user_id: 'user-1', exam_category: 'disabilitas_netra', is_visually_impaired: true }]
    });
    await initializeDatabase({ seedData: seed, forceReload: true });
    expect((await startAttempt('user-1', { now: 1_000 })).duration_minutes).toBe(130);
  });

  it('saves answers and produces immutable weighted results', async () => {
    const attempt = await startAttempt('user-1', { now: 1_000 });
    await saveAnswer(attempt.id, 1, 'A', { now: 2_000 });
    await saveAnswer(attempt.id, 2, 'A', { now: 2_000 });
    await saveAnswer(attempt.id, 3, 'A', { now: 2_000 });
    const result = await finishAttempt(attempt.id, { now: 3_000 });
    expect(result).toMatchObject({ total_score: 15, answered_count: 3, passing_grade_met: true });
    expect((await finishAttempt(attempt.id, { now: 4_000 })).id).toBe(result.id);
    expect((await getAll('exam_attempts'))[0].status).toBe('completed');
    await expect(saveAnswer(attempt.id, 1, 'B', { now: 5_000 })).rejects.toThrow('ditutup');
  });

  it('scores an unanswered TKP item as zero and discloses a failed threshold', async () => {
    const attempt = await startAttempt('user-1', { now: 1_000 });
    await saveAnswer(attempt.id, 1, 'A', { now: 2_000 });
    const result = await finishAttempt(attempt.id, { now: 3_000 });
    expect(result).toMatchObject({ total_score: 5, answered_count: 1, unanswered_count: 2, passing_grade_met: false });
  });
});
