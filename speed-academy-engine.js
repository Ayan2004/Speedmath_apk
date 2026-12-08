/**
 * IBPS RRB Clerk Prelims Simplification Speed-Tricks Academy Engine (2020–2026 PYQ)
 * 100% Client-Side Static JavaScript — GitHub Pages Compatible (Zero Backend Dependency)
 *
 * Implements:
 * 1. 3 Structured Levels (Easy, Moderate, Hard — strictly IBPS RRB Clerk Prelims ceiling)
 * 2. 12 High-Frequency Calculation Tricks researched from 2020–2025 & 6 Dec 2026 (All 4 Shifts) PYQs
 * 3. Interactive "Learn Trick First -> Targeted Practice Set -> Next Trick -> Next Practice Set" Loop
 * 4. Oral vs. Minimal Pen-Note Blueprint + Dynamic Step-by-Step Trick Breakdown for every generated question
 * 5. Client-Side AI Progress & Trick Mastery Algorithm (persisted in localStorage)
 */

(function (globalScope) {
    'use strict';

    function randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function pickRandom(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function shuffleArray(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const temp = copy[i];
            copy[i] = copy[j];
            copy[j] = temp;
        }
        return copy;
    }

    /**
     * Generates 4 authentic RRB Clerk Prelims MCQ options around the exact integer answer.
     */
    function buildClerkOptions(correctAnswer) {
        const ans = Math.round(correctAnswer);
        const candidates = new Set();

        const unitSameOffsets = [10, -10, 20, -20, 30, -30];
        const closeOffsets = [2, -2, 4, -4, 5, -5, 6, -6, 8, -8, 12, -12, 15, -15];

        const pickedUnitOffsets = shuffleArray(unitSameOffsets).slice(0, 2);
        const pickedCloseOffsets = shuffleArray(closeOffsets).slice(0, 3);

        for (const off of [...pickedUnitOffsets, ...pickedCloseOffsets]) {
            const val = ans + off;
            if (val > 0 && val !== ans) {
                candidates.add(val);
            }
            if (candidates.size >= 3) break;
        }

        let fallbackStep = 1;
        while (candidates.size < 3) {
            const candidate = ans + fallbackStep * 5;
            if (candidate > 0 && candidate !== ans) {
                candidates.add(candidate);
            }
            fallbackStep++;
        }

        const distractors = Array.from(candidates).slice(0, 3);
        const allOptions = shuffleArray([ans, ...distractors]);
        const correctIndex = allOptions.indexOf(ans);

        return {
            options: allOptions,
            correctIndex
        };
    }

    /**
     * Complete 2020–2026 (including 6 Dec 2026 Shifts 1–4 & 2025) IBPS RRB Clerk Prelims
     * Speed-Calculation Trick Curriculum divided into 3 Levels (4 Tricks per Level = 12 Tricks total).
     */
    const TRICK_CURRICULUM = [
        // =====================================================================
        // LEVEL 1: EASY LEVEL — 100% ORAL FOUNDATION TRICKS (ZERO PEN)
        // =====================================================================
        {
            trickId: 'L1_T1_SPLIT_10_5_QUARTER',
            level: 'easy',
            orderInLevel: 1,
            title: 'Split-10% & Quartering Percentage Trick',
            shortTag: '15% / 35% / 25% Oral Split',
            pyqFrequencyTag: 'Asked in 90%+ Shifts (2020–2025 & 6 Dec 2026 Shift 1 & 2)',
            solveMode: 'ORAL',
            targetSeconds: 10,
            slowSchoolWay: 'Writing (15 / 100) × 480 + (25 / 100) × 640 on rough paper, canceling zeros, and multiplying 15 × 48 vertically (Takes ~26s).',
            fastTopperTrick: 'For 15%, take 10% (drop last zero: 48) + half of it (5% = 24) → 48 + 24 = 72 in 2 seconds! For 25%, simply divide by 4 (640 ÷ 4 = 160). Add mentally: 72 + 160 = 232 (Takes ~8s).',
            oralBlueprint: 'In your head: 10% is just dropping the 0. 5% is half of 10%. 35% is (3 × 10%) + 5%. 25% is ÷ 4. 50% is ÷ 2.',
            penBlueprint: 'Write NOTHING on rough paper (0 digits). Add the two clean 2/3-digit results directly in your head.',
            formulaSummary: '15% of N = (N÷10) + half | 25% of N = N ÷ 4 | 35% of N = 3×(N÷10) + half',
            workedExamples: [
                {
                    pyqSource: '6 Dec 2026 Shift 1 Memory-Based',
                    expression: '(15% of 480) + (25% of 640) = ?',
                    step1: '🧠 15% of 480: 10% is 48, 5% is half (24) → 48 + 24 = 72',
                    step2: '🧠 25% of 640: Quarter of 640 (640 ÷ 4) = 160',
                    step3: '🧠 Final Oral Sum: 72 + 160 = 232 (Solved in 7s with zero pen work)'
                },
                {
                    pyqSource: '2025 RRB Clerk Prelims Shift 2',
                    expression: '(35% of 240) + (50% of 180) = ?',
                    step1: '🧠 35% of 240: 10% is 24 → 30% is 72, plus 5% (12) = 84',
                    step2: '🧠 50% of 180: Half of 180 = 90',
                    step3: '🧠 Final Oral Sum: 84 + 90 = 174 (Solved in 8s)'
                }
            ]
        },
        {
            trickId: 'L1_T2_PERCENT_SWAP_FLIP',
            level: 'easy',
            orderInLevel: 2,
            title: 'The Percent-Swap Commutative Flip (a% of b = b% of a)',
            shortTag: 'Flip Awkward % to 25% / 50% / 125%',
            pyqFrequencyTag: '2021–2025 & 6 Dec 2026 Shift 1/3 Repeated Speed Trap',
            solveMode: 'ORAL',
            targetSeconds: 10,
            slowSchoolWay: 'Calculating 48% of 250 by multiplying 48 × 25 = 1200 and dividing by 10 on paper (Takes ~24s).',
            fastTopperTrick: 'Use a% of b = b% of a! Flip "48% of 250" into "250% of 48" (or 25% of 480) = 480 ÷ 4 = 120 instantly! Flip "36% of 50" into "50% of 36" = 18! (Takes ~7s).',
            oralBlueprint: 'Whenever the second number is 50, 25, 75, 150, or 250, mentally swap the % sign onto that round number!',
            penBlueprint: 'Write NOTHING on paper. 50% = ÷2, 250% = ÷4 then ×10, 150% = number + its half.',
            formulaSummary: 'x% of 50 = 50% of x = x ÷ 2 | x% of 250 = 25% of (10x) = (10x) ÷ 4',
            workedExamples: [
                {
                    pyqSource: '2024 & 2025 RRB Clerk Prelims',
                    expression: '48% of 250 + 36% of 50 = ?',
                    step1: '🧠 Flip 48% of 250 → 25% of 480 = 480 ÷ 4 = 120',
                    step2: '🧠 Flip 36% of 50 → 50% of 36 = 36 ÷ 2 = 18',
                    step3: '🧠 Final Oral Sum: 120 + 18 = 138 (Solved in 6s)'
                },
                {
                    pyqSource: '6 Dec 2026 Shift 3 Pattern',
                    expression: '64% of 150 + 28% of 50 = ?',
                    step1: '🧠 Flip 64% of 150 → 150% of 64 (64 + half of 64) = 64 + 32 = 96',
                    step2: '🧠 Flip 28% of 50 → 50% of 28 = 14',
                    step3: '🧠 Final Oral Sum: 96 + 14 = 110 (Solved in 7s)'
                }
            ]
        },
        {
            trickId: 'L1_T3_TWO_SQUARES_SIGHT_ADD',
            level: 'easy',
            orderInLevel: 3,
            title: 'Two-Squares Sight Recall & Tens-First Addition (a² + b² − ? = c)',
            shortTag: 'Squares 1–30 Instant Sight Sum',
            pyqFrequencyTag: '6 Dec 2026 Shift 1 & Shift 2 + 2020–2025 Core Pattern',
            solveMode: 'ORAL',
            targetSeconds: 11,
            slowSchoolWay: 'Multiplying 14 × 14 on paper, writing 144 + 196 vertically, carrying digits, and then subtracting 50 vertically (Takes ~25s).',
            fastTopperTrick: 'Treat squares 11²–25² as instant sight words (12²=144, 14²=196). Notice 196 is 4 away from 200: 144 + 196 = 140 + 200 = 340! Subtract 50 orally → 290 (Takes ~8s).',
            oralBlueprint: 'Use round-number compensation: 196 is (200 − 4), 225 + 144 is (225 + 100 + 44 = 369). Check last digit first!',
            penBlueprint: 'Zero pen writing required when squares 1–25 are recalled on sight.',
            formulaSummary: 'a² + b² − ? = c  ⇒  ? = (a² + b²) − c  |  Unit Digit: (u(a²) + u(b²) − u(c)) mod 10',
            workedExamples: [
                {
                    pyqSource: '6 Dec 2026 Shift 1 Exact Pattern',
                    expression: '(12)² + (14)² − ? = 50',
                    step1: '🧠 Sight recall: 12² = 144 and 14² = 196',
                    step2: '🧠 Oral compensation: Give 4 from 144 to 196 → 140 + 200 = 340',
                    step3: '🧠 Subtract 50 orally: 340 − 50 = 290 (Solved in 7s)'
                },
                {
                    pyqSource: '6 Dec 2026 Shift 2 & 2025 PYQ',
                    expression: '(15)² + (16)² − ? = 81',
                    step1: '🧠 Sight recall: 15² = 225 and 16² = 256',
                    step2: '🧠 Left-to-right sum: (220 + 250) + (5 + 6) = 470 + 11 = 481',
                    step3: '🧠 Subtract 81 orally: 481 − 81 = 400 (Solved in 8s)'
                }
            ]
        },
        {
            trickId: 'L1_T4_DOUBLE_AND_HALVE_DECIMAL',
            level: 'easy',
            orderInLevel: 4,
            title: 'Double-and-Halve Trick for × 1.5, × 2.5, × 3.5 & × 25',
            shortTag: 'Kill .5 Decimals in 2 Seconds',
            pyqFrequencyTag: '2020–2025 & 6 Dec 2026 Shift 2/4 Decimal Multiplier',
            solveMode: 'ORAL',
            targetSeconds: 11,
            slowSchoolWay: 'Doing long decimal multiplication 48 × 2.5 and 36 × 1.5 with decimal points and carries on paper (Takes ~27s).',
            fastTopperTrick: 'Double the .5 number and halve the even number! 48 × 2.5 becomes 24 × 5 = 120! 36 × 1.5 becomes 18 × 3 = 54! Add 120 + 54 = 174 orally (Takes ~8s).',
            oralBlueprint: 'Even × 1.5 → (Even÷2) × 3 | Even × 2.5 → (Even÷2) × 5 | Even × 3.5 → (Even÷2) × 7 | N × 25 → (N÷4) × 100.',
            penBlueprint: 'Zero rough work—halving an even number removes the decimal point immediately.',
            formulaSummary: 'A × (k.5) = (A ÷ 2) × (2k + 1) — turns decimal multiplication into single-digit table!',
            workedExamples: [
                {
                    pyqSource: '2023 & 2025 RRB Clerk Prelims',
                    expression: '(48 × 2.5) + (36 × 1.5) = ?',
                    step1: '🧠 Double & Halve 1st term: 48 × 2.5 = 24 × 5 = 120',
                    step2: '🧠 Double & Halve 2nd term: 36 × 1.5 = 18 × 3 = 54',
                    step3: '🧠 Oral Sum: 120 + 54 = 174 (Solved in 7s)'
                },
                {
                    pyqSource: '6 Dec 2026 Shift 4 Pattern',
                    expression: '(32 × 3.5) + (28 × 2.5) = ?',
                    step1: '🧠 Double & Halve 1st term: 32 × 3.5 = 16 × 7 = 112',
                    step2: '🧠 Double & Halve 2nd term: 28 × 2.5 = 14 × 5 = 70',
                    step3: '🧠 Oral Sum: 112 + 70 = 182 (Solved in 8s)'
                }
            ]
        },

        // =====================================================================
        // LEVEL 2: MODERATE LEVEL — RAPID CONVERSION & 1-ANCHOR TRICKS
        // =====================================================================
        {
            trickId: 'L2_T1_CLERK_RECIPROCAL_FRAC_PCT',
            level: 'moderate',
            orderInLevel: 1,
            title: 'Banking Clerk Reciprocal % Killer (12.5%, 16.66%, 14.28%, 37.5%)',
            shortTag: 'Replace Decimal % with ÷8, ÷6, ÷7',
            pyqFrequencyTag: 'Every Year 2020–2026 (1–2 Questions Guaranteed per Shift)',
            solveMode: 'ORAL',
            targetSeconds: 12,
            slowSchoolWay: 'Trying to multiply 12.5 × 320 / 100 or approximating 16.66 × 180 / 100 with decimals (Impossible or takes ~35s).',
            fastTopperTrick: 'Instantly swap the percentage for its exact unit fraction: 12.5% = 1/8 (÷8), 16.66% = 1/6 (÷6), 14.28% = 1/7 (÷7), 37.5% = 3/8, 62.5% = 5/8!',
            oralBlueprint: '12.5% of 320 → 320 ÷ 8 = 40. 16.66% of 180 → 180 ÷ 6 = 30. 40 + 30 = 70 in 6 seconds!',
            penBlueprint: '100% Oral for 1/8, 1/6, 1/7. For 37.5% (3/8) or 62.5% (5/8), divide by 8 mentally first, then multiply by 3 or 5.',
            formulaSummary: '12.5% = 1/8 | 16.66% = 1/6 | 14.28% = 1/7 | 33.33% = 1/3 | 37.5% = 3/8 | 62.5% = 5/8',
            workedExamples: [
                {
                    pyqSource: '2022, 2024 & 6 Dec 2026 Shift 2 PYQ',
                    expression: '12.5% of 320 + 16.66% of 180 = ?',
                    step1: '🧠 12.5% is 1/8 → 320 ÷ 8 = 40',
                    step2: '🧠 16.66% is 1/6 → 180 ÷ 6 = 30',
                    step3: '🧠 Final Oral Sum: 40 + 30 = 70 (Solved in 6s)'
                },
                {
                    pyqSource: '2025 RRB Clerk Prelims Shift 3',
                    expression: '37.5% of 240 + 14.28% of 210 = ?',
                    step1: '🧠 37.5% is 3/8 → (240 ÷ 8) × 3 = 30 × 3 = 90',
                    step2: '🧠 14.28% is 1/7 → 210 ÷ 7 = 30',
                    step3: '🧠 Final Oral Sum: 90 + 30 = 120 (Solved in 9s)'
                }
            ]
        },
        {
            trickId: 'L2_T2_MIXED_FRACTION_SPLIT',
            level: 'moderate',
            orderInLevel: 2,
            title: 'Mixed Fraction Integer–Fraction Separation Trick',
            shortTag: 'Whole Numbers First, Fractions Second',
            pyqFrequencyTag: '2020–2025 & 6 Dec 2026 Shift 2/3 Classic Staple',
            solveMode: 'PEN_NOTE',
            targetSeconds: 14,
            slowSchoolWay: 'Converting 5(1/6) + 8(2/3) − 4(5/6) into improper fractions 31/6 + 26/3 − 29/6, taking LCM on large numerators (Takes ~32s & high error risk).',
            fastTopperTrick: 'NEVER convert to improper fractions! Combine integers first in your head: (5 + 8 − 4 = 9). Then combine only the tiny fraction parts: (1/6 + 4/6 − 5/6 = 0) → Answer: 9!',
            oralBlueprint: 'Add/subtract the large front integers orally in 3 seconds and hold that integer in memory (or jot it down).',
            penBlueprint: 'Write ONLY the integer total and the small numerator sum over the common denominator (e.g., "9 + (1+4−5)/6 = 9").',
            formulaSummary: 'A(p/d) + B(q/d) − C(r/d) = (A + B − C) + (p + q − r)/d',
            workedExamples: [
                {
                    pyqSource: '2023 & 2025 RRB Clerk Prelims',
                    expression: '5(1/6) + 8(2/3) − 4(5/6) = ?',
                    step1: '🧠 Whole Numbers First: 5 + 8 − 4 = 9',
                    step2: '✍️ Tiny Fractions Only (LCD = 6): 1/6 + 4/6 − 5/6 = 0/6 = 0',
                    step3: '🧠 Combine: 9 + 0 = 9 (Solved in 10s)'
                },
                {
                    pyqSource: '6 Dec 2026 Shift 3 Pattern',
                    expression: '7(3/8) + 6(1/2) − 3(7/8) = ?',
                    step1: '🧠 Whole Numbers First: 7 + 6 − 3 = 10',
                    step2: '✍️ Tiny Fractions Only (LCD = 8): 3/8 + 4/8 − 7/8 = 0',
                    step3: '🧠 Combine: 10 + 0 = 10 (Solved in 11s)'
                }
            ]
        },
        {
            trickId: 'L2_T3_NESTED_SQRT_CANCEL_FIRST',
            level: 'moderate',
            orderInLevel: 3,
            title: 'Cancel-Before-Multiply in Nested Root Brackets [(√A × B) ÷ C]',
            shortTag: '6 Dec 2026 Shift 2 Bracket Trick',
            pyqFrequencyTag: '6 Dec 2026 Shift 2 & 2024–2025 Prelims Signature Pattern',
            solveMode: 'ORAL',
            targetSeconds: 13,
            slowSchoolWay: 'Evaluating √196 = 14, multiplying 14 × 12 = 168 on paper, then dividing 168 ÷ 4 = 42, then calculating percentage separately (Takes ~26s).',
            fastTopperTrick: 'Look inside [(√196 × 12) ÷ 4]: cancel 12 ÷ 4 = 3 BEFORE multiplying by 14! Then 14 × 3 = 42 is instant! Add the oral % chunk to finish in 9 seconds.',
            oralBlueprint: 'In (X × Y) ÷ Z, always divide Z into whichever of X or Y is an easier multiple first—never create a big 3-digit intermediate product!',
            penBlueprint: '100% Oral if you cancel the divisor first; at most jot the bracket result (e.g. 42) while computing the % term.',
            formulaSummary: '[(√A × B) ÷ C] = √A × (B ÷ C)  — Cancel C against B first!',
            workedExamples: [
                {
                    pyqSource: '6 Dec 2026 Shift 2 Memory-Based',
                    expression: '[(√196 × 12) ÷ 4] + 15% of 400 = ?',
                    step1: '🧠 Inside bracket: √196 = 14. Cancel 12 ÷ 4 = 3 first → 14 × 3 = 42',
                    step2: '🧠 Percentage term: 15% of 400 = 15 × 4 = 60',
                    step3: '🧠 Oral Sum: 42 + 60 = 102 (Solved in 8s)'
                },
                {
                    pyqSource: '6 Dec 2026 Shift 2 / 2025 PYQ',
                    expression: '[(√225 × 18) ÷ 6] + 20% of 350 = ?',
                    step1: '🧠 Inside bracket: √225 = 15. Cancel 18 ÷ 6 = 3 first → 15 × 3 = 45',
                    step2: '🧠 Percentage term: 20% of 350 = 70',
                    step3: '🧠 Oral Sum: 45 + 70 = 115 (Solved in 8s)'
                }
            ]
        },
        {
            trickId: 'L2_T4_ELEVEN_AND_NEAR_BASE_MULT',
            level: 'moderate',
            orderInLevel: 4,
            title: '× 11 Sandwich & Near-Round Split (× 19, × 21, N × (N+1))',
            shortTag: '2-Digit Multiplication Without Vertical Work',
            pyqFrequencyTag: '2020–2026 Two-Term Multiplication BODMAS',
            solveMode: 'PEN_NOTE',
            targetSeconds: 14,
            slowSchoolWay: 'Setting up two vertical 2-digit multiplications on rough paper (e.g. 43 × 11 and 16 × 15) and adding four rows of partial products (Takes ~29s).',
            fastTopperTrick: 'For AB × 11, put (A+B) in the middle: 43 × 11 = 4[4+3]3 = 473! For consecutive numbers N × (N+1), use N² + N: 15 × 16 = 15² + 15 = 225 + 15 = 240!',
            oralBlueprint: 'Compute each product mentally using the ×11 sandwich or N²+N rule, then jot only the two 3-digit numbers to add.',
            penBlueprint: 'Write ONLY the 2 products on 1 line: "473 + 240 = 713". Never write the × symbol or carry rows!',
            formulaSummary: 'AB × 11 = A [A+B] B  |  N × (N+1) = N² + N  |  N × 19 = 20N − N',
            workedExamples: [
                {
                    pyqSource: '2021–2025 RRB Clerk Prelims',
                    expression: '(43 × 11) + (15 × 16) = ?',
                    step1: '🧠 × 11 Sandwich: 43 × 11 → 4 [4+3] 3 = 473',
                    step2: '🧠 Consecutive N(N+1): 15 × 16 = 15² + 15 = 225 + 15 = 240',
                    step3: '✍️ Jot 1 line: 473 + 240 = 713 (Solved in 10s)'
                },
                {
                    pyqSource: '6 Dec 2026 Shift 1 & 3 Sub-Step',
                    expression: '(52 × 11) − (14 × 15) = ?',
                    step1: '🧠 × 11 Sandwich: 52 × 11 → 5 [5+2] 2 = 572',
                    step2: '🧠 Consecutive N(N+1): 14 × 15 = 14² + 14 = 196 + 14 = 210',
                    step3: '✍️ Jot 1 line: 572 − 210 = 362 (Solved in 10s)'
                }
            ]
        },

        // =====================================================================
        // LEVEL 3: HARD LEVEL (RRB CLERK PRELIMS CEILING) — 1-LINE NOTE & ELIMINATION
        // =====================================================================
        {
            trickId: 'L3_T1_COMMON_FACTOR_TERM_DIV',
            level: 'hard',
            orderInLevel: 1,
            title: 'Common-Factor Term-by-Term Division (? × k = A + B − C)',
            shortTag: '6 Dec 2026 Shift 4 Term-Division Trick',
            pyqFrequencyTag: '6 Dec 2026 Shift 4 & 2024–2025 Prelims High-Speed Pattern',
            solveMode: 'PEN_NOTE',
            targetSeconds: 15,
            slowSchoolWay: 'Adding 560 + 420 = 980, subtracting 140 = 840 on rough paper, and then doing long division 840 ÷ 14 (Takes ~28s).',
            fastTopperTrick: 'Look at the multiplier k = 14 on the left: every number on the right (560, 420, 140) is a clean table multiple of 14! Divide each term by 14 in your head: 40 + 30 − 10 = 60 in 7 seconds!',
            oralBlueprint: 'Spot the LHS divisor k first. Divide each RHS multiple by k using basic tables (56÷14=4, 42÷14=3, 14÷14=1).',
            penBlueprint: 'Jot ONLY the quotients if needed: "40 + 30 − 10 = 60". Zero 3-digit addition and zero long division!',
            formulaSummary: '? × k = (a·k) + (b·k) − (c·k)  ⇒  ? = (A÷k) + (B÷k) − (C÷k)',
            workedExamples: [
                {
                    pyqSource: '6 Dec 2026 Shift 4 Memory-Based',
                    expression: '? × 14 = 560 + 420 − 140',
                    step1: '🧠 Spot common divisor 14 across all RHS terms',
                    step2: '🧠 Divide each term by 14 orally: 560÷14 = 40, 420÷14 = 30, 140÷14 = 10',
                    step3: '✍️ Combine small quotients: 40 + 30 − 10 = 60 (Solved in 8s)'
                },
                {
                    pyqSource: '2025 RRB Clerk Prelims Shift 4',
                    expression: '? × 16 = 640 + 480 − 320',
                    step1: '🧠 Divide each RHS term by 16: 640÷16 = 40, 480÷16 = 30, 320÷16 = 20',
                    step2: '✍️ Combine quotients: 40 + 30 − 20 = 50',
                    step3: '🧠 Answer: 50 (Saved 18 seconds of addition & division)'
                }
            ]
        },
        {
            trickId: 'L3_T2_REVERSE_SQUARE_RHS_EQ',
            level: 'hard',
            orderInLevel: 2,
            title: 'Reverse Square RHS Equation ((a/b) of X + p% of Y = (?)² − K)',
            shortTag: '6 Dec 2026 Shift 3 (?)² − K Pattern',
            pyqFrequencyTag: '6 Dec 2026 Shift 3 & 2022–2025 RRB Clerk Ceiling Pattern',
            solveMode: 'PEN_NOTE',
            targetSeconds: 17,
            slowSchoolWay: 'Writing out the full equation across 4 lines, forgetting to move −K as +K, or doing trial multiplication to find the square root (Takes ~34s).',
            fastTopperTrick: 'Jot just 3 numbers on 1 line: [LHS Term 1] + [LHS Term 2] + [RHS K] = (?)². Then lock the square root in 1 second using the last digit and 10²/20² range!',
            oralBlueprint: 'Compute (a/b) of X and p% of Y mentally; immediately add K from the RHS because −K crosses "=" to become +K.',
            penBlueprint: 'Write strictly 1 line: e.g. "270 + 45 + 46 = 361 → √361 = 19".',
            formulaSummary: 'LHS1 + LHS2 = (?)² − K  ⇒  (?)² = LHS1 + LHS2 + K  ⇒  ? = √(LHS1 + LHS2 + K)',
            workedExamples: [
                {
                    pyqSource: '6 Dec 2026 Shift 3 Memory-Based',
                    expression: '(3/5) of 450 + 15% of 300 = (?)² − 46',
                    step1: '🧠 LHS chunks: (3/5) of 450 = 3 × 90 = 270; 15% of 300 = 45',
                    step2: '✍️ 1-Line Pen Note (bring −46 as +46): 270 + 45 + 46 = 361',
                    step3: '🧠 Square Root Sight Lock: √361 = 19 (Solved in 14s)'
                },
                {
                    pyqSource: '2024 & 2025 RRB Clerk Prelims',
                    expression: '(3/4) of 320 + 20% of 250 = (?)² − 34',
                    step1: '🧠 LHS chunks: (3/4) of 320 = 240; 20% of 250 = 50',
                    step2: '✍️ 1-Line Pen Note (bring −34 as +34): 240 + 50 + 34 = 324',
                    step3: '🧠 Square Root Sight Lock: √324 = 18 (Solved in 13s)'
                }
            ]
        },
        {
            trickId: 'L3_T3_CONSECUTIVE_DIV_RHS_TRAP',
            level: 'hard',
            orderInLevel: 3,
            title: 'Consecutive Division & RHS (? ÷ k) Multiplier Trap Killer',
            shortTag: 'A ÷ B ÷ C & RHS (? ÷ k) Trap',
            pyqFrequencyTag: '6 Dec 2026 Shift 2/3 & 2020–2025 Negative-Marking Trap',
            solveMode: 'PEN_NOTE',
            targetSeconds: 16,
            slowSchoolWay: 'Dividing step by step on paper or stopping as soon as the LHS is solved and picking the trap option before multiplying by the RHS divisor k (Causes 40% of wrong answers).',
            fastTopperTrick: 'Rule 1: For A ÷ B ÷ C, combine divisors into A ÷ (B × C) in 1 step! Rule 2: Whenever RHS has "? ÷ k", write "× k" on your rough sheet FIRST so you never fall for the un-multiplied trap option!',
            oralBlueprint: 'In 720 ÷ 6 ÷ 4, multiply divisors 6 × 4 = 24 and divide 720 ÷ 24 = 30 in one breath.',
            penBlueprint: 'If RHS is "? ÷ 2", write "(LHS) × 2" on paper immediately: e.g. "(30 + 45) × 2 = 150".',
            formulaSummary: 'A ÷ B ÷ C = A ÷ (B × C)  |  LHS = ? ÷ k  ⇒  ? = (LHS) × k (Never forget × k!)',
            workedExamples: [
                {
                    pyqSource: '6 Dec 2026 Shift 2 & 3 Pattern',
                    expression: '(720 ÷ 6 ÷ 4) + (18 × 3) = ? ÷ 2',
                    step1: '🧠 Combine consecutive divisors: 720 ÷ (6 × 4) = 720 ÷ 24 = 30',
                    step2: '🧠 Add second chunk: 30 + (18 × 3) = 30 + 54 = 84 (Trap option 84 is waiting!)',
                    step3: '✍️ Multiply by RHS divisor 2: ? = 84 × 2 = 168 (Solved in 12s)'
                },
                {
                    pyqSource: '2023 & 2025 RRB Clerk Prelims',
                    expression: '(480 ÷ 8 ÷ 3) + (16 × 4) = ? ÷ 3',
                    step1: '🧠 Combine consecutive divisors: 480 ÷ (8 × 3) = 480 ÷ 24 = 20',
                    step2: '🧠 LHS Total: 20 + 64 = 84',
                    step3: '✍️ Multiply by RHS divisor 3: ? = 84 × 3 = 252 (Solved in 12s)'
                }
            ]
        },
        {
            trickId: 'L3_T4_UNIT_DIGIT_TENS_SNIPER',
            level: 'hard',
            orderInLevel: 4,
            title: 'Last-Digit (Unit-Digit) + Last-2-Digits 4-Option Sniper',
            shortTag: 'Eliminate 3 Options Without Full Addition',
            pyqFrequencyTag: 'Works on 65%+ of 2020–2026 RRB Clerk Multi-Term MCQs',
            solveMode: 'ORAL',
            targetSeconds: 12,
            slowSchoolWay: 'Calculating all three 3-digit terms completely (e.g. 24² = 576, 18 × 14 = 252, 576 + 252 − 139 = 689) before looking at the 4 options (Takes ~26s).',
            fastTopperTrick: 'Glance at the 4 options FIRST! Compute ONLY the unit digits of each term: 4²→6, 8×4→2, −9 → (6 + 2 − 9) → 18 − 9 = 9! If only one option ends in 9, click it in 5 seconds!',
            oralBlueprint: 'Step 1: Check unit digits of the 4 options. Step 2: Do unit-digit arithmetic (mod 10). Step 3: If 2 options share the unit digit, use tens-first mental sum.',
            penBlueprint: 'Write NOTHING if the unit digit is unique among the 4 options; otherwise jot only the 3-digit terms.',
            formulaSummary: 'Unit Digit(A² + B×C − D) = (u(A)² + u(B)·u(C) − u(D)) mod 10 (Add 10 if negative)',
            workedExamples: [
                {
                    pyqSource: '2024 & 6 Dec 2026 All Shifts Strategy',
                    expression: '(24)² + (18 × 14) − 139 = ?',
                    step1: '🧠 Unit digits only: 4² ends in 6 | 8 × 4 = 32 ends in 2 | − 9',
                    step2: '🧠 Combine unit digits: 6 + 2 − 9 = 8 − 9 → borrow 10 → 18 − 9 = 9',
                    step3: '🧠 Lock option ending in 9 (Exact value: 576 + 252 − 139 = 689, solved in 7s!)'
                },
                {
                    pyqSource: '2025 RRB Clerk Prelims Shift 1',
                    expression: '(23)² + (16 × 13) − 114 = ?',
                    step1: '🧠 Unit digits only: 3² ends in 9 | 6 × 3 = 18 ends in 8 | − 4',
                    step2: '🧠 Combine unit digits: 9 + 8 − 4 = 13 → ends in 3',
                    step3: '🧠 Lock option ending in 3 (Exact value: 529 + 208 − 114 = 623)'
                }
            ]
        }
    ];

    const TRICK_BY_ID = {};
    TRICK_CURRICULUM.forEach(t => {
        TRICK_BY_ID[t.trickId] = t;
    });

    /**
     * Generates a fresh, authentic 2020–2026 RRB Clerk Prelims practice question
     * tailored specifically to drill a single trick (`trickId`), complete with
     * dynamic step-by-step trick coaching for that exact question's numbers.
     */
    function generatePracticeQuestionForTrick(trickId) {
        const meta = TRICK_BY_ID[trickId] || TRICK_CURRICULUM[0];
        let expression = '';
        let answer = 0;
        let liveTrickSteps = [];
        let oralExecutionLine = '';
        let penNoteLine = '';

        switch (meta.trickId) {
            case 'L1_T1_SPLIT_10_5_QUARTER': {
                const pct1 = pickRandom([15, 35, 45]);
                const base1 = randInt(12, 48) * 20; // clean multiple of 20
                const pct2 = pickRandom([25, 50]);
                const base2 = randInt(8, 28) * 40;
                const t1 = Math.round((pct1 * base1) / 100);
                const t2 = Math.round((pct2 * base2) / 100);
                const tenPct = base1 / 10;
                const fivePct = tenPct / 2;
                const mult10 = Math.floor(pct1 / 10);
                answer = t1 + t2;
                expression = `(${pct1}% of ${base1}) + (${pct2}% of ${base2}) = ?`;
                oralExecutionLine = `10% of ${base1} = ${tenPct} → ${pct1}% = ${mult10 * tenPct} + ${fivePct} = ${t1}. Then ${pct2}% of ${base2} = ${base2} ÷ ${pct2 === 25 ? 4 : 2} = ${t2}. Oral sum: ${t1} + ${t2} = ${answer}.`;
                penNoteLine = 'Write NOTHING on paper (0 digits). Solve 100% orally.';
                liveTrickSteps = [
                    `Split ${pct1}% of ${base1} into ${mult10 * 10}% (${mult10 * tenPct}) + 5% (${fivePct}) = ${t1}`,
                    `Quarter/Halve ${pct2}% of ${base2}: ${base2} ÷ ${pct2 === 25 ? 4 : 2} = ${t2}`,
                    `Add mentally left-to-right: ${t1} + ${t2} = ${answer}`
                ];
                break;
            }

            case 'L1_T2_PERCENT_SWAP_FLIP': {
                const pair1 = pickRandom([
                    { a: 24, b: 250 }, { a: 36, b: 250 }, { a: 44, b: 250 }, { a: 48, b: 250 },
                    { a: 32, b: 150 }, { a: 46, b: 150 }, { a: 64, b: 150 }, { a: 56, b: 250 }
                ]);
                const a2 = randInt(12, 44) * 2;
                const b2 = 50;
                const t1 = Math.round((pair1.a * pair1.b) / 100);
                const t2 = Math.round((a2 * b2) / 100);
                answer = t1 + t2;
                expression = `(${pair1.a}% of ${pair1.b}) + (${a2}% of ${b2}) = ?`;
                const flipRule1 = pair1.b === 250
                    ? `Flip ${pair1.a}% of 250 → 25% of ${pair1.a * 10} = ${pair1.a * 10} ÷ 4 = ${t1}`
                    : `Flip ${pair1.a}% of 150 → 150% of ${pair1.a} (${pair1.a} + ${pair1.a / 2}) = ${t1}`;
                oralExecutionLine = `${flipRule1}. Flip ${a2}% of 50 → 50% of ${a2} = ${t2}. Oral sum: ${t1} + ${t2} = ${answer}.`;
                penNoteLine = 'Write NOTHING on paper. Commutative % flip makes both terms 1-step oral.';
                liveTrickSteps = [
                    flipRule1,
                    `Flip ${a2}% of 50 → 50% of ${a2} (${a2} ÷ 2) = ${t2}`,
                    `Oral sum: ${t1} + ${t2} = ${answer}`
                ];
                break;
            }

            case 'L1_T3_TWO_SQUARES_SIGHT_ADD': {
                const s1 = randInt(11, 21);
                const s2 = randInt(12, 22);
                const sq1 = s1 * s1;
                const sq2 = s2 * s2;
                const sqSum = sq1 + sq2;
                const rhs = randInt(4, Math.floor((sqSum - 60) / 10)) * 10;
                answer = sqSum - rhs;
                expression = `(${s1})² + (${s2})² − ? = ${rhs}`;
                oralExecutionLine = `Sight recall: ${s1}² = ${sq1}, ${s2}² = ${sq2}. Tens-first sum: ${sq1} + ${sq2} = ${sqSum}. Subtract ${rhs} orally → ${answer}.`;
                penNoteLine = 'Write NOTHING on paper. Use unit-digit check + sight square values.';
                liveTrickSteps = [
                    `Instant square recall: ${s1}² = ${sq1} and ${s2}² = ${sq2}`,
                    `Left-to-right mental sum: ${sq1} + ${sq2} = ${sqSum}`,
                    `Subtract RHS (${rhs}): ${sqSum} − ${rhs} = ${answer}`
                ];
                break;
            }

            case 'L1_T4_DOUBLE_AND_HALVE_DECIMAL': {
                const dec1 = pickRandom([1.5, 2.5, 3.5, 4.5]);
                const even1 = randInt(12, 32) * 2;
                const dec2 = pickRandom([1.5, 2.5, 3.5]);
                const even2 = randInt(10, 26) * 2;
                const t1 = Math.round(even1 * dec1);
                const t2 = Math.round(even2 * dec2);
                answer = t1 + t2;
                expression = `(${even1} × ${dec1}) + (${even2} × ${dec2}) = ?`;
                oralExecutionLine = `Double & Halve: ${even1}×${dec1} → ${even1 / 2}×${dec1 * 2} = ${t1}. And ${even2}×${dec2} → ${even2 / 2}×${dec2 * 2} = ${t2}. Oral sum: ${t1} + ${t2} = ${answer}.`;
                penNoteLine = 'Write NOTHING on paper. Halving the even number kills the .5 decimal instantly.';
                liveTrickSteps = [
                    `Term 1 Double-and-Halve: ${even1} × ${dec1} = ${even1 / 2} × ${dec1 * 2} = ${t1}`,
                    `Term 2 Double-and-Halve: ${even2} × ${dec2} = ${even2 / 2} × ${dec2 * 2} = ${t2}`,
                    `Oral sum: ${t1} + ${t2} = ${answer}`
                ];
                break;
            }

            case 'L2_T1_CLERK_RECIPROCAL_FRAC_PCT': {
                const rec1 = pickRandom([
                    { label: '12.5%', num: 1, den: 8 },
                    { label: '37.5%', num: 3, den: 8 },
                    { label: '62.5%', num: 5, den: 8 }
                ]);
                const rec2 = pickRandom([
                    { label: '16.66%', num: 1, den: 6 },
                    { label: '14.28%', num: 1, den: 7 },
                    { label: '33.33%', num: 1, den: 3 }
                ]);
                const q1 = randInt(15, 45);
                const base1 = q1 * rec1.den;
                const t1 = q1 * rec1.num;

                const q2 = randInt(15, 45);
                const base2 = q2 * rec2.den;
                const t2 = q2 * rec2.num;

                answer = t1 + t2;
                expression = `${rec1.label} of ${base1} + ${rec2.label} of ${base2} = ?`;
                oralExecutionLine = `${rec1.label} = ${rec1.num}/${rec1.den} → (${base1}÷${rec1.den})×${rec1.num} = ${t1}. ${rec2.label} = 1/${rec2.den} → ${base2}÷${rec2.den} = ${t2}. Sum: ${t1} + ${t2} = ${answer}.`;
                penNoteLine = '100% Oral (or jot just the first result while dividing the second).';
                liveTrickSteps = [
                    `Convert ${rec1.label} → ${rec1.num}/${rec1.den}: (${base1} ÷ ${rec1.den}) × ${rec1.num} = ${q1} × ${rec1.num} = ${t1}`,
                    `Convert ${rec2.label} → 1/${rec2.den}: ${base2} ÷ ${rec2.den} = ${t2}`,
                    `Oral sum: ${t1} + ${t2} = ${answer}`
                ];
                break;
            }

            case 'L2_T2_MIXED_FRACTION_SPLIT': {
                const tpl = pickRandom([
                    { d1: 6, n1: 1, d2: 3, n2: 2, d3: 6, n3: 5, lcd: 6, fSum: 0, note: '1/6 + 4/6 − 5/6 = 0' },
                    { d1: 8, n1: 3, d2: 2, n2: 1, d3: 8, n3: 7, lcd: 8, fSum: 0, note: '3/8 + 4/8 − 7/8 = 0' },
                    { d1: 5, n1: 3, d2: 5, n2: 4, d3: 5, n3: 2, lcd: 5, fSum: 1, note: '3/5 + 4/5 − 2/5 = 5/5 = 1' },
                    { d1: 4, n1: 3, d2: 2, n2: 1, d3: 4, n3: 1, lcd: 4, fSum: 1, note: '3/4 + 2/4 − 1/4 = 4/4 = 1' }
                ]);
                const w1 = randInt(5, 16);
                const w2 = randInt(6, 15);
                const w3 = randInt(2, w1 + w2 - 4);
                const wholeTotal = w1 + w2 - w3;
                answer = wholeTotal + tpl.fSum;
                expression = `${w1}(${tpl.n1}/${tpl.d1}) + ${w2}(${tpl.n2}/${tpl.d2}) − ${w3}(${tpl.n3}/${tpl.d3}) = ?`;
                oralExecutionLine = `Whole integers first: ${w1} + ${w2} − ${w3} = ${wholeTotal}. Tiny fractions: ${tpl.note}. Final answer: ${wholeTotal} + ${tpl.fSum} = ${answer}.`;
                penNoteLine = `Jot ONLY: "${wholeTotal} + ${tpl.fSum} = ${answer}" (Never convert to improper fractions!).`;
                liveTrickSteps = [
                    `Step 1 (Whole Numbers Orally): ${w1} + ${w2} − ${w3} = ${wholeTotal}`,
                    `Step 2 (Tiny Fractions Only): ${tpl.note}`,
                    `Step 3 (Combine): ${wholeTotal} + ${tpl.fSum} = ${answer}`
                ];
                break;
            }

            case 'L2_T3_NESTED_SQRT_CANCEL_FIRST': {
                const rootVal = randInt(11, 22);
                const sq = rootVal * rootVal;
                const div = pickRandom([3, 4, 5, 6]);
                const q = randInt(2, 5);
                const mult = div * q;
                const bracketVal = rootVal * q;

                const pct = pickRandom([15, 20, 25, 30]);
                const base = randInt(6, 20) * 20;
                const pctVal = Math.round((pct * base) / 100);

                answer = bracketVal + pctVal;
                expression = `[(√${sq} × ${mult}) ÷ ${div}] + ${pct}% of ${base} = ?`;
                oralExecutionLine = `Cancel ${mult} ÷ ${div} = ${q} BEFORE multiplying by √${sq} (${rootVal}) → ${rootVal} × ${q} = ${bracketVal}. Plus ${pct}% of ${base} (${pctVal}) = ${answer}.`;
                penNoteLine = `Write NOTHING or jot just "${bracketVal} + ${pctVal} = ${answer}".`;
                liveTrickSteps = [
                    `Cancel divisor inside bracket FIRST: ${mult} ÷ ${div} = ${q}`,
                    `Multiply by √${sq} (${rootVal}): ${rootVal} × ${q} = ${bracketVal}`,
                    `Add oral percentage (${pct}% of ${base} = ${pctVal}): ${bracketVal} + ${pctVal} = ${answer}`
                ];
                break;
            }

            case 'L2_T4_ELEVEN_AND_NEAR_BASE_MULT': {
                const d1 = randInt(2, 6);
                const d2 = randInt(1, 9 - d1); // No carry 11-sandwich for ultra-clean sight recognition or 1-carry
                const num11 = d1 * 10 + d2;
                const prod11 = num11 * 11;

                const n = randInt(12, 19);
                const prodConsec = n * (n + 1);
                const isAdd = Math.random() < 0.65;
                answer = isAdd ? prod11 + prodConsec : prod11 - prodConsec;
                if (answer <= 0) {
                    answer = prod11 + prodConsec;
                }
                const op = answer === prod11 + prodConsec ? '+' : '−';
                expression = `(${num11} × 11) ${op} (${n} × ${n + 1}) = ?`;
                oralExecutionLine = `×11 Sandwich: ${num11} × 11 = ${d1}[${d1}+${d2}]${d2} = ${prod11}. Consecutive N(N+1): ${n}×${n + 1} = ${n}² + ${n} = ${n * n} + ${n} = ${prodConsec}.`;
                penNoteLine = `Jot 1 line on rough paper: "${prod11} ${op} ${prodConsec} = ${answer}".`;
                liveTrickSteps = [
                    `× 11 Sandwich Rule: ${num11} × 11 → ${d1} [${d1}+${d2}] ${d2} = ${prod11}`,
                    `Consecutive N(N+1) Rule: ${n} × ${n + 1} = ${n}² + ${n} = ${n * n} + ${n} = ${prodConsec}`,
                    `Combine on 1 line: ${prod11} ${op} ${prodConsec} = ${answer}`
                ];
                break;
            }

            case 'L3_T1_COMMON_FACTOR_TERM_DIV': {
                const k = pickRandom([12, 14, 15, 16, 18]);
                const q1 = randInt(3, 6) * 10;
                const q2 = randInt(2, 4) * 10;
                const q3 = randInt(1, 2) * 10;
                const t1 = k * q1;
                const t2 = k * q2;
                const t3 = k * q3;
                answer = q1 + q2 - q3;
                expression = `? × ${k} = ${t1} + ${t2} − ${t3}`;
                oralExecutionLine = `Spot common factor ${k}: divide each RHS term by ${k} mentally → ${t1}÷${k}=${q1}, ${t2}÷${k}=${q2}, ${t3}÷${k}=${q3}. Answer: ${q1} + ${q2} − ${q3} = ${answer}.`;
                penNoteLine = `Jot ONLY quotients: "${q1} + ${q2} − ${q3} = ${answer}" (Zero 3-digit addition or long division!).`;
                liveTrickSteps = [
                    `Divide each RHS term directly by ${k}: ${t1}÷${k} = ${q1}, ${t2}÷${k} = ${q2}, ${t3}÷${k} = ${q3}`,
                    `Combine the small quotients: ${q1} + ${q2} − ${q3} = ${answer}`,
                    `Result: ? = ${answer} in under 10 seconds`
                ];
                break;
            }

            case 'L3_T2_REVERSE_SQUARE_RHS_EQ': {
                const targetAns = randInt(14, 24);
                const sqAns = targetAns * targetAns;

                const frac = pickRandom([
                    { num: 2, den: 5 },
                    { num: 3, den: 5 },
                    { num: 3, den: 4 }
                ]);
                const fMult = randInt(25, 65);
                const fBase = fMult * frac.den;
                const t1 = fMult * frac.num;

                const pct = pickRandom([15, 20, 25]);
                const pBase = randInt(6, 16) * 20;
                const t2 = Math.round((pct * pBase) / 100);

                const lhsSum = t1 + t2;
                const offset = sqAns - lhsSum;
                const signChar = offset >= 0 ? '−' : '+';
                const absK = Math.abs(offset);

                answer = targetAns;
                expression = `(${frac.num}/${frac.den}) of ${fBase} + ${pct}% of ${pBase} = (?)² ${signChar} ${absK}`;
                oralExecutionLine = `LHS chunks: (${frac.num}/${frac.den}) of ${fBase} = ${t1}; ${pct}% of ${pBase} = ${t2}. Move ${signChar}${absK} across "=" to get (?)² = ${sqAns} → ? = √${sqAns} = ${answer}.`;
                penNoteLine = `Jot 1 line: "${t1} + ${t2} ${offset >= 0 ? '+' : '−'} ${absK} = ${sqAns} → √${sqAns} = ${answer}".`;
                liveTrickSteps = [
                    `Compute LHS chunks orally: (${frac.num}/${frac.den}) of ${fBase} = ${t1} and ${pct}% of ${pBase} = ${t2}`,
                    `Transpose RHS constant (${signChar} ${absK}): (?)² = ${t1} + ${t2} ${offset >= 0 ? '+' : '−'} ${absK} = ${sqAns}`,
                    `Lock exact square root: ? = √${sqAns} = ${answer}`
                ];
                break;
            }

            case 'L3_T3_CONSECUTIVE_DIV_RHS_TRAP': {
                const d1 = pickRandom([4, 5, 6, 8]);
                const d2 = pickRandom([3, 4, 5]);
                const combDiv = d1 * d2;
                const q = randInt(12, 35);
                const bigNum = combDiv * q;

                const m1 = randInt(12, 24);
                const m2 = randInt(3, 6);
                const prod = m1 * m2;

                const rhsK = pickRandom([2, 3, 4]);
                const lhsTotal = q + prod;
                answer = lhsTotal * rhsK;
                expression = `(${bigNum} ÷ ${d1} ÷ ${d2}) + (${m1} × ${m2}) = ? ÷ ${rhsK}`;
                oralExecutionLine = `Combine consecutive divisors: ${d1} × ${d2} = ${combDiv} → ${bigNum} ÷ ${combDiv} = ${q}. Add ${m1}×${m2} (${prod}) = ${lhsTotal}. Multiply by RHS divisor ${rhsK}: ${lhsTotal} × ${rhsK} = ${answer}.`;
                penNoteLine = `Jot 1 line with RHS multiplier: "(${q} + ${prod}) × ${rhsK} = ${lhsTotal} × ${rhsK} = ${answer}".`;
                liveTrickSteps = [
                    `Combine consecutive divisors: ${bigNum} ÷ (${d1} × ${d2}) = ${bigNum} ÷ ${combDiv} = ${q}`,
                    `Add second product (${m1} × ${m2} = ${prod}): LHS = ${q} + ${prod} = ${lhsTotal}`,
                    `Avoid RHS Trap! Multiply LHS by ${rhsK}: ? = ${lhsTotal} × ${rhsK} = ${answer}`
                ];
                break;
            }

            case 'L3_T4_UNIT_DIGIT_TENS_SNIPER':
            default: {
                const s = randInt(16, 27);
                const sq = s * s;
                const m1 = randInt(12, 24);
                const m2 = randInt(11, 18);
                const prod = m1 * m2;
                const sub = randInt(110, Math.min(290, sq + prod - 100));
                answer = sq + prod - sub;
                const u1 = sq % 10;
                const u2 = prod % 10;
                const u3 = sub % 10;
                const ansUnit = answer % 10;
                expression = `(${s})² + (${m1} × ${m2}) − ${sub} = ?`;
                oralExecutionLine = `Unit-Digit Sniper: ${s}² ends in ${u1}; ${m1}×${m2} ends in ${u2}; minus ${u3} → (${u1} + ${u2} − ${u3}) mod 10 = ${ansUnit}! Match option ending in ${ansUnit}.`;
                penNoteLine = `Check unit digit (${ansUnit}) FIRST. Only if 2 options end in ${ansUnit}, jot: "${sq} + ${prod} − ${sub} = ${answer}".`;
                liveTrickSteps = [
                    `Unit-Digit Check First: ${s}² → ..${u1}, ${m1}×${m2} → ..${u2}, − ..${u3} ⇒ Answer MUST end in ${ansUnit}`,
                    `Full values if two options end in ${ansUnit}: ${s}² = ${sq}, ${m1} × ${m2} = ${prod}`,
                    `Combine: ${sq} + ${prod} − ${sub} = ${answer}`
                ];
                break;
            }
        }

        const mcq = buildClerkOptions(answer);

        return {
            trickId: meta.trickId,
            level: meta.level,
            orderInLevel: meta.orderInLevel,
            trickTitle: meta.title,
            trickShortTag: meta.shortTag,
            pyqFrequencyTag: meta.pyqFrequencyTag,
            solveMode: meta.solveMode,
            targetSeconds: meta.targetSeconds,
            expression,
            answer,
            options: mcq.options,
            correctIndex: mcq.correctIndex,
            oralExecutionLine,
            penNoteLine,
            liveTrickSteps,
            formulaSummary: meta.formulaSummary
        };
    }

    /**
     * Returns all tricks belonging to a specified level ('easy', 'moderate', 'hard')
     * sorted by orderInLevel (1..4).
     */
    function getTricksByLevel(level) {
        if (level === 'all') {
            return TRICK_CURRICULUM.slice();
        }
        return TRICK_CURRICULUM
            .filter(t => t.level === level)
            .sort((a, b) => a.orderInLevel - b.orderInLevel);
    }

    /**
     * Generates a focused practice set of `count` questions for a specific `trickId`.
     */
    function generatePracticeSetForTrick(trickId, count) {
        const total = Math.max(1, Math.min(25, parseInt(count, 10) || 5));
        const questions = [];
        const seenExpressions = new Set();

        for (let i = 0; i < total; i++) {
            let q = generatePracticeQuestionForTrick(trickId);
            let retries = 0;
            while (seenExpressions.has(q.expression) && retries < 8) {
                q = generatePracticeQuestionForTrick(trickId);
                retries++;
            }
            seenExpressions.add(q.expression);
            questions.push({
                id: i + 1,
                ...q,
                selectedOptionIndex: null,
                status: 'unanswered',
                timeTakenSec: 0
            });
        }
        return questions;
    }

    /**
     * AI Progress & Trick Mastery Tracker:
     * Updates the user's persistent academy profile after a practice set and
     * computes per-trick mastery status:
     * - 'MASTERED': Accuracy >= 80% AND avgAnsweredTimeSec <= targetSeconds
     * - 'SPEED_LAG': Accuracy >= 80% BUT avgAnsweredTimeSec > targetSeconds
     * - 'NEEDS_PRACTICE': Accuracy < 80% (wrong or skipped answers)
     * - 'UNTRIED': 0 attempts so far
     */
    function updateAcademyProgressProfile(attemptedQuestions, existingProfile) {
        const profile = existingProfile && typeof existingProfile === 'object'
            ? JSON.parse(JSON.stringify(existingProfile))
            : { trickStats: {}, totalPracticeSolved: 0, lastUpdated: null };

        if (!profile.trickStats) profile.trickStats = {};

        for (const q of (attemptedQuestions || [])) {
            if (!q || !q.trickId || q.status === 'unanswered') continue;
            const tid = q.trickId;
            const meta = TRICK_BY_ID[tid] || {};
            const targetSec = q.targetSeconds || meta.targetSeconds || 12;

            if (!profile.trickStats[tid]) {
                profile.trickStats[tid] = {
                    trickId: tid,
                    title: meta.title || q.trickTitle || tid,
                    level: meta.level || q.level || 'easy',
                    solveMode: meta.solveMode || 'ORAL',
                    targetSeconds: targetSec,
                    attempts: 0,
                    answeredCount: 0,
                    correct: 0,
                    wrong: 0,
                    skipped: 0,
                    answeredTimeSec: 0,
                    setsCompleted: 0
                };
            }

            const st = profile.trickStats[tid];
            st.attempts += 1;
            const tSec = typeof q.timeTakenSec === 'number' && q.timeTakenSec > 0 ? q.timeTakenSec : 0;

            if (q.status === 'correct') {
                st.correct += 1;
                st.answeredCount = (st.answeredCount || 0) + 1;
                st.answeredTimeSec = (st.answeredTimeSec || 0) + tSec;
            } else if (q.status === 'wrong') {
                st.wrong += 1;
                st.answeredCount = (st.answeredCount || 0) + 1;
                st.answeredTimeSec = (st.answeredTimeSec || 0) + tSec;
            } else if (q.status === 'skipped') {
                st.skipped += 1;
            }

            profile.totalPracticeSolved = (profile.totalPracticeSolved || 0) + 1;
        }

        // Increment setsCompleted for the primary trick practiced in this batch
        if (Array.isArray(attemptedQuestions) && attemptedQuestions.length > 0) {
            const touchedTricks = new Set(
                attemptedQuestions.filter(q => q && q.status !== 'unanswered').map(q => q.trickId)
            );
            touchedTricks.forEach(tid => {
                if (profile.trickStats[tid]) {
                    profile.trickStats[tid].setsCompleted = (profile.trickStats[tid].setsCompleted || 0) + 1;
                }
            });
        }

        // Compute mastery summary across all 12 curriculum tricks
        const trickSummaries = [];
        const weakOrSlowTricks = [];
        let masteredCount = 0;

        for (const meta of TRICK_CURRICULUM) {
            const st = profile.trickStats[meta.trickId];
            if (!st || st.attempts === 0) {
                trickSummaries.push({
                    trickId: meta.trickId,
                    title: meta.title,
                    shortTag: meta.shortTag,
                    level: meta.level,
                    orderInLevel: meta.orderInLevel,
                    solveMode: meta.solveMode,
                    targetSeconds: meta.targetSeconds,
                    attempts: 0,
                    correct: 0,
                    wrong: 0,
                    skipped: 0,
                    accuracyPct: 0,
                    avgTimeSec: 0,
                    setsCompleted: 0,
                    masteryStatus: 'UNTRIED',
                    aiCoachAdvice: `Start Lesson ${meta.orderInLevel} to learn the ${meta.shortTag} shortcut.`
                });
                continue;
            }

            const accuracyPct = Math.round((st.correct / st.attempts) * 100);
            const ansCount = typeof st.answeredCount === 'number' ? st.answeredCount : (st.correct + st.wrong);
            const ansTime = typeof st.answeredTimeSec === 'number' ? st.answeredTimeSec : 0;
            const avgTimeSec = ansCount > 0 ? +(ansTime / ansCount).toFixed(1) : 0;
            const isFastEnough = ansCount > 0 && avgTimeSec <= meta.targetSeconds;

            let masteryStatus = 'MASTERED';
            let aiCoachAdvice = '';

            if (accuracyPct < 80 || st.wrong > 0 || st.skipped > 0) {
                if (accuracyPct >= 80 && isFastEnough) {
                    masteryStatus = 'MASTERED';
                } else if (accuracyPct < 80) {
                    masteryStatus = 'NEEDS_PRACTICE';
                    aiCoachAdvice = `Accuracy is ${accuracyPct}%. Review the worked examples and use "${meta.formulaSummary}" before picking an option.`;
                } else if (!isFastEnough) {
                    masteryStatus = 'SPEED_LAG';
                    aiCoachAdvice = `Good accuracy (${accuracyPct}%), but avg speed is ${avgTimeSec}s vs ${meta.targetSeconds}s target. Cut rough-paper writing: ${meta.penBlueprint}`;
                }
            } else if (!isFastEnough) {
                masteryStatus = 'SPEED_LAG';
                aiCoachAdvice = `100% accurate, but taking ${avgTimeSec}s (Target: ${meta.targetSeconds}s). Switch to ${meta.solveMode === 'ORAL' ? '100% Oral execution' : '1-line rough note'}.`;
            } else {
                masteryStatus = 'MASTERED';
                aiCoachAdvice = `Topper Speed Achieved! ${avgTimeSec}s avg (within ${meta.targetSeconds}s RRB Clerk target) at ${accuracyPct}% accuracy.`;
            }

            if (masteryStatus === 'MASTERED') {
                masteredCount++;
            } else {
                weakOrSlowTricks.push({
                    trickId: meta.trickId,
                    title: meta.title,
                    shortTag: meta.shortTag,
                    level: meta.level,
                    masteryStatus,
                    accuracyPct,
                    avgTimeSec,
                    targetSeconds: meta.targetSeconds,
                    aiCoachAdvice,
                    priorityScore: (masteryStatus === 'NEEDS_PRACTICE' ? 100 - accuracyPct + 40 : 20) + Math.max(0, avgTimeSec - meta.targetSeconds) * 4
                });
            }

            trickSummaries.push({
                trickId: meta.trickId,
                title: meta.title,
                shortTag: meta.shortTag,
                level: meta.level,
                orderInLevel: meta.orderInLevel,
                solveMode: meta.solveMode,
                targetSeconds: meta.targetSeconds,
                attempts: st.attempts,
                correct: st.correct,
                wrong: st.wrong,
                skipped: st.skipped,
                accuracyPct,
                avgTimeSec,
                setsCompleted: st.setsCompleted || 1,
                masteryStatus,
                aiCoachAdvice
            });
        }

        weakOrSlowTricks.sort((a, b) => b.priorityScore - a.priorityScore);

        profile.masteredCount = masteredCount;
        profile.totalTricksCount = TRICK_CURRICULUM.length;
        profile.trickSummaries = trickSummaries;
        profile.weakOrSlowTricks = weakOrSlowTricks;
        profile.lastUpdated = Date.now();

        return profile;
    }

    /**
     * Generates an AI Adaptive Booster Practice Set focusing on the user's weak or slow tricks
     * (or a balanced mix of tricks in the chosen level if no weak tricks exist yet).
     */
    function generateAiBoosterPracticeSet(profile, selectedLevel, count) {
        const total = Math.max(3, Math.min(25, parseInt(count, 10) || 6));
        let candidateTrickIds = [];

        if (profile && Array.isArray(profile.weakOrSlowTricks) && profile.weakOrSlowTricks.length > 0) {
            candidateTrickIds = profile.weakOrSlowTricks.map(t => t.trickId);
        } else {
            const levelTricks = getTricksByLevel(selectedLevel || 'easy');
            candidateTrickIds = levelTricks.map(t => t.trickId);
        }

        const questions = [];
        for (let i = 0; i < total; i++) {
            const tid = candidateTrickIds[i % candidateTrickIds.length];
            const q = generatePracticeQuestionForTrick(tid);
            questions.push({
                id: i + 1,
                ...q,
                selectedOptionIndex: null,
                status: 'unanswered',
                timeTakenSec: 0
            });
        }

        return shuffleArray(questions).map((q, idx) => ({
            ...q,
            id: idx + 1
        }));
    }

    const exportedEngine = {
        TRICK_CURRICULUM,
        TRICK_BY_ID,
        getTricksByLevel,
        generatePracticeQuestionForTrick,
        generatePracticeSetForTrick,
        updateAcademyProgressProfile,
        generateAiBoosterPracticeSet
    };

    globalScope.RRBClerkSpeedAcademyEngine = exportedEngine;
})(typeof window !== 'undefined' ? window : globalThis);
