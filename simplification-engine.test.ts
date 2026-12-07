import test from 'node:test';
import assert from 'node:assert/strict';
import './simplification-engine.js';

const engine = (globalThis as unknown as { RRBClerkSimplificationEngine: any }).RRBClerkSimplificationEngine;

test('generateSingleQuestion creates valid 4-option MCQ with PYQ tag & Oral/Pen-Note Speed Coach', () => {
  for (const tier of ['easy', 'moderate', 'hard']) {
    for (let i = 0; i < 30; i++) {
      const q = engine.generateSingleQuestion(tier);
      assert.equal(q.difficulty, tier);
      assert.equal(typeof q.patternId, 'string');
      assert.equal(typeof q.pyqYearTag, 'string');
      assert.equal(Number.isInteger(q.answer), true, `Answer must be integer, got ${q.answer}`);
      assert.equal(q.answer > 0, true, `Answer must be positive, got ${q.answer}`);
      assert.equal(Array.isArray(q.options), true);
      assert.equal(q.options.length, 4, 'Must have exactly 4 options');
      const uniqueOpts = new Set(q.options);
      assert.equal(uniqueOpts.size, 4, `Options must be 4 distinct integers: ${q.options}`);
      assert.equal(q.options[q.correctIndex], q.answer, 'correctIndex must point to exact answer');
      assert.equal(q.aiAnalysis.isClerkCompliant, true);
      assert.equal(q.aiAnalysis.poLevelBlocked, true);
      assert.equal(q.aiAnalysis.complexityScore <= 92, true);

      assert.equal(Boolean(q.speedCoach), true);
      assert.equal(['ORAL', 'PEN_NOTE'].includes(q.speedCoach.solveMode), true);
      assert.equal(typeof q.speedCoach.oralTrick, 'string');
      assert.equal(q.speedCoach.oralTrick.length > 10, true);
      assert.equal(typeof q.speedCoach.noteInstruction, 'string');
      assert.equal(q.speedCoach.noteInstruction.length > 10, true);
      assert.equal(typeof q.speedCoach.unitDigitTip, 'string');
      assert.equal(q.speedCoach.unitDigitTip.length > 10, true);
    }
  }
});

test('all 21 2020-2025 & 6 Dec 2026 (Shift 1-4) RRB Clerk Prelims PYQ patterns generate valid Clerk-level questions', () => {
  const catalogIds = Object.keys(engine.PYQ_PATTERN_CATALOG);
  assert.equal(catalogIds.length, 21);
  for (const pid of catalogIds) {
    const q = engine.generateQuestionByPatternId(pid);
    assert.equal(q.patternId, pid);
    assert.equal(q.options[q.correctIndex], q.answer);
    assert.equal(q.aiAnalysis.isClerkCompliant, true);
  }
});

test('generateQuestionSet supports dec6_2026_special mode for 6 Dec 2026 (All 4 Shifts) & 2025 patterns', () => {
  const specialSet = engine.generateQuestionSet('dec6_2026_special', 12);
  assert.equal(specialSet.length, 12);
  const patternIds = new Set(specialSet.map((q: { patternId: string }) => q.patternId));
  assert.equal(patternIds.has('E6_DEC6_2026_S1_SPLIT_PCT'), true);
  assert.equal(patternIds.has('M6_DEC6_2026_S2_NESTED_SQRT_BRACKET'), true);
  assert.equal(patternIds.has('H6_DEC6_2026_S3_FRAC_PCT_EQ_SQ_MINUS'), true);
  assert.equal(patternIds.has('H7_DEC6_2026_S4_COMMON_FACTOR_DIV'), true);
});

test('analyzeWeaknessProfile identifies wrong, skipped, and slow-calculation patterns with Oral/Pen-Note prescriptions', () => {
  const mockAttempted = [
    {
      patternId: 'M1_CLERK_FRAC_PCT',
      patternName: 'Fraction-to-Percentage Conversion',
      difficulty: 'moderate',
      status: 'wrong',
      timeTakenSec: 28,
      aiAnalysis: { targetSeconds: 20 }
    },
    {
      patternId: 'M3_MIXED_FRAC_SEPARATION',
      patternName: 'Mixed Fraction Separation Method',
      difficulty: 'moderate',
      status: 'correct',
      timeTakenSec: 34,
      aiAnalysis: { targetSeconds: 19 }
    },
    {
      patternId: 'E1_ADD_SUB_3DIGIT',
      patternName: 'Direct 3-Digit Addition & Subtraction',
      difficulty: 'easy',
      status: 'correct',
      timeTakenSec: 11,
      aiAnalysis: { targetSeconds: 15 }
    }
  ];

  const profile = engine.analyzeWeaknessProfile(mockAttempted, null);
  assert.equal(profile.totalTrackedAttempts, 3);
  assert.equal(profile.problemPatterns.length, 2);
  assert.equal(profile.masteredPatterns.length, 1);

  const topProblem = profile.problemPatterns[0];
  assert.equal(topProblem.patternId, 'M1_CLERK_FRAC_PCT');
  assert.equal(topProblem.problemStatus, 'ACCURACY_AND_SPEED_PROBLEM');
  assert.equal(topProblem.aiPrescription.includes('Oral'), true);

  const secondProblem = profile.problemPatterns[1];
  assert.equal(secondProblem.patternId, 'M3_MIXED_FRAC_SEPARATION');
  assert.equal(secondProblem.problemStatus, 'SPEED_PROBLEM');
});

test('generateWeaknessFocusedSet builds a drill strictly from the specified weak patternIds', () => {
  const weakIds = ['E6_DEC6_2026_S1_SPLIT_PCT', 'H7_DEC6_2026_S4_COMMON_FACTOR_DIV'];
  const focusedSet = engine.generateWeaknessFocusedSet(weakIds, 8);
  assert.equal(focusedSet.length, 8);
  for (const q of focusedSet) {
    assert.equal(weakIds.includes(q.patternId), true, `Expected patternId in ${weakIds}, got ${q.patternId}`);
    assert.equal(q.isWeaknessDrillQuestion, true);
  }
});

test('analyzeWeaknessProfile never flags a pattern as Slow Calculation when avgTimeSec <= avgTargetSec (8.7s vs 13s regression)', () => {
  const mockAttempted = [
    {
      patternId: 'E7_DEC6_2026_S1_TWO_SQUARES_DIFF',
      patternName: '6 Dec 2026 Shift 1 & 2: Two Squares Minus ? Equation',
      difficulty: 'easy',
      status: 'correct',
      timeTakenSec: 14.0,
      aiAnalysis: { targetSeconds: 13 }
    },
    {
      patternId: 'E7_DEC6_2026_S1_TWO_SQUARES_DIFF',
      patternName: '6 Dec 2026 Shift 1 & 2: Two Squares Minus ? Equation',
      difficulty: 'easy',
      status: 'correct',
      timeTakenSec: 3.4,
      aiAnalysis: { targetSeconds: 13 }
    }
  ];

  const profile = engine.analyzeWeaknessProfile(mockAttempted, null);
  assert.equal(profile.problemPatterns.length, 0, 'Pattern with 8.7s avg vs 13s target must not be flagged as slow');
  assert.equal(profile.masteredPatterns.length, 1);
  assert.equal(profile.masteredPatterns[0].avgTimeSec, 8.7);
  assert.equal(profile.masteredPatterns[0].avgTargetSec, 13);
  assert.equal(profile.masteredPatterns[0].problemStatus, 'MASTERED');
});

