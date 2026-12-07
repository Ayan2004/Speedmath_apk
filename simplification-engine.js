/**
 * IBPS RRB Clerk Simplification Engine, 2020–2025 + 6 Dec 2026 (All 4 Shifts) PYQ Pattern Generator,
 * & Client-Side AI Speed + Weakness Coach (Oral vs. Pen-Note Strategy)
 * 100% Static Client-Side JavaScript — Works on GitHub Pages with zero backend required.
 */
(function (root, factory) {
    const engineExports = factory();
    if (typeof module === 'object' && module.exports) {
        module.exports = engineExports;
    }
    if (root) {
        root.RRBClerkSimplificationEngine = engineExports;
    }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    function randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function pickOne(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function shuffle(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

    // High-frequency IBPS RRB Clerk Prelims (2020–2026) fraction-percentage equivalents
    const CLERK_FRAC_PCTS_MODERATE = [
        { label: '12.5%', mixed: '12(1/2)%', num: 1, den: 8 },
        { label: '25%', mixed: '25%', num: 1, den: 4 },
        { label: '20%', mixed: '20%', num: 1, den: 5 },
        { label: '33.33%', mixed: '33(1/3)%', num: 1, den: 3 },
        { label: '16.66%', mixed: '16(2/3)%', num: 1, den: 6 },
        { label: '37.5%', mixed: '37(1/2)%', num: 3, den: 8 },
        { label: '40%', mixed: '40%', num: 2, den: 5 },
        { label: '60%', mixed: '60%', num: 3, den: 5 },
        { label: '75%', mixed: '75%', num: 3, den: 4 }
    ];

    const CLERK_FRAC_PCTS_HARD = [
        { label: '37.5%', mixed: '37(1/2)%', num: 3, den: 8 },
        { label: '62.5%', mixed: '62(1/2)%', num: 5, den: 8 },
        { label: '87.5%', mixed: '87(1/2)%', num: 7, den: 8 },
        { label: '66.66%', mixed: '66(2/3)%', num: 2, den: 3 },
        { label: '83.33%', mixed: '83(1/3)%', num: 5, den: 6 },
        { label: '14.28%', mixed: '14(2/7)%', num: 1, den: 7 },
        { label: '28.57%', mixed: '28(4/7)%', num: 2, den: 7 },
        { label: '42.85%', mixed: '42(6/7)%', num: 3, den: 7 },
        { label: '18.18%', mixed: '18(2/11)%', num: 2, den: 11 },
        { label: '27.27%', mixed: '27(3/11)%', num: 3, den: 11 },
        { label: '41.66%', mixed: '41(2/3)%', num: 5, den: 12 },
        { label: '11.11%', mixed: '11(1/9)%', num: 1, den: 9 }
    ];

    /**
     * Catalog of all 21 Authentic IBPS RRB Clerk Prelims (2020–2025 & 6 Dec 2026 Shift 1–4) Memory-Based Patterns
     */
    const PYQ_PATTERN_CATALOG = {
        E1_ADD_SUB_3DIGIT: {
            patternId: 'E1_ADD_SUB_3DIGIT',
            difficulty: 'easy',
            patternName: 'Direct 3-Digit Addition & Subtraction',
            pyqYearTag: 'RRB Clerk Prelims 2020–2025 & 6 Dec 2026 Shift 1',
            defaultSolveMode: 'ORAL',
            coachSummary: '100% Oral: Match unit digits first, or split into hundreds + tens + units in your head without writing.'
        },
        E2_SQRT_SQUARE_SUM: {
            patternId: 'E2_SQRT_SQUARE_SUM',
            difficulty: 'easy',
            patternName: 'Perfect Square Roots & Squares',
            pyqYearTag: 'RRB Clerk Prelims 2021–2025 & 6 Dec 2026 Shift 1/2',
            defaultSolveMode: 'ORAL',
            coachSummary: '100% Oral: Recall squares 1–30 instantly and sum the 2-digit values mentally.'
        },
        E3_CLEAN_PCT_HUNDREDS: {
            patternId: 'E3_CLEAN_PCT_HUNDREDS',
            difficulty: 'easy',
            patternName: 'Direct Percentage Simplification',
            pyqYearTag: 'RRB Clerk Prelims 2020–2025 PYQ Pattern',
            defaultSolveMode: 'ORAL',
            coachSummary: '100% Oral: Cancel "%", drop two zeroes immediately on screen, and add the two mental products.'
        },
        E4_BODMAS_DIV_MULT: {
            patternId: 'E4_BODMAS_DIV_MULT',
            difficulty: 'easy',
            patternName: 'BODMAS Division & Multiplication',
            pyqYearTag: 'RRB Clerk Prelims 2022–2025 (e.g. 1674 ÷ 27 × 9 + 18)',
            defaultSolveMode: 'PEN_NOTE',
            coachSummary: 'Minimal Note: Divide mentally first, jot ONLY the product if >100, then add the constant.'
        },
        E5_MISSING_SQUARE_RHS: {
            patternId: 'E5_MISSING_SQUARE_RHS',
            difficulty: 'easy',
            patternName: 'Missing Base of a Square (?)²',
            pyqYearTag: 'RRB Clerk Prelims 2021–2025 PYQ Pattern',
            defaultSolveMode: 'ORAL',
            coachSummary: '100% Oral: Multiply and add mentally to recognize the perfect square (49 to 400), then take √.'
        },
        E6_DEC6_2026_S1_SPLIT_PCT: {
            patternId: 'E6_DEC6_2026_S1_SPLIT_PCT',
            difficulty: 'easy',
            patternName: '6 Dec 2026 Shift 1: Split-Percentage + Quarter Trick',
            pyqYearTag: '6 Dec 2026 Shift 1 Memory-Based (15% of 480 + 25% of 640)',
            defaultSolveMode: 'ORAL',
            isLatest2025_2026: true,
            coachSummary: '100% Oral: Compute 15% of N as (10% + 5%) in your head and 25% of M as (M ÷ 4), then add both orally!'
        },
        E7_DEC6_2026_S1_TWO_SQUARES_DIFF: {
            patternId: 'E7_DEC6_2026_S1_TWO_SQUARES_DIFF',
            difficulty: 'easy',
            patternName: '6 Dec 2026 Shift 1 & 2: Two Squares Minus ? Equation',
            pyqYearTag: '6 Dec 2026 Shift 1 & 2025 PYQ ((12)² + (14)² − ? = 50)',
            defaultSolveMode: 'ORAL',
            isLatest2025_2026: true,
            coachSummary: '100% Oral: Recall both 2-digit squares instantly, subtract the RHS constant from one square first, then add!'
        },
        M1_CLERK_FRAC_PCT: {
            patternId: 'M1_CLERK_FRAC_PCT',
            difficulty: 'moderate',
            patternName: 'Fraction-to-Percentage Conversion',
            pyqYearTag: 'RRB Clerk Prelims 2020–2025 (16.67% of 420 + 12.5% of 640)',
            defaultSolveMode: 'ORAL',
            coachSummary: '100% Oral: Replace % with Clerk p/q fraction (1/8, 1/6, 1/3, 3/8) in your head and add both quotients.'
        },
        M2_CUBEROOT_SQRT_CHAIN: {
            patternId: 'M2_CUBEROOT_SQRT_CHAIN',
            difficulty: 'moderate',
            patternName: 'Cube Root & Square Root BODMAS',
            pyqYearTag: 'RRB Clerk Prelims 2021–2025 & 6 Dec 2026 Shift 4 (√1024 + ∛512)',
            defaultSolveMode: 'PEN_NOTE',
            coachSummary: 'Minimal Note: Decode ∛ and √ orally, jot down ONLY the 2-number product + square on rough sheet.'
        },
        M3_MIXED_FRAC_SEPARATION: {
            patternId: 'M3_MIXED_FRAC_SEPARATION',
            difficulty: 'moderate',
            patternName: 'Mixed Fraction Separation Method',
            pyqYearTag: 'RRB Clerk Prelims 2020–2025 (e.g. 18/34 + 78/34 + 74/34)',
            defaultSolveMode: 'ORAL',
            coachSummary: '100% Oral: Never convert to improper fractions! Add whole numbers orally and combine like fractions (= 1).'
        },
        M4_BRACKET_DIV_MISSING_MULT: {
            patternId: 'M4_BRACKET_DIV_MISSING_MULT',
            difficulty: 'moderate',
            patternName: 'Bracket Division & Missing Multiplier',
            pyqYearTag: 'RRB Clerk Prelims 2022–2025 (e.g. (20 + 12) ÷ 4 × 12 − ? = 24)',
            defaultSolveMode: 'PEN_NOTE',
            coachSummary: 'Minimal Note: Sum brackets & divide orally; jot down ONLY the LHS total before dividing by the RHS factor.'
        },
        M5_PCT_REVERSAL_MISSING: {
            patternId: 'M5_PCT_REVERSAL_MISSING',
            difficulty: 'moderate',
            patternName: 'Find Missing Percentage (?% of N)',
            pyqYearTag: 'RRB Clerk Prelims 2020–2025 (e.g. ?% of 400 + 14 × 8 = 232)',
            defaultSolveMode: 'PEN_NOTE',
            coachSummary: 'Minimal Note: Treat "?% of N" as "? × (N/100)". Jot ONLY the product b×c, subtract from RHS, and divide.'
        },
        M6_DEC6_2026_S2_NESTED_SQRT_BRACKET: {
            patternId: 'M6_DEC6_2026_S2_NESTED_SQRT_BRACKET',
            difficulty: 'moderate',
            patternName: '6 Dec 2026 Shift 2: Nested Bracket [(√A × b) ÷ c] + p% of M',
            pyqYearTag: '6 Dec 2026 Shift 2 Memory-Based ([(√196 × 12) ÷ 4] + 15% of 500)',
            defaultSolveMode: 'ORAL',
            isLatest2025_2026: true,
            coachSummary: '100% Oral: Divide (b ÷ c) inside the bracket BEFORE multiplying by √A! Then add p% of M mentally.'
        },
        M7_2025_DEC6_S2_RHS_DIVISOR: {
            patternId: 'M7_2025_DEC6_S2_RHS_DIVISOR',
            difficulty: 'moderate',
            patternName: '2025 & 6 Dec 2026 Shift 2: Percentage + Root = ? ÷ k',
            pyqYearTag: '2025 Prelims & 6 Dec 2026 Shift 2 (45% of 400 + √144 × 5 = ? ÷ 2)',
            defaultSolveMode: 'PEN_NOTE',
            isLatest2025_2026: true,
            coachSummary: 'Minimal Note: Compute LHS terms orally, jot ONLY the LHS sum, then multiply (not divide!) by RHS divisor k.'
        },
        H1_MULTI_FRAC_PCT_ROOT: {
            patternId: 'H1_MULTI_FRAC_PCT_ROOT',
            difficulty: 'hard',
            patternName: 'High-Yield Clerk p/q Percentages & Root',
            pyqYearTag: 'RRB Clerk Prelims 2021–2025 Tough Shift Pattern',
            defaultSolveMode: 'PEN_NOTE',
            coachSummary: 'Minimal Note: Convert p/q orally and jot down ONLY the 3 resulting integers (e.g. 145 + 110 − 18) on paper.'
        },
        H2_DIFF_OF_SQUARES_CUBE: {
            patternId: 'H2_DIFF_OF_SQUARES_CUBE',
            difficulty: 'hard',
            patternName: 'Algebraic Square Difference & Cube Root',
            pyqYearTag: 'RRB Clerk Prelims 2020–2025 Shift Pattern',
            defaultSolveMode: 'ORAL',
            coachSummary: '100% Oral: Use (a² − b²) ÷ (a − b) = (a + b) mentally! Never square a and b on paper.'
        },
        H3_FRAC_DIV_MULT_CHAIN: {
            patternId: 'H3_FRAC_DIV_MULT_CHAIN',
            difficulty: 'hard',
            patternName: 'Chained Fractions & Missing Square (?)²',
            pyqYearTag: 'RRB Clerk Prelims 2022–2025 (e.g. (32/35) ÷ (1/5) × (7/8))',
            defaultSolveMode: 'PEN_NOTE',
            coachSummary: 'Minimal Note: Cross-cancel denominators mentally first, jot down ONLY the resulting integer before taking √.'
        },
        H4_DECIMAL_HALF_DOUBLE: {
            patternId: 'H4_DECIMAL_HALF_DOUBLE',
            difficulty: 'hard',
            patternName: 'Decimal .5 Double-and-Halve Simplification',
            pyqYearTag: 'RRB Clerk Prelims 2021–2025 Shift Pattern',
            defaultSolveMode: 'PEN_NOTE',
            coachSummary: 'Minimal Note: Double the .5 number & halve the even multiplier orally, then jot ONLY the 3 products to sum.'
        },
        H5_TWO_SIDE_BALANCING: {
            patternId: 'H5_TWO_SIDE_BALANCING',
            difficulty: 'hard',
            patternName: 'Two-Side Balancing BODMAS Equation',
            pyqYearTag: 'RRB Clerk Prelims 2020–2025 Shift Pattern',
            defaultSolveMode: 'PEN_NOTE',
            coachSummary: 'Minimal Note: Compute LHS terms orally and write ONLY the 3 integers on rough paper before dividing by RHS multiplier.'
        },
        H6_DEC6_2026_S3_FRAC_PCT_EQ_SQ_MINUS: {
            patternId: 'H6_DEC6_2026_S3_FRAC_PCT_EQ_SQ_MINUS',
            difficulty: 'hard',
            patternName: '2025 & 6 Dec 2026 Shift 3: (p/q) of A + r% of B = (?)² − k',
            pyqYearTag: '2025 Prelims & 6 Dec 2026 Shift 3 ((3/5) of 450 + 15% of 300 = (?)² − 45)',
            defaultSolveMode: 'PEN_NOTE',
            isLatest2025_2026: true,
            coachSummary: 'Minimal Note: Decode (p/q of A) and (r% of B) orally, jot ONLY "term1 + term2 + k = (?)²", then take √!'
        },
        H7_DEC6_2026_S4_COMMON_FACTOR_DIV: {
            patternId: 'H7_DEC6_2026_S4_COMMON_FACTOR_DIV',
            difficulty: 'hard',
            patternName: '2025 & 6 Dec 2026 Shift 4: Common-Factor Division (? × k = A + B − C)',
            pyqYearTag: '2025 Prelims & 6 Dec 2026 Shift 4 (? × 14 = 560 + 420 − 140)',
            defaultSolveMode: 'ORAL',
            isLatest2025_2026: true,
            coachSummary: '100% Oral Factor Trick: Divide A, B, and C by k individually in your head (560÷14 + 420÷14 − 140÷14) instead of summing large numbers!'
        }
    };

    const LATEST_2025_2026_PATTERN_IDS = [
        'E6_DEC6_2026_S1_SPLIT_PCT',
        'E7_DEC6_2026_S1_TWO_SQUARES_DIFF',
        'M6_DEC6_2026_S2_NESTED_SQRT_BRACKET',
        'M7_2025_DEC6_S2_RHS_DIVISOR',
        'H6_DEC6_2026_S3_FRAC_PCT_EQ_SQ_MINUS',
        'H7_DEC6_2026_S4_COMMON_FACTOR_DIV'
    ];

    /**
     * AI Question Level Analyzer & Guardrail Calibrator
     */
    function analyzeQuestionComplexity(qMeta) {
        const {
            difficulty,
            opCount,
            hasSquareRoot,
            hasCubeRoot,
            hasFractionPct,
            hasMixedFraction,
            hasMissingPower,
            answer
        } = qMeta;

        let rawScore = opCount * 11;
        if (hasSquareRoot) rawScore += 10;
        if (hasCubeRoot) rawScore += 14;
        if (hasFractionPct) rawScore += 16;
        if (hasMixedFraction) rawScore += 15;
        if (hasMissingPower) rawScore += 12;

        let complexityScore = rawScore;
        let targetSeconds = 18;
        let tierBandLabel = 'RRB Clerk Prelims • Easy';

        if (difficulty === 'easy') {
            complexityScore = Math.max(18, Math.min(42, rawScore));
            targetSeconds = randInt(12, 16);
            tierBandLabel = 'RRB Clerk Prelims • Easy';
        } else if (difficulty === 'moderate') {
            complexityScore = Math.max(45, Math.min(72, rawScore + 12));
            targetSeconds = randInt(17, 24);
            tierBandLabel = 'RRB Clerk Prelims • Moderate';
        } else {
            complexityScore = Math.max(74, Math.min(92, rawScore + 24));
            targetSeconds = randInt(24, 32);
            tierBandLabel = 'RRB Clerk Prelims • Hard (Clerk Ceiling)';
        }

        const isClerkCompliant =
            Number.isInteger(answer) &&
            Math.abs(answer) <= 5000 &&
            answer >= 1 &&
            complexityScore <= 92;

        return {
            complexityScore,
            targetSeconds,
            tierBandLabel,
            isClerkCompliant,
            poLevelBlocked: true
        };
    }

    /**
     * Generates 4 realistic IBPS RRB Clerk exam MCQ options (A, B, C, D)
     */
    function generateFourOptions(correctAnswer) {
        const ans = Number(correctAnswer);
        const candidates = new Set();

        const offsets = [10, -10, 20, -20, 5, -5, 2, -2, 8, -8, 12, -12, 15, -15, 4, -4, 6, -6, 30, -30];

        if (ans >= 12 && ans <= 98) {
            const tens = Math.floor(ans / 10);
            const units = ans % 10;
            if (tens !== units && units !== 0) {
                const swapped = units * 10 + tens;
                if (swapped > 0 && swapped !== ans) {
                    candidates.add(swapped);
                }
            }
        }

        const shuffledOffsets = shuffle(offsets);
        for (const off of shuffledOffsets) {
            const val = ans + off;
            if (val > 0 && val !== ans) {
                candidates.add(val);
            }
            if (candidates.size >= 8) break;
        }

        let fallbackStep = 1;
        while (candidates.size < 3) {
            const val = ans + fallbackStep;
            if (val > 0 && val !== ans) candidates.add(val);
            fallbackStep++;
        }

        const candidateList = Array.from(candidates);
        const sameUnitDigit = candidateList.filter(c => Math.abs(c - ans) % 10 === 0);
        const otherDistractors = candidateList.filter(c => Math.abs(c - ans) % 10 !== 0);

        const pickedDistractors = [];
        if (sameUnitDigit.length > 0 && Math.random() < 0.55) {
            pickedDistractors.push(sameUnitDigit[0]);
        }
        for (const d of otherDistractors) {
            if (pickedDistractors.length < 3 && !pickedDistractors.includes(d)) {
                pickedDistractors.push(d);
            }
        }
        for (const d of candidateList) {
            if (pickedDistractors.length < 3 && !pickedDistractors.includes(d)) {
                pickedDistractors.push(d);
            }
        }

        const finalFour = shuffle([ans, ...pickedDistractors.slice(0, 3)]);
        const correctIndex = finalFour.indexOf(ans);

        return {
            options: finalFour,
            correctIndex
        };
    }

    /**
     * Builds the AI Speed Coach diagnosis (Oral Trick vs Minimal Pen-Note + Unit-Digit Option Elimination)
     */
    function buildSpeedCoachAdvice(rawQ, options, correctIndex) {
        const ans = rawQ.answer;
        const unitDigit = Math.abs(ans) % 10;
        const matchingOptionLabels = [];

        options.forEach((opt, idx) => {
            if (Math.abs(opt) % 10 === unitDigit) {
                matchingOptionLabels.push(`(${OPTION_LETTERS[idx]}) ${opt}`);
            }
        });

        const canEliminateByUnitDigit = matchingOptionLabels.length === 1;
        const correctLetter = OPTION_LETTERS[correctIndex];

        let unitDigitTip = '';
        if (canEliminateByUnitDigit) {
            unitDigitTip = `⚡ 4-Sec Unit-Digit Elimination Works: The answer must end in digit ${unitDigit}, and ONLY Option (${correctLetter}) ${ans} ends in ${unitDigit}! In the exam, verify the last digit and mark (${correctLetter}) without full calculation.`;
        } else {
            unitDigitTip = `🎯 Unit-Digit Split (${matchingOptionLabels.length} options end in ${unitDigit}: ${matchingOptionLabels.join(' & ')}): Instantly reject the other ${4 - matchingOptionLabels.length} options by last digit, then compare magnitude/tens digit to pick (${correctLetter}) ${ans}.`;
        }

        const solveMode = rawQ.solveMode || 'ORAL';
        const solveModeBadge = solveMode === 'ORAL'
            ? '🧠 100% Oral Solve (No Pen Needed)'
            : '✍️ Minimal Note (Jot 1 Step + Mental)';

        return {
            solveMode,
            solveModeBadge,
            oralTrick: rawQ.oralTrick || rawQ.shortcutTip,
            noteInstruction: rawQ.noteInstruction || (
                solveMode === 'ORAL'
                    ? 'Do NOT touch your pen! Writing this equation on paper wastes 6–8 seconds. Compute directly in your head.'
                    : 'Do NOT copy the full question onto rough paper! Write down ONLY the intermediate values shown above.'
            ),
            whatToWriteOnPaper: rawQ.whatToWriteOnPaper || (solveMode === 'ORAL' ? 'Nothing (0 words on paper)' : rawQ.shortcutTip),
            canEliminateByUnitDigit,
            unitDigitTip
        };
    }

    // =========================================================================
    // 1. EASY LEVEL TEMPLATES (2020–2025 + 6 Dec 2026 Shift 1 & 2 Direct BODMAS)
    // =========================================================================
    function generateEasyByPatternId(patternId) {
        if (patternId === 'E1_ADD_SUB_3DIGIT') {
            const a = randInt(125, 480);
            const b = randInt(115, 390);
            const c = randInt(85, Math.min(420, a + b - 25));
            const ans = a + b - c;
            const unitCalc = ((a % 10) + (b % 10) - (c % 10) + 20) % 10;
            return {
                patternId: 'E1_ADD_SUB_3DIGIT',
                difficulty: 'easy',
                patternName: PYQ_PATTERN_CATALOG.E1_ADD_SUB_3DIGIT.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.E1_ADD_SUB_3DIGIT.pyqYearTag,
                expression: `${a} + ${b} − ${c} = ?`,
                answer: ans,
                solveMode: 'ORAL',
                oralTrick: `Do this 100% orally: Check last digit first (${a % 10} + ${b % 10} − ${c % 10} ⇒ ends in ${unitCalc}). Then add hundreds/tens mentally: (${a} − ${c}) + ${b} = ${a - c} + ${b} = ${ans}.`,
                noteInstruction: `🚫 No Pen Needed: Never write 3-digit column addition on rough paper in RRB Clerk Prelims. Subtract ${c} from ${a} (or ${b}) in your head first to keep numbers small!`,
                whatToWriteOnPaper: 'Nothing — 100% Mental Calculation',
                shortcutTip: `Mental Grouping: (${a} − ${c}) + ${b} = ${a - c} + ${b} = ${ans} (Last digit: ${unitCalc})`,
                steps: [
                    `Step 1 (Unit Digit Check): (${a % 10} + ${b % 10} − ${c % 10}) ends in ${unitCalc}`,
                    `Step 2 (Mental Subtract First): ${a} − ${c} = ${a - c}`,
                    `Step 3 (Final Oral Sum): ${a - c} + ${b} = ${ans}`
                ],
                meta: { difficulty: 'easy', opCount: 2, hasSquareRoot: false, hasCubeRoot: false, hasFractionPct: false, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'E2_SQRT_SQUARE_SUM') {
            const r1 = randInt(11, 25);
            const r2 = randInt(12, 26);
            const c = randInt(4, 11);
            const sq1 = r1 * r1;
            const sq2 = r2 * r2;
            const cSq = c * c;
            const ans = r1 + r2 + cSq;
            return {
                patternId: 'E2_SQRT_SQUARE_SUM',
                difficulty: 'easy',
                patternName: PYQ_PATTERN_CATALOG.E2_SQRT_SQUARE_SUM.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.E2_SQRT_SQUARE_SUM.pyqYearTag,
                expression: `√${sq1} + √${sq2} + ${c}² = ?`,
                answer: ans,
                solveMode: 'ORAL',
                oralTrick: `100% Oral Recall: Instantly see √${sq1} = ${r1} and √${sq2} = ${r2} (${r1} + ${r2} = ${r1 + r2}), then add ${c}² (${cSq}) in your head ⇒ ${r1 + r2} + ${cSq} = ${ans}.`,
                noteInstruction: `🚫 No Pen Needed: If you know squares 1–30 by heart, add ${r1} + ${r2} = ${r1 + r2} and + ${cSq} = ${ans} straight from the screen.`,
                whatToWriteOnPaper: 'Nothing — 100% Mental Square Recall',
                shortcutTip: `Instant Square Recall: ${r1} + ${r2} + ${cSq} = ${ans}`,
                steps: [
                    `Step 1 (Mental Roots): √${sq1} = ${r1} and √${sq2} = ${r2} ⇒ sum = ${r1 + r2}`,
                    `Step 2 (Mental Square): ${c}² = ${cSq}`,
                    `Step 3: ${r1 + r2} + ${cSq} = ${ans}`
                ],
                meta: { difficulty: 'easy', opCount: 2, hasSquareRoot: true, hasCubeRoot: false, hasFractionPct: false, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'E3_CLEAN_PCT_HUNDREDS') {
            const p = pickOne([15, 20, 25, 30, 35, 40, 45, 50, 60, 75]);
            const q = pickOne([12, 15, 18, 20, 24, 25, 30, 40, 50]);
            const multA = randInt(2, 8) * 20;
            const multB = randInt(2, 6) * 100;
            const term1 = (p * multA) / 100;
            const term2 = (q * multB) / 100;
            const ans = term1 + term2;
            return {
                patternId: 'E3_CLEAN_PCT_HUNDREDS',
                difficulty: 'easy',
                patternName: PYQ_PATTERN_CATALOG.E3_CLEAN_PCT_HUNDREDS.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.E3_CLEAN_PCT_HUNDREDS.pyqYearTag,
                expression: `${p}% of ${multA} + ${q}% of ${multB} = ?`,
                answer: ans,
                solveMode: 'ORAL',
                oralTrick: `100% Oral Zero-Cancellation: For ${p}% of ${multA}, halve/double or cancel 100 ⇒ ${term1}. For ${q}% of ${multB}, knock off two zeroes (${q} × ${multB / 100} = ${term2}). Sum orally: ${term1} + ${term2} = ${ans}.`,
                noteInstruction: `🚫 No Pen Needed: Never write "/100" on paper! Cancel the two zeroes with your eyes on the screen and add ${term1} + ${term2} mentally.`,
                whatToWriteOnPaper: 'Nothing — Visual Zero-Cancellation',
                shortcutTip: `Visual Zero-Cancel: ${term1} + (${q} × ${multB / 100} = ${term2}) = ${ans}`,
                steps: [
                    `Step 1 (Oral %): ${p}% of ${multA} = ${term1}`,
                    `Step 2 (Zero Cancel): ${q}% of ${multB} = ${q} × ${multB / 100} = ${term2}`,
                    `Step 3 (Mental Sum): ${term1} + ${term2} = ${ans}`
                ],
                meta: { difficulty: 'easy', opCount: 2, hasSquareRoot: false, hasCubeRoot: false, hasFractionPct: false, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'E4_BODMAS_DIV_MULT') {
            const b = randInt(6, 16);
            const quotient = randInt(8, 22);
            const a = b * quotient;
            const c = randInt(4, 12);
            const d = randInt(18, 85);
            const prod = quotient * c;
            const ans = prod + d;
            return {
                patternId: 'E4_BODMAS_DIV_MULT',
                difficulty: 'easy',
                patternName: PYQ_PATTERN_CATALOG.E4_BODMAS_DIV_MULT.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.E4_BODMAS_DIV_MULT.pyqYearTag,
                expression: `${a} ÷ ${b} × ${c} + ${d} = ?`,
                answer: ans,
                solveMode: 'PEN_NOTE',
                oralTrick: `Do (${a} ÷ ${b} = ${quotient}) and (${quotient} × ${c} = ${prod}) in your head using tables.`,
                noteInstruction: `✍️ Minimal Pen Note: Do NOT copy "${a} ÷ ${b} × ${c} + ${d}"! Jot down ONLY "${prod}" on paper after multiplying ${quotient} × ${c}, then add ${d} mentally ⇒ ${ans}.`,
                whatToWriteOnPaper: `Write ONLY: ${prod} + ${d} = ${ans}`,
                shortcutTip: `BODMAS Chain: (${a} ÷ ${b} = ${quotient}) → ${quotient} × ${c} = ${prod} → + ${d} = ${ans}`,
                steps: [
                    `Step 1 (Oral Division): ${a} ÷ ${b} = ${quotient}`,
                    `Step 2 (Table Multiply): ${quotient} × ${c} = ${prod} (Jot ${prod} if needed)`,
                    `Step 3 (Oral Add): ${prod} + ${d} = ${ans}`
                ],
                meta: { difficulty: 'easy', opCount: 3, hasSquareRoot: false, hasCubeRoot: false, hasFractionPct: false, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'E6_DEC6_2026_S1_SPLIT_PCT') {
            // 6 Dec 2026 Shift 1 Exact Pattern: (15% of 480) + (25% of 640) = ?
            const p1 = pickOne([15, 35, 45]);
            const A = randInt(6, 18) * 40; // e.g. 240, 320, 480, 640
            const B = randInt(6, 20) * 40; // divisible by 4
            const term1 = (p1 * A) / 100;
            const term2 = B / 4;
            const ans = term1 + term2;
            const tenPct = A / 10;
            const fivePct = tenPct / 2;
            return {
                patternId: 'E6_DEC6_2026_S1_SPLIT_PCT',
                difficulty: 'easy',
                patternName: PYQ_PATTERN_CATALOG.E6_DEC6_2026_S1_SPLIT_PCT.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.E6_DEC6_2026_S1_SPLIT_PCT.pyqYearTag,
                expression: `(${p1}% of ${A}) + (25% of ${B}) = ?`,
                answer: ans,
                solveMode: 'ORAL',
                oralTrick: `100% Oral (6 Dec 2026 Shift 1 Trick): Split ${p1}% of ${A} using 10% (${tenPct}) and 5% (${fivePct}) ⇒ ${term1}. For 25% of ${B}, just divide ${B} ÷ 4 = ${term2} in your head! Sum: ${term1} + ${term2} = ${ans}.`,
                noteInstruction: `🚫 No Pen Needed: Never multiply ${p1} × ${A} on paper! Use mental 10%+5% split and ÷4 to solve in under 10 seconds.`,
                whatToWriteOnPaper: 'Nothing — 100% Oral Split-% & Quartering',
                shortcutTip: `Split % Orally: ${p1}% of ${A} = ${term1}; 25% of ${B} = ${B}÷4 = ${term2} ⇒ ${term1} + ${term2} = ${ans}`,
                steps: [
                    `Step 1 (Oral Split %): 10% of ${A} = ${tenPct}, 5% = ${fivePct} ⇒ ${p1}% of ${A} = ${term1}`,
                    `Step 2 (Oral Quarter): 25% of ${B} = ${B} ÷ 4 = ${term2}`,
                    `Step 3 (Mental Sum): ${term1} + ${term2} = ${ans}`
                ],
                meta: { difficulty: 'easy', opCount: 2, hasSquareRoot: false, hasCubeRoot: false, hasFractionPct: true, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'E7_DEC6_2026_S1_TWO_SQUARES_DIFF') {
            // 6 Dec 2026 Shift 1 & 2025 Pattern: (12)^2 + (14)^2 - ? = 50
            const x = randInt(11, 21);
            const y = randInt(12, 22);
            const sqX = x * x;
            const sqY = y * y;
            const rhs = randInt(35, Math.min(180, sqX + sqY - 40));
            const ans = sqX + sqY - rhs;
            return {
                patternId: 'E7_DEC6_2026_S1_TWO_SQUARES_DIFF',
                difficulty: 'easy',
                patternName: PYQ_PATTERN_CATALOG.E7_DEC6_2026_S1_TWO_SQUARES_DIFF.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.E7_DEC6_2026_S1_TWO_SQUARES_DIFF.pyqYearTag,
                expression: `(${x})² + (${y})² − ? = ${rhs}`,
                answer: ans,
                solveMode: 'ORAL',
                oralTrick: `100% Oral (6 Dec 2026 Shift 1 Trick): Recall ${x}² = ${sqX} and ${y}² = ${sqY}. Check last digit first: (${sqX % 10} + ${sqY % 10} − ${rhs % 10}) ends in ${ans % 10}. Mentally compute (${sqX} − ${rhs}) + ${sqY} = ${sqX - rhs} + ${sqY} = ${ans}!`,
                noteInstruction: `🚫 No Pen Needed: Subtract ${rhs} from ${sqX} (or ${sqY}) in your head first so you never have to add two 3-digit numbers on paper.`,
                whatToWriteOnPaper: 'Nothing — Oral Square Recall + Unit Digit',
                shortcutTip: `${x}² (${sqX}) + ${y}² (${sqY}) − ${rhs} = ${ans}`,
                steps: [
                    `Step 1 (Oral Squares): ${x}² = ${sqX} and ${y}² = ${sqY}`,
                    `Step 2 (Subtract First): ${sqX} − ${rhs} = ${sqX - rhs}`,
                    `Step 3 (Final Oral Sum): ${sqX - rhs} + ${sqY} = ${ans}`
                ],
                meta: { difficulty: 'easy', opCount: 2, hasSquareRoot: false, hasCubeRoot: false, hasFractionPct: false, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        // E5_MISSING_SQUARE_RHS
        const ans = randInt(7, 19);
        const targetSq = ans * ans;
        const a = randInt(6, 15);
        const b = randInt(5, Math.max(6, Math.floor((targetSq - 10) / a)));
        const prod = a * b;
        const c = targetSq - prod;
        const opSign = c >= 0 ? '+' : '−';
        const absC = Math.abs(c);
        return {
            patternId: 'E5_MISSING_SQUARE_RHS',
            difficulty: 'easy',
            patternName: PYQ_PATTERN_CATALOG.E5_MISSING_SQUARE_RHS.patternName,
            pyqYearTag: PYQ_PATTERN_CATALOG.E5_MISSING_SQUARE_RHS.pyqYearTag,
            expression: `${a} × ${b} ${opSign} ${absC} = (?)²`,
            answer: ans,
            solveMode: 'ORAL',
            oralTrick: `100% Oral: ${a} × ${b} = ${prod}; ${prod} ${opSign} ${absC} = ${targetSq}. Recognize ${targetSq} immediately as ${ans}² ⇒ ? = ${ans}.`,
            noteInstruction: `🚫 No Pen Needed: Compute ${a} × ${b} = ${prod} orally from multiplication tables, adjust by ${absC} to get ${targetSq}, and recall √${targetSq} = ${ans}.`,
            whatToWriteOnPaper: 'Nothing — Table + Square Recall',
            shortcutTip: `Compute LHS orally: ${prod} ${opSign} ${absC} = ${targetSq} ⇒ √${targetSq} = ${ans}`,
            steps: [
                `Step 1 (Oral Table): ${a} × ${b} = ${prod}`,
                `Step 2 (Oral Sum/Diff): ${prod} ${opSign} ${absC} = ${targetSq}`,
                `Step 3 (Square Root): (?)² = ${targetSq} ⇒ ? = √${targetSq} = ${ans}`
            ],
            meta: { difficulty: 'easy', opCount: 2, hasSquareRoot: true, hasCubeRoot: false, hasFractionPct: false, hasMixedFraction: false, hasMissingPower: true, answer: ans }
        };
    }

    function generateEasyQuestion() {
        const easyIds = [
            'E1_ADD_SUB_3DIGIT',
            'E2_SQRT_SQUARE_SUM',
            'E3_CLEAN_PCT_HUNDREDS',
            'E4_BODMAS_DIV_MULT',
            'E5_MISSING_SQUARE_RHS',
            'E6_DEC6_2026_S1_SPLIT_PCT',
            'E7_DEC6_2026_S1_TWO_SQUARES_DIFF'
        ];
        return generateEasyByPatternId(pickOne(easyIds));
    }

    // =========================================================================
    // 2. MODERATE LEVEL TEMPLATES (2020–2025 + 6 Dec 2026 Shift 2 & 3 Staples)
    // =========================================================================
    function generateModerateByPatternId(patternId) {
        if (patternId === 'M1_CLERK_FRAC_PCT') {
            const f1 = pickOne(CLERK_FRAC_PCTS_MODERATE);
            const f2 = pickOne(CLERK_FRAC_PCTS_MODERATE);
            const k1 = randInt(12, 36);
            const k2 = randInt(10, 32);
            const A = f1.den * k1;
            const B = f2.den * k2;
            const val1 = f1.num * k1;
            const val2 = f2.num * k2;
            const ans = val1 + val2;
            return {
                patternId: 'M1_CLERK_FRAC_PCT',
                difficulty: 'moderate',
                patternName: PYQ_PATTERN_CATALOG.M1_CLERK_FRAC_PCT.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.M1_CLERK_FRAC_PCT.pyqYearTag,
                expression: `${f1.label} of ${A} + ${f2.label} of ${B} = ?`,
                answer: ans,
                solveMode: 'ORAL',
                oralTrick: `100% Oral Fraction Conversion: Think "${f1.num}/${f1.den} of ${A} = ${val1}" and "${f2.num}/${f2.den} of ${B} = ${val2}", then add ${val1} + ${val2} = ${ans} in your head!`,
                noteInstruction: `🚫 No Pen Needed (or write 2 numbers max): Never multiply decimals like ${f1.label}! Convert to ${f1.num}/${f1.den} and ${f2.num}/${f2.den} mentally in 3 seconds.`,
                whatToWriteOnPaper: `Optional 2-number note: ${val1} + ${val2} = ${ans}`,
                shortcutTip: `Clerk p/q Table: (${f1.num}/${f1.den}) × ${A} = ${val1}; (${f2.num}/${f2.den}) × ${B} = ${val2} ⇒ ${val1} + ${val2} = ${ans}`,
                steps: [
                    `Step 1 (Oral p/q): ${f1.label} = ${f1.num}/${f1.den} ⇒ (${f1.num}/${f1.den}) × ${A} = ${val1}`,
                    `Step 2 (Oral p/q): ${f2.label} = ${f2.num}/${f2.den} ⇒ (${f2.num}/${f2.den}) × ${B} = ${val2}`,
                    `Step 3 (Mental Sum): ${val1} + ${val2} = ${ans}`
                ],
                meta: { difficulty: 'moderate', opCount: 3, hasSquareRoot: false, hasCubeRoot: false, hasFractionPct: true, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'M2_CUBEROOT_SQRT_CHAIN') {
            const cubeBase = randInt(6, 15);
            const sqBase = randInt(11, 24);
            const c = randInt(7, 16);
            const cubeVal = cubeBase * cubeBase * cubeBase;
            const sqVal = sqBase * sqBase;
            const prod = cubeBase * sqBase;
            const cSq = c * c;
            const ans = prod + cSq;
            return {
                patternId: 'M2_CUBEROOT_SQRT_CHAIN',
                difficulty: 'moderate',
                patternName: PYQ_PATTERN_CATALOG.M2_CUBEROOT_SQRT_CHAIN.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.M2_CUBEROOT_SQRT_CHAIN.pyqYearTag,
                expression: `∛${cubeVal} × √${sqVal} + ${c}² = ?`,
                answer: ans,
                solveMode: 'PEN_NOTE',
                oralTrick: `Decode roots orally while reading the screen: ∛${cubeVal} = ${cubeBase}, √${sqVal} = ${sqBase}, and ${c}² = ${cSq}.`,
                noteInstruction: `✍️ Minimal Pen Note: Do NOT write "∛${cubeVal} × √${sqVal}" on paper! Multiply ${cubeBase} × ${sqBase} = ${prod} and jot down ONLY "${prod} + ${cSq}" on your rough sheet.`,
                whatToWriteOnPaper: `Write ONLY: ${prod} + ${cSq} = ${ans}`,
                shortcutTip: `Decode Roots Orally: ${cubeBase} × ${sqBase} = ${prod} → + ${cSq} = ${ans}`,
                steps: [
                    `Step 1 (Oral Root Recall): ∛${cubeVal} = ${cubeBase} and √${sqVal} = ${sqBase}`,
                    `Step 2 (Multiply & Jot): ${cubeBase} × ${sqBase} = ${prod}`,
                    `Step 3 (Add ${c}²): ${prod} + ${cSq} = ${ans}`
                ],
                meta: { difficulty: 'moderate', opCount: 3, hasSquareRoot: true, hasCubeRoot: true, hasFractionPct: false, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'M3_MIXED_FRAC_SEPARATION') {
            const pairs = [
                { d: 3, n1: 1, n2: 2 },
                { d: 4, n1: 1, n2: 3 },
                { d: 5, n1: 2, n2: 3 },
                { d: 6, n1: 1, n2: 5 },
                { d: 8, n1: 3, n2: 5 }
            ];
            const pair = pickOne(pairs);
            const w1 = randInt(11, 28);
            const w2 = randInt(12, 26);
            const w3 = randInt(8, 22);
            const wholeSum = w1 + w2 - w3;
            const ans = wholeSum + 1;
            return {
                patternId: 'M3_MIXED_FRAC_SEPARATION',
                difficulty: 'moderate',
                patternName: PYQ_PATTERN_CATALOG.M3_MIXED_FRAC_SEPARATION.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.M3_MIXED_FRAC_SEPARATION.pyqYearTag,
                expression: `${w1} (${pair.n1}/${pair.d}) + ${w2} (${pair.n2}/${pair.d}) − ${w3} = ?`,
                answer: ans,
                solveMode: 'ORAL',
                oralTrick: `100% Oral Separation Trick: Add whole numbers in your head (${w1} + ${w2} − ${w3} = ${wholeSum}) and notice the fractional parts (${pair.n1}/${pair.d} + ${pair.n2}/${pair.d}) = 1. Answer is simply ${wholeSum} + 1 = ${ans}!`,
                noteInstruction: `🚫 Strictly No Pen Needed: Never convert ${w1}(${pair.n1}/${pair.d}) into an improper fraction! That wastes 25+ seconds. Separate whole numbers and fractions mentally in 6 seconds.`,
                whatToWriteOnPaper: 'Nothing — 100% Oral Whole + Fraction Split',
                shortcutTip: `Oral Whole + Fraction Split: (${w1} + ${w2} − ${w3}) + (${pair.n1}/${pair.d} + ${pair.n2}/${pair.d}) = ${wholeSum} + 1 = ${ans}`,
                steps: [
                    `Step 1 (Oral Whole Parts): ${w1} + ${w2} − ${w3} = ${wholeSum}`,
                    `Step 2 (Oral Fraction Parts): ${pair.n1}/${pair.d} + ${pair.n2}/${pair.d} = 1`,
                    `Step 3: ${wholeSum} + 1 = ${ans}`
                ],
                meta: { difficulty: 'moderate', opCount: 3, hasSquareRoot: false, hasCubeRoot: false, hasFractionPct: false, hasMixedFraction: true, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'M4_BRACKET_DIV_MISSING_MULT') {
            const e = randInt(4, 9);
            const ans = randInt(11, 28);
            const rhsTotal = ans * e;
            const d = randInt(5, Math.min(13, Math.floor(Math.sqrt(rhsTotal - 12))));
            const dSq = d * d;
            const quotient = rhsTotal - dSq;
            const c = randInt(6, 14);
            const sumAB = quotient * c;
            const A = randInt(Math.floor(sumAB * 0.35), Math.floor(sumAB * 0.65));
            const B = sumAB - A;
            return {
                patternId: 'M4_BRACKET_DIV_MISSING_MULT',
                difficulty: 'moderate',
                patternName: PYQ_PATTERN_CATALOG.M4_BRACKET_DIV_MISSING_MULT.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.M4_BRACKET_DIV_MISSING_MULT.pyqYearTag,
                expression: `(${A} + ${B}) ÷ ${c} + ${d}² = ? × ${e}`,
                answer: ans,
                solveMode: 'PEN_NOTE',
                oralTrick: `Add (${A} + ${B} = ${sumAB}) and divide by ${c} (= ${quotient}) mentally.`,
                noteInstruction: `✍️ Minimal Pen Note: Jot down ONLY "${quotient} + ${dSq} = ${rhsTotal}" on your rough sheet, then divide ${rhsTotal} ÷ ${e} = ${ans} orally.`,
                whatToWriteOnPaper: `Write ONLY: ${quotient} + ${dSq} = ${rhsTotal} → ÷ ${e} = ${ans}`,
                shortcutTip: `Clear Brackets Orally: (${sumAB} ÷ ${c} = ${quotient}) + ${dSq} = ${rhsTotal} → ${rhsTotal} ÷ ${e} = ${ans}`,
                steps: [
                    `Step 1 (Oral Bracket & Div): (${A} + ${B}) ÷ ${c} = ${sumAB} ÷ ${c} = ${quotient}`,
                    `Step 2 (Jot & Add Square): ${quotient} + ${d}² (${dSq}) = ${rhsTotal}`,
                    `Step 3 (Final Division): ? = ${rhsTotal} ÷ ${e} = ${ans}`
                ],
                meta: { difficulty: 'moderate', opCount: 4, hasSquareRoot: false, hasCubeRoot: false, hasFractionPct: false, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'M6_DEC6_2026_S2_NESTED_SQRT_BRACKET') {
            // 6 Dec 2026 Shift 2 Exact Memory-Based Pattern: [(√196 × 12) ÷ 4] + 15% of 500 = ?
            const rootBase = randInt(11, 24);
            const sqVal = rootBase * rootBase;
            const c = randInt(3, 8);
            const k = randInt(2, 6);
            const b = c * k;
            const bracketVal = rootBase * k;
            const p = pickOne([12, 15, 18, 20, 25, 35, 45]);
            const M = randInt(3, 8) * 100;
            const pctVal = (p * M) / 100;
            const ans = bracketVal + pctVal;
            return {
                patternId: 'M6_DEC6_2026_S2_NESTED_SQRT_BRACKET',
                difficulty: 'moderate',
                patternName: PYQ_PATTERN_CATALOG.M6_DEC6_2026_S2_NESTED_SQRT_BRACKET.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.M6_DEC6_2026_S2_NESTED_SQRT_BRACKET.pyqYearTag,
                expression: `[(√${sqVal} × ${b}) ÷ ${c}] + ${p}% of ${M} = ?`,
                answer: ans,
                solveMode: 'ORAL',
                oralTrick: `100% Oral (6 Dec 2026 Shift 2 Trick): Don't multiply √${sqVal} (${rootBase}) × ${b} first! Divide ${b} ÷ ${c} = ${k} inside the bracket, then multiply ${rootBase} × ${k} = ${bracketVal}. Add ${p}% of ${M} (${p} × ${M / 100} = ${pctVal}) orally ⇒ ${ans}!`,
                noteInstruction: `🚫 No Pen Needed: Dividing ${b} ÷ ${c} = ${k} first keeps the bracket calculation tiny enough to do 100% in your head.`,
                whatToWriteOnPaper: 'Nothing — Oral Divide-Before-Multiply',
                shortcutTip: `[(√${sqVal} = ${rootBase}) × (${b}÷${c} = ${k})] + (${p}×${M / 100}) = ${bracketVal} + ${pctVal} = ${ans}`,
                steps: [
                    `Step 1 (Oral Bracket Shortcut): √${sqVal} = ${rootBase} and ${b} ÷ ${c} = ${k} ⇒ ${rootBase} × ${k} = ${bracketVal}`,
                    `Step 2 (Oral Zero Cancel): ${p}% of ${M} = ${p} × ${M / 100} = ${pctVal}`,
                    `Step 3 (Mental Sum): ${bracketVal} + ${pctVal} = ${ans}`
                ],
                meta: { difficulty: 'moderate', opCount: 4, hasSquareRoot: true, hasCubeRoot: false, hasFractionPct: false, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'M7_2025_DEC6_S2_RHS_DIVISOR') {
            // 2025 Prelims & 6 Dec 2026 Shift 2 Pattern: 45% of 400 + √144 × 5 = ? ÷ 2
            const p = pickOne([25, 35, 45, 55, 65, 75]);
            const A = pickOne([200, 300, 400, 600]);
            const term1 = (p * A) / 100;
            const r = randInt(11, 19);
            const sq = r * r;
            const m = randInt(3, 7);
            const term2 = r * m;
            const lhsSum = term1 + term2;
            const k = pickOne([2, 3, 4]);
            const ans = lhsSum * k;
            return {
                patternId: 'M7_2025_DEC6_S2_RHS_DIVISOR',
                difficulty: 'moderate',
                patternName: PYQ_PATTERN_CATALOG.M7_2025_DEC6_S2_RHS_DIVISOR.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.M7_2025_DEC6_S2_RHS_DIVISOR.pyqYearTag,
                expression: `${p}% of ${A} + √${sq} × ${m} = ? ÷ ${k}`,
                answer: ans,
                solveMode: 'PEN_NOTE',
                oralTrick: `Compute ${p}% of ${A} = ${term1} and √${sq} × ${m} = ${r} × ${m} = ${term2} orally (${term1} + ${term2} = ${lhsSum}). Watch out for the RHS trap: "? ÷ ${k}" means you MULTIPLY ${lhsSum} × ${k} = ${ans}!`,
                noteInstruction: `✍️ Minimal Pen Note: Write ONLY "${term1} + ${term2} = ${lhsSum} → × ${k}" on your rough sheet so you don't accidentally divide by ${k} instead of multiplying!`,
                whatToWriteOnPaper: `Write ONLY: ${lhsSum} × ${k} = ${ans}`,
                shortcutTip: `LHS = ${term1} + ${term2} = ${lhsSum} ⇒ ? = ${lhsSum} × ${k} = ${ans}`,
                steps: [
                    `Step 1 (Oral %): ${p}% of ${A} = ${term1}`,
                    `Step 2 (Oral Root × Mult): √${sq} × ${m} = ${r} × ${m} = ${term2}`,
                    `Step 3 (Clear RHS Divisor): ? ÷ ${k} = ${lhsSum} ⇒ ? = ${lhsSum} × ${k} = ${ans}`
                ],
                meta: { difficulty: 'moderate', opCount: 4, hasSquareRoot: true, hasCubeRoot: false, hasFractionPct: false, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        // M5_PCT_REVERSAL_MISSING
        const ans = pickOne([15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 75, 80]);
        const A = pickOne([200, 300, 400, 500, 600, 800]);
        const pctPart = (ans * A) / 100;
        const b = randInt(12, 24);
        const c = randInt(6, 14);
        const prod = b * c;
        const D = pctPart + prod;
        return {
            patternId: 'M5_PCT_REVERSAL_MISSING',
            difficulty: 'moderate',
            patternName: PYQ_PATTERN_CATALOG.M5_PCT_REVERSAL_MISSING.patternName,
            pyqYearTag: PYQ_PATTERN_CATALOG.M5_PCT_REVERSAL_MISSING.pyqYearTag,
            expression: `?% of ${A} + ${b} × ${c} = ${D}`,
            answer: ans,
            solveMode: 'PEN_NOTE',
            oralTrick: `Read "?% of ${A}" immediately as "${A / 100} × ?" by cancelling two zeroes visually.`,
            noteInstruction: `✍️ Minimal Pen Note: Multiply ${b} × ${c} = ${prod} and write ONLY "${D} − ${prod} = ${pctPart}" on paper, then divide ${pctPart} by ${A / 100} orally ⇒ ${ans}.`,
            whatToWriteOnPaper: `Write ONLY: ${D} − ${prod} = ${pctPart} → ÷ ${A / 100} = ${ans}`,
            shortcutTip: `?% of ${A} is ${A / 100}×? ⇒ (${D} − ${prod}) ÷ ${A / 100} = ${pctPart} ÷ ${A / 100} = ${ans}`,
            steps: [
                `Step 1 (Multiply): ${b} × ${c} = ${prod}`,
                `Step 2 (Subtract): ${A / 100} × ? = ${D} − ${prod} = ${pctPart}`,
                `Step 3 (Oral Divide): ? = ${pctPart} ÷ ${A / 100} = ${ans}`
            ],
            meta: { difficulty: 'moderate', opCount: 3, hasSquareRoot: false, hasCubeRoot: false, hasFractionPct: true, hasMixedFraction: false, hasMissingPower: false, answer: ans }
        };
    }

    function generateModerateQuestion() {
        const modIds = [
            'M1_CLERK_FRAC_PCT',
            'M2_CUBEROOT_SQRT_CHAIN',
            'M3_MIXED_FRAC_SEPARATION',
            'M4_BRACKET_DIV_MISSING_MULT',
            'M5_PCT_REVERSAL_MISSING',
            'M6_DEC6_2026_S2_NESTED_SQRT_BRACKET',
            'M7_2025_DEC6_S2_RHS_DIVISOR'
        ];
        return generateModerateByPatternId(pickOne(modIds));
    }

    // =========================================================================
    // 3. HARD LEVEL TEMPLATES (2020–2025 + 6 Dec 2026 Shift 3 & 4 Clerk Ceiling)
    // =========================================================================
    function generateHardByPatternId(patternId) {
        if (patternId === 'H1_MULTI_FRAC_PCT_ROOT') {
            const f1 = pickOne(CLERK_FRAC_PCTS_HARD);
            const f2 = pickOne(CLERK_FRAC_PCTS_HARD);
            const k1 = randInt(12, 32);
            const k2 = randInt(10, 28);
            const A = f1.den * k1;
            const B = f2.den * k2;
            const val1 = f1.num * k1;
            const val2 = f2.num * k2;
            const r = randInt(11, 25);
            const sq = r * r;
            const ans = val1 + val2 - r;
            return {
                patternId: 'H1_MULTI_FRAC_PCT_ROOT',
                difficulty: 'hard',
                patternName: PYQ_PATTERN_CATALOG.H1_MULTI_FRAC_PCT_ROOT.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.H1_MULTI_FRAC_PCT_ROOT.pyqYearTag,
                expression: `${f1.label} of ${A} + ${f2.label} of ${B} − √${sq} = ?`,
                answer: ans,
                solveMode: 'PEN_NOTE',
                oralTrick: `Convert both percentages orally using Clerk p/q ratios: ${f1.label} = ${f1.num}/${f1.den} (${A}÷${f1.den}×${f1.num} = ${val1}) and ${f2.label} = ${f2.num}/${f2.den} (${B}÷${f2.den}×${f2.num} = ${val2}); √${sq} = ${r}.`,
                noteInstruction: `✍️ Minimal Pen Note: Never write the percentages or fractions on paper! Compute each term orally and jot ONLY the 3 resulting integers: "${val1} + ${val2} − ${r}" on your rough sheet.`,
                whatToWriteOnPaper: `Write ONLY: ${val1} + ${val2} − ${r} = ${ans}`,
                shortcutTip: `Clerk p/q Table: (${f1.num}/${f1.den})×${A} = ${val1}; (${f2.num}/${f2.den})×${B} = ${val2}; √${sq} = ${r} ⇒ ${val1} + ${val2} − ${r} = ${ans}`,
                steps: [
                    `Step 1 (Oral p/q): ${f1.label} of ${A} = (${f1.num}/${f1.den}) × ${A} = ${val1} (Jot ${val1})`,
                    `Step 2 (Oral p/q): ${f2.label} of ${B} = (${f2.num}/${f2.den}) × ${B} = ${val2} (Jot +${val2})`,
                    `Step 3 (Subtract Root): ${val1} + ${val2} − ${r} = ${ans}`
                ],
                meta: { difficulty: 'hard', opCount: 4, hasSquareRoot: true, hasCubeRoot: false, hasFractionPct: true, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'H2_DIFF_OF_SQUARES_CUBE') {
            const b = randInt(11, 21);
            const diff = randInt(4, 10);
            const a = b + diff;
            const c = diff;
            const cubeBase = randInt(7, 15);
            const cubeVal = cubeBase * cubeBase * cubeBase;
            const divResult = a + b;
            const ans = divResult + cubeBase;
            return {
                patternId: 'H2_DIFF_OF_SQUARES_CUBE',
                difficulty: 'hard',
                patternName: PYQ_PATTERN_CATALOG.H2_DIFF_OF_SQUARES_CUBE.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.H2_DIFF_OF_SQUARES_CUBE.pyqYearTag,
                expression: `(${a}² − ${b}²) ÷ ${c} + ∛${cubeVal} = ?`,
                answer: ans,
                solveMode: 'ORAL',
                oralTrick: `100% Oral Algebraic Shortcut: Notice ${a} − ${b} = ${diff}, which cancels "÷ ${c}" completely! So (${a}² − ${b}²) ÷ ${c} is just (${a} + ${b}) = ${divResult}. Add ∛${cubeVal} (${cubeBase}) orally ⇒ ${divResult} + ${cubeBase} = ${ans}!`,
                noteInstruction: `🚫 No Pen Needed: Do NOT calculate ${a}² (${a * a}) and ${b}² (${b * b}) on paper! Using (a − b)(a + b) ÷ c cancels ${c} in your head and saves 18+ seconds.`,
                whatToWriteOnPaper: 'Nothing — 100% Oral (a − b) Cancellation Trick',
                shortcutTip: `(a² − b²) ÷ (a − b) = a + b ⇒ (${a} + ${b}) + ∛${cubeVal} = ${divResult} + ${cubeBase} = ${ans}`,
                steps: [
                    `Step 1 (Oral Identity): (${a}² − ${b}²) ÷ ${c} = (${a} − ${b})(${a} + ${b}) ÷ ${c} = ${a + b}`,
                    `Step 2 (Oral Cube Root): ∛${cubeVal} = ${cubeBase}`,
                    `Step 3 (Mental Sum): ${a + b} + ${cubeBase} = ${ans}`
                ],
                meta: { difficulty: 'hard', opCount: 4, hasSquareRoot: false, hasCubeRoot: true, hasFractionPct: false, hasMixedFraction: false, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'H3_FRAC_DIV_MULT_CHAIN') {
            const ans = randInt(11, 24);
            const targetSq = ans * ans;
            const q = randInt(3, 7);
            const s = randInt(4, 8);
            const p = randInt(2, q - 1);
            const r = randInt(2, s - 1);
            const mult = randInt(3, 8);
            const N = q * s * mult;
            const chainVal = p * r * mult;
            const k = targetSq - chainVal;
            const sign = k >= 0 ? '+' : '−';
            const absK = Math.abs(k);
            return {
                patternId: 'H3_FRAC_DIV_MULT_CHAIN',
                difficulty: 'hard',
                patternName: PYQ_PATTERN_CATALOG.H3_FRAC_DIV_MULT_CHAIN.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.H3_FRAC_DIV_MULT_CHAIN.pyqYearTag,
                expression: `(${p}/${q}) of (${r}/${s}) of ${N} ${sign} ${absK} = (?)²`,
                answer: ans,
                solveMode: 'PEN_NOTE',
                oralTrick: `Multiply denominators (${q} × ${s} = ${q * s}) and divide ${N} ÷ ${q * s} = ${mult} in your head.`,
                noteInstruction: `✍️ Minimal Pen Note: Multiply numerators ${p} × ${r} × ${mult} = ${chainVal} and jot ONLY "${chainVal} ${sign} ${absK} = ${targetSq}" on paper, then recall √${targetSq} = ${ans}.`,
                whatToWriteOnPaper: `Write ONLY: ${chainVal} ${sign} ${absK} = ${targetSq} ⇒ √ = ${ans}`,
                shortcutTip: `Denominator Cancel: ${N} ÷ (${q}×${s}) = ${mult} ⇒ ${p}×${r}×${mult} = ${chainVal} ⇒ ${chainVal} ${sign} ${absK} = ${targetSq} = ${ans}²`,
                steps: [
                    `Step 1 (Oral Denominator Cancel): ${N} ÷ (${q} × ${s}) = ${mult}`,
                    `Step 2 (Jot Product): ${p} × ${r} × ${mult} = ${chainVal}`,
                    `Step 3 (Find Root): ${chainVal} ${sign} ${absK} = ${targetSq} ⇒ ? = √${targetSq} = ${ans}`
                ],
                meta: { difficulty: 'hard', opCount: 4, hasSquareRoot: true, hasCubeRoot: false, hasFractionPct: true, hasMixedFraction: false, hasMissingPower: true, answer: ans }
            };
        }

        if (patternId === 'H4_DECIMAL_HALF_DOUBLE') {
            const halfBase1 = randInt(11, 25);
            const even1 = randInt(3, 9) * 2;
            const halfBase2 = randInt(12, 24);
            const even2 = randInt(3, 8) * 2;
            const term1 = (halfBase1 * 2 + 1) * (even1 / 2);
            const term2 = (halfBase2 * 2 + 1) * (even2 / 2);
            const subA = randInt(8, 16);
            const subB = randInt(5, 11);
            const term3 = subA * subB;
            const ans = term1 + term2 - term3;
            return {
                patternId: 'H4_DECIMAL_HALF_DOUBLE',
                difficulty: 'hard',
                patternName: PYQ_PATTERN_CATALOG.H4_DECIMAL_HALF_DOUBLE.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.H4_DECIMAL_HALF_DOUBLE.pyqYearTag,
                expression: `${halfBase1}.5 × ${even1} + ${halfBase2}.5 × ${even2} − ${subA} × ${subB} = ?`,
                answer: ans,
                solveMode: 'PEN_NOTE',
                oralTrick: `Use the Double-and-Halve trick orally: ${halfBase1}.5 × ${even1} becomes ${halfBase1 * 2 + 1} × ${even1 / 2} = ${term1}, and ${halfBase2}.5 × ${even2} becomes ${halfBase2 * 2 + 1} × ${even2 / 2} = ${term2}!`,
                noteInstruction: `✍️ Minimal Pen Note: Never multiply decimals on paper! Convert to whole-number products orally and jot down ONLY the 3 resulting values: "${term1} + ${term2} − ${term3}" on your rough sheet.`,
                whatToWriteOnPaper: `Write ONLY: ${term1} + ${term2} − ${term3} = ${ans}`,
                shortcutTip: `Double & Halve: (${halfBase1 * 2 + 1} × ${even1 / 2} = ${term1}) + (${halfBase2 * 2 + 1} × ${even2 / 2} = ${term2}) − ${term3} = ${ans}`,
                steps: [
                    `Step 1 (Oral Double & Halve): ${halfBase1}.5 × ${even1} = ${halfBase1 * 2 + 1} × ${even1 / 2} = ${term1}`,
                    `Step 2 (Oral Double & Halve): ${halfBase2}.5 × ${even2} = ${halfBase2 * 2 + 1} × ${even2 / 2} = ${term2}`,
                    `Step 3 (Jot & Combine): ${term1} + ${term2} − ${term3} = ${ans}`
                ],
                meta: { difficulty: 'hard', opCount: 4, hasSquareRoot: false, hasCubeRoot: false, hasFractionPct: false, hasMixedFraction: true, hasMissingPower: false, answer: ans }
            };
        }

        if (patternId === 'H6_DEC6_2026_S3_FRAC_PCT_EQ_SQ_MINUS') {
            // 2025 Prelims & 6 Dec 2026 Shift 3 Exact Memory-Based Pattern: (3/5) of 450 + 15% of 300 = (?)² - 45
            const ans = randInt(14, 25);
            const targetSq = ans * ans;
            const q = pickOne([5, 6, 8, 9]);
            const p = randInt(2, q - 1);
            const mult = randInt(12, 35);
            const A = q * mult;
            const term1 = p * mult;
            const r = pickOne([15, 20, 25, 30]);
            const B = pickOne([200, 300, 400]);
            const term2 = (r * B) / 100;
            const lhsSum = term1 + term2;
            const k = targetSq - lhsSum;
            const rhsSign = k >= 0 ? '−' : '+';
            const absK = Math.abs(k);
            return {
                patternId: 'H6_DEC6_2026_S3_FRAC_PCT_EQ_SQ_MINUS',
                difficulty: 'hard',
                patternName: PYQ_PATTERN_CATALOG.H6_DEC6_2026_S3_FRAC_PCT_EQ_SQ_MINUS.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.H6_DEC6_2026_S3_FRAC_PCT_EQ_SQ_MINUS.pyqYearTag,
                expression: `(${p}/${q}) of ${A} + ${r}% of ${B} = (?)² ${rhsSign} ${absK}`,
                answer: ans,
                solveMode: 'PEN_NOTE',
                oralTrick: `Decode (${p}/${q}) of ${A} = ${p} × ${mult} = ${term1} and ${r}% of ${B} = ${term2} in your head.`,
                noteInstruction: `✍️ Minimal Pen Note (6 Dec 2026 Shift 3 Trick): Jot down ONLY "${term1} + ${term2} ${k >= 0 ? '+' : '−'} ${absK} = ${targetSq}" on rough paper, then take √${targetSq} = ${ans}!`,
                whatToWriteOnPaper: `Write ONLY: ${term1} + ${term2} ${k >= 0 ? '+' : '−'} ${absK} = ${targetSq} ⇒ √ = ${ans}`,
                shortcutTip: `(${p}/${q}×${A} = ${term1}) + (${r}% of ${B} = ${term2}) = ${lhsSum} ⇒ (?)² = ${targetSq} ⇒ ? = ${ans}`,
                steps: [
                    `Step 1 (Oral Fraction): (${p}/${q}) of ${A} = ${p} × (${A} ÷ ${q}) = ${term1}`,
                    `Step 2 (Oral %): ${r}% of ${B} = ${term2}`,
                    `Step 3 (Balance & Root): (?)² = ${term1} + ${term2} ${k >= 0 ? '+' : '−'} ${absK} = ${targetSq} ⇒ ? = √${targetSq} = ${ans}`
                ],
                meta: { difficulty: 'hard', opCount: 4, hasSquareRoot: true, hasCubeRoot: false, hasFractionPct: true, hasMixedFraction: false, hasMissingPower: true, answer: ans }
            };
        }

        if (patternId === 'H7_DEC6_2026_S4_COMMON_FACTOR_DIV') {
            // 2025 Prelims & 6 Dec 2026 Shift 4 Exact Pattern: ? × 14 = 560 + 420 - 140
            const k = pickOne([12, 13, 14, 15, 16, 17, 18, 19]);
            const q1 = randInt(20, 45);
            const q2 = randInt(15, 35);
            const q3 = randInt(8, 22);
            const A = k * q1;
            const B = k * q2;
            const C = k * q3;
            const ans = q1 + q2 - q3;
            return {
                patternId: 'H7_DEC6_2026_S4_COMMON_FACTOR_DIV',
                difficulty: 'hard',
                patternName: PYQ_PATTERN_CATALOG.H7_DEC6_2026_S4_COMMON_FACTOR_DIV.patternName,
                pyqYearTag: PYQ_PATTERN_CATALOG.H7_DEC6_2026_S4_COMMON_FACTOR_DIV.pyqYearTag,
                expression: `? × ${k} = ${A} + ${B} − ${C}`,
                answer: ans,
                solveMode: 'ORAL',
                oralTrick: `100% Oral Common-Factor Trick (6 Dec 2026 Shift 4): Notice ${A}, ${B}, and ${C} are all multiples of ${k}! Divide each term by ${k} orally (${A}÷${k} = ${q1}, ${B}÷${k} = ${q2}, ${C}÷${k} = ${q3}) ⇒ ? = ${q1} + ${q2} − ${q3} = ${ans}!`,
                noteInstruction: `🚫 No Pen Needed: Or simply add/subtract (${A} + ${B} − ${C} = ${A + B - C}) and divide by ${k} = ${ans}. Factoring out ${k} first lets you solve in 8 seconds without paper!`,
                whatToWriteOnPaper: 'Nothing — Oral Factor Division by ' + k,
                shortcutTip: `Divide each term by ${k} orally: (${A}÷${k}) + (${B}÷${k}) − (${C}÷${k}) = ${q1} + ${q2} − ${q3} = ${ans}`,
                steps: [
                    `Step 1 (Divide Each Term by ${k} Orally): ${A} ÷ ${k} = ${q1}, ${B} ÷ ${k} = ${q2}, ${C} ÷ ${k} = ${q3}`,
                    `Step 2 (Mental Combine): ${q1} + ${q2} − ${q3} = ${ans}`,
                    `Alternative: (${A} + ${B} − ${C}) ÷ ${k} = ${A + B - C} ÷ ${k} = ${ans}`
                ],
                meta: { difficulty: 'hard', opCount: 4, hasSquareRoot: false, hasCubeRoot: false, hasFractionPct: false, hasMixedFraction: true, hasMissingPower: false, answer: ans }
            };
        }

        // H5_TWO_SIDE_BALANCING
        const c = randInt(5, 12);
        const ans = randInt(12, 34);
        const rhsMult = ans * c;
        const rootVal = randInt(12, 24);
        const D = rootVal * rootVal;
        const totalLHS = rhsMult + rootVal;
        const b = randInt(8, Math.min(18, Math.floor(Math.sqrt(totalLHS - 40))));
        const bSq = b * b;
        const pctTarget = totalLHS - bSq;
        const cleanP = 25;
        const cleanA = pctTarget * 4;
        return {
            patternId: 'H5_TWO_SIDE_BALANCING',
            difficulty: 'hard',
            patternName: PYQ_PATTERN_CATALOG.H5_TWO_SIDE_BALANCING.patternName,
            pyqYearTag: PYQ_PATTERN_CATALOG.H5_TWO_SIDE_BALANCING.pyqYearTag,
            expression: `${cleanP}% of ${cleanA} + ${b}² − √${D} = ? × ${c}`,
            answer: ans,
            solveMode: 'PEN_NOTE',
            oralTrick: `Decode each term orally: 25% of ${cleanA} is ${cleanA} ÷ 4 = ${pctTarget}; ${b}² = ${bSq}; √${D} = ${rootVal}.`,
            noteInstruction: `✍️ Minimal Pen Note: Write down ONLY the 3 decoded numbers "${pctTarget} + ${bSq} − ${rootVal} = ${rhsMult}" on paper, then divide ${rhsMult} ÷ ${c} = ${ans} mentally.`,
            whatToWriteOnPaper: `Write ONLY: ${pctTarget} + ${bSq} − ${rootVal} = ${rhsMult} → ÷ ${c} = ${ans}`,
            shortcutTip: `Decode & Jot: ${pctTarget} + ${bSq} − ${rootVal} = ${rhsMult} ⇒ ${rhsMult} ÷ ${c} = ${ans}`,
            steps: [
                `Step 1 (Oral Decode): 25% of ${cleanA} = ${pctTarget}, ${b}² = ${bSq}, √${D} = ${rootVal}`,
                `Step 2 (Jot & Combine LHS): ${pctTarget} + ${bSq} − ${rootVal} = ${rhsMult}`,
                `Step 3 (Oral Divide): ? = ${rhsMult} ÷ ${c} = ${ans}`
            ],
            meta: { difficulty: 'hard', opCount: 4, hasSquareRoot: true, hasCubeRoot: false, hasFractionPct: true, hasMixedFraction: false, hasMissingPower: false, answer: ans }
        };
    }

    function generateHardQuestion() {
        const hardIds = [
            'H1_MULTI_FRAC_PCT_ROOT',
            'H2_DIFF_OF_SQUARES_CUBE',
            'H3_FRAC_DIV_MULT_CHAIN',
            'H4_DECIMAL_HALF_DOUBLE',
            'H5_TWO_SIDE_BALANCING',
            'H6_DEC6_2026_S3_FRAC_PCT_EQ_SQ_MINUS',
            'H7_DEC6_2026_S4_COMMON_FACTOR_DIV'
        ];
        return generateHardByPatternId(pickOne(hardIds));
    }

    /**
     * Generates a single verified question by exact patternId (used by the AI Weakness Practice engine
     * and the 6 Dec 2026 / 2025 Special Mode)
     */
    function generateQuestionByPatternId(patternId) {
        const info = PYQ_PATTERN_CATALOG[patternId];
        if (!info) {
            return generateSingleQuestion('moderate');
        }

        for (let attempt = 0; attempt < 35; attempt++) {
            let rawQ;
            if (info.difficulty === 'easy') {
                rawQ = generateEasyByPatternId(patternId);
            } else if (info.difficulty === 'moderate') {
                rawQ = generateModerateByPatternId(patternId);
            } else {
                rawQ = generateHardByPatternId(patternId);
            }

            const aiAnalysis = analyzeQuestionComplexity(rawQ.meta);
            if (!aiAnalysis.isClerkCompliant) continue;

            const { options, correctIndex } = generateFourOptions(rawQ.answer);
            const speedCoach = buildSpeedCoachAdvice(rawQ, options, correctIndex);

            return {
                patternId: rawQ.patternId,
                difficulty: info.difficulty,
                patternName: rawQ.patternName,
                pyqYearTag: rawQ.pyqYearTag,
                expression: rawQ.expression,
                answer: rawQ.answer,
                options,
                correctIndex,
                shortcutTip: rawQ.shortcutTip,
                steps: rawQ.steps,
                aiAnalysis,
                speedCoach
            };
        }

        return generateSingleQuestion(info.difficulty);
    }

    /**
     * Generates a single verified RRB Clerk Simplification question for the specified difficulty
     * ('easy' | 'moderate' | 'hard').
     */
    function generateSingleQuestion(difficulty) {
        const normDiff = ['easy', 'moderate', 'hard'].includes(difficulty) ? difficulty : 'moderate';

        for (let attempt = 0; attempt < 40; attempt++) {
            let rawQ;
            if (normDiff === 'easy') {
                rawQ = generateEasyQuestion();
            } else if (normDiff === 'moderate') {
                rawQ = generateModerateQuestion();
            } else {
                rawQ = generateHardQuestion();
            }

            const aiAnalysis = analyzeQuestionComplexity(rawQ.meta);
            if (!aiAnalysis.isClerkCompliant) {
                continue;
            }

            const { options, correctIndex } = generateFourOptions(rawQ.answer);
            const speedCoach = buildSpeedCoachAdvice(rawQ, options, correctIndex);

            return {
                patternId: rawQ.patternId,
                difficulty: normDiff,
                patternName: rawQ.patternName,
                pyqYearTag: rawQ.pyqYearTag,
                expression: rawQ.expression,
                answer: rawQ.answer,
                options,
                correctIndex,
                shortcutTip: rawQ.shortcutTip,
                steps: rawQ.steps,
                aiAnalysis,
                speedCoach
            };
        }

        const fallbackRaw = generateEasyByPatternId('E6_DEC6_2026_S1_SPLIT_PCT');
        const { options, correctIndex } = generateFourOptions(fallbackRaw.answer);
        const speedCoach = buildSpeedCoachAdvice(fallbackRaw, options, correctIndex);
        return {
            patternId: fallbackRaw.patternId,
            difficulty: normDiff,
            patternName: fallbackRaw.patternName,
            pyqYearTag: fallbackRaw.pyqYearTag,
            expression: fallbackRaw.expression,
            answer: fallbackRaw.answer,
            options,
            correctIndex,
            shortcutTip: fallbackRaw.shortcutTip,
            steps: fallbackRaw.steps,
            aiAnalysis: analyzeQuestionComplexity(fallbackRaw.meta),
            speedCoach
        };
    }

    /**
     * Client-Side AI Adaptive Difficulty Controller
     */
    function getNextAdaptiveDifficulty(history, currentDifficulty) {
        if (!Array.isArray(history) || history.length === 0) {
            return currentDifficulty || 'easy';
        }
        const recent = history.slice(-3);
        const correctRecent = recent.filter(h => h.status === 'correct');
        const fastRecent = correctRecent.filter(h => h.timeTakenSec <= (h.targetSeconds || 22));

        if (currentDifficulty === 'easy' && correctRecent.length >= 2 && fastRecent.length >= 1) {
            return 'moderate';
        }
        if (currentDifficulty === 'moderate') {
            if (correctRecent.length === 3 && fastRecent.length >= 2) {
                return 'hard';
            }
            const wrongOrSkipped = recent.filter(h => h.status !== 'correct').length;
            if (wrongOrSkipped >= 2) {
                return 'easy';
            }
            return 'moderate';
        }
        if (currentDifficulty === 'hard') {
            const wrongOrSkipped = recent.filter(h => h.status !== 'correct').length;
            if (wrongOrSkipped >= 2) {
                return 'moderate';
            }
            return 'hard';
        }
        return 'moderate';
    }

    /**
     * Generates a full quiz question set for a chosen mode:
     * - 'easy' | 'moderate' | 'hard' | 'exam_mix'
     * - 'dec6_2026_special': Exclusively 6 Dec 2026 (All 4 Shifts: Shift 1, 2, 3, 4) + 2025 RRB Clerk Prelims memory-based patterns
     */
    function generateQuestionSet(mode, totalQuestions) {
        const count = Math.max(1, Math.min(100, Number(totalQuestions) || 15));
        const usedExpressions = new Set();
        const questions = [];

        if (mode === 'dec6_2026_special') {
            // Cycle through all 6 latest 6 Dec 2026 (Shift 1-4) & 2025 patterns + core high-frequency shift staples
            const specialIds = [
                'E6_DEC6_2026_S1_SPLIT_PCT',
                'E7_DEC6_2026_S1_TWO_SQUARES_DIFF',
                'M6_DEC6_2026_S2_NESTED_SQRT_BRACKET',
                'M7_2025_DEC6_S2_RHS_DIVISOR',
                'H6_DEC6_2026_S3_FRAC_PCT_EQ_SQ_MINUS',
                'H7_DEC6_2026_S4_COMMON_FACTOR_DIV',
                'M1_CLERK_FRAC_PCT',
                'M2_CUBEROOT_SQRT_CHAIN'
            ];
            for (let i = 0; i < count; i++) {
                const pid = specialIds[i % specialIds.length];
                let q = null;
                for (let retry = 0; retry < 15; retry++) {
                    const candidate = generateQuestionByPatternId(pid);
                    if (!usedExpressions.has(candidate.expression)) {
                        q = candidate;
                        usedExpressions.add(candidate.expression);
                        break;
                    }
                }
                if (!q) q = generateQuestionByPatternId(pid);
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

        for (let i = 0; i < count; i++) {
            let tier = mode;
            if (mode === 'exam_mix') {
                const ratio = i / count;
                if (ratio < 0.4) tier = 'easy';
                else if (ratio < 0.8) tier = 'moderate';
                else tier = 'hard';
            }

            let q = null;
            for (let retry = 0; retry < 15; retry++) {
                const candidate = generateSingleQuestion(tier);
                if (!usedExpressions.has(candidate.expression)) {
                    q = candidate;
                    usedExpressions.add(candidate.expression);
                    break;
                }
            }
            if (!q) {
                q = generateSingleQuestion(tier);
            }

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
     * AI Weakness & Calculation Speed Tracker
     */
    function analyzeWeaknessProfile(answeredQuestions, existingProfile) {
        const baseStats = {};
        if (existingProfile && existingProfile.patternStats) {
            for (const [pid, stat] of Object.entries(existingProfile.patternStats)) {
                baseStats[pid] = { ...stat };
            }
        }

        const list = Array.isArray(answeredQuestions) ? answeredQuestions : [];
        for (const q of list) {
            if (!q || !q.patternId || q.status === 'unanswered') continue;
            const pid = q.patternId;
            const catalogInfo = PYQ_PATTERN_CATALOG[pid] || {
                patternId: pid,
                difficulty: q.difficulty || 'moderate',
                patternName: q.patternName || 'RRB Clerk Simplification',
                pyqYearTag: q.pyqYearTag || 'RRB Clerk Prelims 2020–2026',
                defaultSolveMode: (q.speedCoach && q.speedCoach.solveMode) || 'ORAL',
                coachSummary: (q.speedCoach && q.speedCoach.oralTrick) || q.shortcutTip || ''
            };

            if (!baseStats[pid]) {
                baseStats[pid] = {
                    patternId: pid,
                    patternName: catalogInfo.patternName,
                    difficulty: catalogInfo.difficulty,
                    pyqYearTag: catalogInfo.pyqYearTag,
                    solveMode: catalogInfo.defaultSolveMode,
                    coachSummary: catalogInfo.coachSummary,
                    attempts: 0,
                    answeredCount: 0,
                    answeredTimeSec: 0,
                    answeredTargetSum: 0,
                    correct: 0,
                    wrong: 0,
                    skipped: 0,
                    slowCount: 0,
                    totalTimeSec: 0,
                    targetTimeSum: 0
                };
            }

            const st = baseStats[pid];
            if (typeof st.answeredCount !== 'number') {
                st.answeredCount = (st.correct || 0) + (st.wrong || 0);
                st.answeredTimeSec = st.totalTimeSec || 0;
                st.answeredTargetSum = st.targetTimeSum || 0;
            }

            const targetSec = (q.aiAnalysis && q.aiAnalysis.targetSeconds) || 20;
            const takenSec = Number(q.timeTakenSec) || 0;

            st.attempts += 1;
            st.totalTimeSec = +(st.totalTimeSec + takenSec).toFixed(1);
            st.targetTimeSum += targetSec;

            if (q.status === 'correct') {
                st.correct += 1;
                st.answeredCount += 1;
                st.answeredTimeSec = +(st.answeredTimeSec + takenSec).toFixed(1);
                st.answeredTargetSum += targetSec;
                if (takenSec > targetSec) {
                    st.slowCount += 1;
                }
            } else if (q.status === 'wrong') {
                st.wrong += 1;
                st.answeredCount += 1;
                st.answeredTimeSec = +(st.answeredTimeSec + takenSec).toFixed(1);
                st.answeredTargetSum += targetSec;
                if (takenSec > targetSec) {
                    st.slowCount += 1;
                }
            } else if (q.status === 'skipped') {
                st.skipped += 1;
            }
        }

        const problemPatterns = [];
        const masteredPatterns = [];

        for (const pid of Object.keys(baseStats)) {
            const st = baseStats[pid];
            const ansCount = typeof st.answeredCount === 'number'
                ? st.answeredCount
                : ((st.correct || 0) + (st.wrong || 0));
            const ansTime = typeof st.answeredTimeSec === 'number' ? st.answeredTimeSec : (st.totalTimeSec || 0);
            const ansTarget = typeof st.answeredTargetSum === 'number' ? st.answeredTargetSum : (st.targetTimeSum || 0);

            const avgTimeSec = ansCount > 0
                ? +(ansTime / ansCount).toFixed(1)
                : (st.attempts > 0 ? +(st.totalTimeSec / st.attempts).toFixed(1) : 0);
            const avgTargetSec = ansCount > 0
                ? Math.round(ansTarget / ansCount)
                : (st.attempts > 0 ? Math.round(st.targetTimeSum / st.attempts) : 20);
            const accuracyPct = st.attempts > 0 ? Math.round((st.correct / st.attempts) * 100) : 0;
            const timeOverrunSec = Math.max(0, +(avgTimeSec - avgTargetSec).toFixed(1));

            const hasAccuracyIssue = st.wrong > 0 || st.skipped > 0;
            // Strictly flag as a Speed Problem only when the average solve time actually exceeds the target time
            const hasSpeedIssue = ansCount > 0 && avgTimeSec > avgTargetSec;

            let problemStatus = 'MASTERED';
            if (hasAccuracyIssue && hasSpeedIssue) {
                problemStatus = 'ACCURACY_AND_SPEED_PROBLEM';
            } else if (hasAccuracyIssue) {
                problemStatus = 'ACCURACY_PROBLEM';
            } else if (hasSpeedIssue) {
                problemStatus = 'SPEED_PROBLEM';
            }

            const weaknessScore = Math.round(
                st.wrong * 65 +
                st.skipped * 48 +
                (hasSpeedIssue ? st.slowCount * 22 + timeOverrunSec * 2 : 0)
            );

            const catalogEntry = PYQ_PATTERN_CATALOG[pid];
            const solveMode = (catalogEntry && catalogEntry.defaultSolveMode) || st.solveMode || 'ORAL';
            const modeTag = solveMode === 'ORAL'
                ? '🧠 Solve 100% Orally (No Pen)'
                : '✍️ Use Minimal 1-Line Pen Note';

            let aiPrescription = '';
            if (problemStatus === 'ACCURACY_AND_SPEED_PROBLEM') {
                aiPrescription = `${modeTag}: You had ${st.wrong} wrong / ${st.skipped} skipped and averaged ${avgTimeSec}s (Target: ${avgTargetSec}s). ${catalogEntry ? catalogEntry.coachSummary : st.coachSummary}`;
            } else if (problemStatus === 'ACCURACY_PROBLEM') {
                aiPrescription = `${modeTag}: You lost marks (${st.wrong} wrong, ${st.skipped} skipped). Focus on exact step order: ${catalogEntry ? catalogEntry.coachSummary : st.coachSummary}`;
            } else if (problemStatus === 'SPEED_PROBLEM') {
                aiPrescription = `${modeTag}: Accuracy is good (${accuracyPct}%), but you took ${avgTimeSec}s vs ${avgTargetSec}s target (+${timeOverrunSec}s extra). Stop writing full steps: ${catalogEntry ? catalogEntry.coachSummary : st.coachSummary}`;
            } else {
                aiPrescription = `✓ RRB Clerk Cutoff Speed Achieved (${avgTimeSec}s avg vs ${avgTargetSec}s target, ${accuracyPct}% accuracy).`;
            }

            const enriched = {
                ...st,
                avgTimeSec,
                avgTargetSec,
                accuracyPct,
                timeOverrunSec,
                problemStatus,
                weaknessScore,
                solveMode,
                aiPrescription
            };

            baseStats[pid] = enriched;
            if (problemStatus !== 'MASTERED') {
                problemPatterns.push(enriched);
            } else {
                masteredPatterns.push(enriched);
            }
        }

        problemPatterns.sort((a, b) => b.weaknessScore - a.weaknessScore);
        masteredPatterns.sort((a, b) => a.avgTimeSec - b.avgTimeSec);

        return {
            patternStats: baseStats,
            problemPatterns,
            masteredPatterns,
            totalTrackedAttempts: Object.values(baseStats).reduce((s, x) => s + x.attempts, 0),
            updatedAt: new Date().toISOString()
        };
    }

    /**
     * Generates a targeted quiz set containing ONLY the user's weak / slow problem patterns
     */
    function generateWeaknessFocusedSet(weakPatternIds, totalQuestions) {
        const count = Math.max(1, Math.min(100, Number(totalQuestions) || 10));
        const validIds = (Array.isArray(weakPatternIds) ? weakPatternIds : [])
            .filter(id => Boolean(PYQ_PATTERN_CATALOG[id]));

        const targetPatternIds = validIds.length > 0
            ? validIds
            : [
                'E6_DEC6_2026_S1_SPLIT_PCT',
                'M6_DEC6_2026_S2_NESTED_SQRT_BRACKET',
                'H6_DEC6_2026_S3_FRAC_PCT_EQ_SQ_MINUS',
                'H7_DEC6_2026_S4_COMMON_FACTOR_DIV',
                'M1_CLERK_FRAC_PCT'
            ];

        const usedExpressions = new Set();
        const questions = [];

        for (let i = 0; i < count; i++) {
            const pid = targetPatternIds[i % targetPatternIds.length];
            let q = null;
            for (let retry = 0; retry < 15; retry++) {
                const candidate = generateQuestionByPatternId(pid);
                if (!usedExpressions.has(candidate.expression)) {
                    q = candidate;
                    usedExpressions.add(candidate.expression);
                    break;
                }
            }
            if (!q) {
                q = generateQuestionByPatternId(pid);
            }

            questions.push({
                id: i + 1,
                ...q,
                isWeaknessDrillQuestion: true,
                selectedOptionIndex: null,
                status: 'unanswered',
                timeTakenSec: 0
            });
        }

        return questions;
    }

    return {
        PYQ_PATTERN_CATALOG,
        LATEST_2025_2026_PATTERN_IDS,
        analyzeQuestionComplexity,
        generateFourOptions,
        buildSpeedCoachAdvice,
        generateQuestionByPatternId,
        generateSingleQuestion,
        generateQuestionSet,
        getNextAdaptiveDifficulty,
        analyzeWeaknessProfile,
        generateWeaknessFocusedSet
    };
});
