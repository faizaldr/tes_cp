import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const seed = JSON.parse(await readFile(resolve(root, 'public/database/seed.json'), 'utf8'));
const manifest = JSON.parse(await readFile(resolve(root, 'public/database/manifest.json'), 'utf8'));
const errors = [];
if (seed.schemaVersion !== manifest.schemaVersion) errors.push('schema version mismatch');
for (const table of manifest.tables) if (!Array.isArray(seed.tables[table])) errors.push(`missing table array: ${table}`);
const questions = seed.tables.questions;
if (questions.length !== 300) errors.push(`expected 300 questions, got ${questions.length}`);
const counts = { TWK: 0, TIU: 0, TKP: 0 };
const correctDist = { A: 0, B: 0, C: 0, D: 0, E: 0 };
const seenTexts = new Set();
for (const question of questions) {
  counts[question.category] = (counts[question.category] ?? 0) + 1;
  const normalizedText = String(question.question_text ?? '').trim().toLowerCase();
  if (seenTexts.has(normalizedText)) errors.push(`duplicate question text: ${question.question_code}`);
  seenTexts.add(normalizedText);
  if (!Array.isArray(question.options) || question.options.length !== 5) {
    errors.push(`${question.question_code}: must contain exactly 5 options`);
    continue;
  }
  if (new Set(question.options.map((opt) => String(opt.text).trim())).size !== 5) {
    errors.push(`${question.question_code}: duplicate option text found`);
  }
  if (question.category === 'TKP') {
    const weights = question.options.map((opt) => opt.score_weight).sort((a, b) => a - b).join(',');
    if (weights !== '1,2,3,4,5') errors.push(`${question.question_code}: TKP weights must be 1..5, got ${weights}`);
    const best = question.options.find((opt) => opt.score_weight === 5);
    if (best) correctDist[best.label] += 1;
  } else {
    const correct = question.options.filter((opt) => opt.is_correct && opt.score_weight === 5);
    if (correct.length !== 1) errors.push(`${question.question_code}: must have exactly 1 correct option with weight 5`);
    else correctDist[correct[0].label] += 1;
  }
}
if (counts.TWK !== 80 || counts.TIU !== 100 || counts.TKP !== 120) {
  errors.push(`unexpected category breakdown: TWK=${counts.TWK}, TIU=${counts.TIU}, TKP=${counts.TKP}`);
}
if (Object.values(correctDist).some((count) => count < 40)) {
  errors.push(`unbalanced correct answer distribution: ${JSON.stringify(correctDist)}`);
}
if (seed.tables.users.some((user) => Object.hasOwn(user, 'password') || Object.hasOwn(user, 'password_hash'))) errors.push('seed data must not include passwords');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Seed valid: schema v${seed.schemaVersion}, ${manifest.tables.length} tables, ${questions.length} questions (TWK=${counts.TWK}, TIU=${counts.TIU}, TKP=${counts.TKP}), key distribution=${JSON.stringify(correctDist)}, no password fields.`);
}
