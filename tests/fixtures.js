import { TABLES } from '../src/services/databaseService.js';

export function makeSeed(overrides = {}) {
  const tables = Object.fromEntries(TABLES.map((table) => [table, []]));
  Object.assign(tables, {
    roles: [{ id: 'role-participant', name: 'participant', display_name: 'Peserta' }],
    users: [{ id: 'user-1', name: 'Peserta Uji', email: 'uji@cat.local', role_id: 'role-participant', role: 'participant', is_active: true }],
    user_profiles: [{ id: 'profile-1', user_id: 'user-1', exam_category: 'umum', is_visually_impaired: false }],
    exam_configurations: [{ id: 'config-1', twk_count: 1, tiu_count: 1, tkp_count: 1, default_duration_minutes: 100, disability_blind_duration_minutes: 130, is_active: true }],
    exam_categories: [
      { id: 'category-1', code: 'umum', name: 'Umum', min_twk: 5, min_tiu: 5, min_tkp: 1, min_cumulative: 11, duration_minutes: 100 },
      { id: 'category-netra', code: 'disabilitas_netra', name: 'Netra', min_twk: 0, min_tiu: 0, min_tkp: 0, min_cumulative: null, duration_minutes: 130 }
    ],
    questions: [
      { id: 'q-twk', question_code: 'TWK-1', category: 'TWK', subcategory: 'Integritas', status: 'published', question_text: 'Soal TWK', explanation: 'Penjelasan TWK', options: [{ id: 'a1', label: 'A', text: 'Benar', score_weight: 5, is_correct: true }, { id: 'b1', label: 'B', text: 'Salah', score_weight: 0 }] },
      { id: 'q-tiu', question_code: 'TIU-1', category: 'TIU', subcategory: 'Numerik', status: 'published', question_text: 'Soal TIU', explanation: 'Penjelasan TIU', options: [{ id: 'a2', label: 'A', text: 'Benar', score_weight: 5, is_correct: true }, { id: 'b2', label: 'B', text: 'Salah', score_weight: 0 }] },
      { id: 'q-tkp', question_code: 'TKP-1', category: 'TKP', subcategory: 'Pelayanan Publik', status: 'published', question_text: 'Soal TKP', explanation: 'Penjelasan TKP', options: [{ id: 'a3', label: 'A', text: 'Terbaik', score_weight: 5, is_correct: false }, { id: 'b3', label: 'B', text: 'Baik', score_weight: 4, is_correct: false }] }
    ]
  });
  Object.assign(tables, overrides);
  return { schemaVersion: 1, tables };
}

export function clearBrowserStorage() {
  localStorage.clear();
  sessionStorage.clear();
}
