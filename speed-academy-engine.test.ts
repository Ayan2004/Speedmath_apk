import test from 'node:test';
import assert from 'node:assert/strict';
import './speed-academy-engine.js';

const academy = (globalThis as unknown as { RRBClerkSpeedAcademyEngine: any }).RRBClerkSpeedAcademyEngine;

test('TRICK_CURRICULUM contains 12 authentic 2020-2026 RRB Clerk Prelims tricks split equally across Easy, Moderate, and Hard levels', () => {
  assert.equal(academy.TRICK_CURRICULUM.length, 12);
  for (const level of ['easy', 'moderate', 'hard']) {
    const levelTricks = academy.getTricksByLevel(level);
    assert.equal(levelTricks.length, 4, `Expected 4 tricks for level ${level}`);
    levelTricks.forEach((t: any, idx: number) => {
      assert.equal(t.level, level);
      assert.equal(t.orderInLevel, idx + 1);
      assert.equal(typeof t.title, 'string');
      assert.equal(typeof t.slowSchoolWay, 'string');
      assert.equal(typeof t.fastTopperTrick, 'string');
      assert.equal(typeof t.oralBlueprint, 'string');
      assert.equal(typeof t.penBlueprint, 'string');
      assert.equal(Array.isArray(t.workedExamples), true);
      assert.equal(t.workedExamples.length >= 2, true);
    });
  }
});

test('generatePracticeQuestionForTrick creates valid 4-option MCQs with dynamic step-by-step trick guidance for all 12 tricks', () => {
  for (const trick of academy.TRICK_CURRICULUM) {
    for (let i = 0; i < 15; i++) {
      const q = academy.generatePracticeQuestionForTrick(trick.trickId);
      assert.equal(q.trickId, trick.trickId);
      assert.equal(q.level, trick.level);
      assert.equal(Number.isInteger(q.answer), true);
      assert.equal(q.answer > 0, true, `Answer must be positive integer for ${trick.trickId}, got ${q.answer}`);
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options).size, 4);
      assert.equal(q.options[q.correctIndex], q.answer);
      assert.equal(Array.isArray(q.liveTrickSteps), true);
      assert.equal(q.liveTrickSteps.length, 3);
      assert.equal(typeof q.oralExecutionLine, 'string');
      assert.equal(typeof q.penNoteLine, 'string');
    }
  }
});

test('generatePracticeSetForTrick builds a focused practice set strictly for the taught trick', () => {
  const set = academy.generatePracticeSetForTrick('L1_T1_SPLIT_10_5_QUARTER', 5);
  assert.equal(set.length, 5);
  set.forEach((q: any, idx: number) => {
    assert.equal(q.id, idx + 1);
    assert.equal(q.trickId, 'L1_T1_SPLIT_10_5_QUARTER');
    assert.equal(q.status, 'unanswered');
  });
});

test('updateAcademyProgressProfile accurately classifies MASTERED, SPEED_LAG, and NEEDS_PRACTICE tricks', () => {
  const attempts = [
    // L1_T1 (targetSeconds: 10) -> Fast & Correct -> MASTERED
    { trickId: 'L1_T1_SPLIT_10_5_QUARTER', status: 'correct', timeTakenSec: 7.2, targetSeconds: 10 },
    { trickId: 'L1_T1_SPLIT_10_5_QUARTER', status: 'correct', timeTakenSec: 8.4, targetSeconds: 10 },
    // L1_T2 (targetSeconds: 10) -> Accurate but slow (15.5s avg > 10s) -> SPEED_LAG
    { trickId: 'L1_T2_PERCENT_SWAP_FLIP', status: 'correct', timeTakenSec: 15.0, targetSeconds: 10 },
    { trickId: 'L1_T2_PERCENT_SWAP_FLIP', status: 'correct', timeTakenSec: 16.0, targetSeconds: 10 },
    // L2_T1 (targetSeconds: 12) -> Wrong answers (50% accuracy) -> NEEDS_PRACTICE
    { trickId: 'L2_T1_CLERK_RECIPROCAL_FRAC_PCT', status: 'wrong', timeTakenSec: 11.0, targetSeconds: 12 },
    { trickId: 'L2_T1_CLERK_RECIPROCAL_FRAC_PCT', status: 'correct', timeTakenSec: 9.0, targetSeconds: 12 }
  ];

  const profile = academy.updateAcademyProgressProfile(attempts, null);
  assert.equal(profile.totalPracticeSolved, 6);
  assert.equal(profile.masteredCount, 1);

  const s1 = profile.trickSummaries.find((s: any) => s.trickId === 'L1_T1_SPLIT_10_5_QUARTER');
  assert.equal(s1.masteryStatus, 'MASTERED');
  assert.equal(s1.avgTimeSec, 7.8);

  const s2 = profile.trickSummaries.find((s: any) => s.trickId === 'L1_T2_PERCENT_SWAP_FLIP');
  assert.equal(s2.masteryStatus, 'SPEED_LAG');
  assert.equal(s2.avgTimeSec, 15.5);

  const s3 = profile.trickSummaries.find((s: any) => s.trickId === 'L2_T1_CLERK_RECIPROCAL_FRAC_PCT');
  assert.equal(s3.masteryStatus, 'NEEDS_PRACTICE');
  assert.equal(s3.accuracyPct, 50);

  // AI Booster set should prioritize weak/slow tricks (L2_T1 and L1_T2)
  const boosterSet = academy.generateAiBoosterPracticeSet(profile, 'easy', 6);
  assert.equal(boosterSet.length, 6);
  for (const q of boosterSet) {
    assert.equal(['L2_T1_CLERK_RECIPROCAL_FRAC_PCT', 'L1_T2_PERCENT_SWAP_FLIP'].includes(q.trickId), true);
  }
});
