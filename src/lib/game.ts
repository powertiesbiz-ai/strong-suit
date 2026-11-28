/**
 * game.ts — round selection and the dials panel math.
 *
 * A round is 3 scenarios, drawn deterministically from the
 * calendar date, the player's completed-play count, and their
 * recent scenario history (all pure inputs: the same inputs always
 * deal the same round, so a round never changes mid-day).
 *
 * Stages unlock by SCORED plays completed:
 *  - plays 0-6 (rounds 1-7): Stage 1 only, "Know your own hand".
 *  - plays 7-13 (rounds 8-14): Stages 1 and 2 mix.
 *  - plays 14+ (round 15 on): one scenario per stage, all three.
 * Every scenario in a round comes from the day's tier shelf.
 *
 * Availability (Keith, Nov 27, 2026): a scenario is only eligible
 * once its availableFrom date has arrived. Post-derived scenarios
 * carry availableFrom = source post date + 28 days, so a scenario
 * is never dealt at the same time as the post it came from. The
 * filter is fail-closed: a scenario with a missing or future
 * availableFrom is never dealt.
 */
import { hashString, mulberry32, shuffled } from "./prng";
import { SCENARIOS, type Dial, type Measure, type Scenario } from "./bank";
import { tierForDate } from "./tiers";

/** Stage 2 joins once this many scored plays are complete (round 8). */
export const STAGE2_UNLOCK_PLAYS = 7;
/** Stage 3 joins once this many scored plays are complete (round 15). */
export const STAGE3_UNLOCK_PLAYS = 14;

export const STAGE_NAMES: Record<1 | 2 | 3, string> = {
  1: "Know your own hand",
  2: "Read other hands",
  3: "Build the table",
};

/** Which stages a player with `playsCompleted` scored plays has unlocked. */
export function unlockedStages(playsCompleted: number): (1 | 2 | 3)[] {
  if (playsCompleted >= STAGE3_UNLOCK_PLAYS) return [1, 2, 3];
  if (playsCompleted >= STAGE2_UNLOCK_PLAYS) return [1, 2];
  return [1];
}

/** The stage composition of the next round, in play order. */
export function stagePlan(
  playsCompleted: number,
  rng: () => number,
): (1 | 2 | 3)[] {
  if (playsCompleted >= STAGE3_UNLOCK_PLAYS) return [1, 2, 3];
  if (playsCompleted >= STAGE2_UNLOCK_PLAYS) {
    return rng() < 0.5 ? [1, 1, 2] : [1, 2, 2];
  }
  return [1, 1, 1];
}

/**
 * Deal the round for a date. Pure: same (dateKey, playsCompleted,
 * recentIds) in, same round out. Recent scenarios are excluded
 * while the shelf allows it, so a player does not see the same
 * moment again for weeks.
 */
export function selectRound(
  dateKey: string,
  playsCompleted: number,
  recentIds: readonly string[],
  bank: readonly Scenario[] = SCENARIOS,
): Scenario[] {
  const tier = tierForDate(dateKey);
  const rng = mulberry32(
    hashString(`strong-suit:round:${dateKey}:${playsCompleted}`),
  );
  const plan = stagePlan(playsCompleted, rng);
  const picked: Scenario[] = [];
  for (const stage of plan) {
    const shelf = bank.filter(
      (s) =>
        s.stage === stage &&
        s.tier === tier &&
        typeof s.availableFrom === "string" &&
        s.availableFrom <= dateKey,
    );
    if (shelf.length === 0) {
      throw new Error(
        `Empty shelf: stage ${stage}, tier ${tier}, on ${dateKey}`,
      );
    }
    let candidates = shelf.filter(
      (s) => !recentIds.includes(s.id) && !picked.includes(s),
    );
    if (candidates.length === 0) {
      candidates = shelf.filter((s) => !picked.includes(s));
    }
    picked.push(shuffled(rng, candidates)[0]);
  }
  return picked;
}

/* ── The dials ───────────────────────────────────────────────────────
 * Each Stage 1 answer moves the scenario's dial toward the measure
 * the player CHOSE (under = -1, fit = 0, over = +1). The panel is a
 * mirror of what the player did, not a grade of what was right:
 * over a month of plays, a player watches their own dial drift.
 */

export interface DialTally {
  sum: number;
  count: number;
}

export type DialState = Record<Dial, DialTally>;

export function emptyDials(): DialState {
  return {
    empathy: { sum: 0, count: 0 },
    directness: { sum: 0, count: 0 },
    caution: { sum: 0, count: 0 },
    speed: { sum: 0, count: 0 },
    independence: { sum: 0, count: 0 },
  };
}

export function normalizeDials(
  parsed: Partial<Record<Dial, Partial<DialTally>>> | undefined,
): DialState {
  const out = emptyDials();
  if (!parsed) return out;
  for (const dial of Object.keys(out) as Dial[]) {
    const t = parsed[dial];
    if (t && typeof t.sum === "number" && typeof t.count === "number") {
      out[dial] = { sum: t.sum, count: t.count };
    }
  }
  return out;
}

export const MEASURE_VALUE: Record<Measure, number> = {
  under: -1,
  fit: 0,
  over: 1,
};

function isMeasure(tag: string): tag is Measure {
  return tag === "under" || tag === "fit" || tag === "over";
}

/**
 * Apply one answered scenario to the dials. Only Stage 1 answers
 * move the player's own dials (Stages 2 and 3 are about reading
 * others and building teams). Returns a new state.
 */
export function applyAnswer(
  dials: DialState,
  scenario: Scenario,
  chosenIndex: number,
): DialState {
  if (scenario.stage !== 1 || scenario.dial == null) return dials;
  const tag = scenario.options[chosenIndex]?.tag;
  if (!isMeasure(tag)) return dials;
  const dial = scenario.dial;
  const next: DialState = { ...dials, [dial]: { ...dials[dial] } };
  next[dial].sum += MEASURE_VALUE[tag];
  next[dial].count += 1;
  return next;
}

/** Marker position for a dial: -1 (held back) to +1 (full stretch), or null before any read. */
export function dialPosition(tally: DialTally): number | null {
  if (tally.count === 0) return null;
  return tally.sum / tally.count;
}

export type DialLean = "forming" | "under" | "balanced" | "over";

export function dialLean(tally: DialTally): DialLean {
  const pos = dialPosition(tally);
  if (pos == null) return "forming";
  if (pos <= -0.34) return "under";
  if (pos >= 0.34) return "over";
  return "balanced";
}

/** Plain-words reads per dial, by lean. The mirror, in Keith's doctrine. */
export const DIAL_READS: Record<Dial, Record<DialLean, string>> = {
  empathy: {
    forming: "No reads yet. Your Stage 1 answers will place this dial.",
    under:
      "Your answers hold empathy back. People may be getting the standard without the person.",
    balanced:
      "Your empathy lands in measure: people get heard, and the standard still stands.",
    over:
      "Your empathy runs past the line. Watch for carrying people while the team pays for it.",
  },
  directness: {
    forming: "No reads yet. Your Stage 1 answers will place this dial.",
    under:
      "Your answers soften the truth. People may be hearing hints where they need words.",
    balanced:
      "Your directness lands in measure: the truth gets said, in the right room, at the right time.",
    over:
      "Your directness runs hot. Watch that the truth is not landing harder than the moment needs.",
  },
  caution: {
    forming: "No reads yet. Your Stage 1 answers will place this dial.",
    under:
      "Your answers move before the numbers are in. Watch the leap becoming the habit.",
    balanced:
      "Your caution lands in measure: you check what decides the question, then you move.",
    over:
      "Your caution runs past the line. Watch for the safe answer quietly costing you the opportunity.",
  },
  speed: {
    forming: "No reads yet. Your Stage 1 answers will place this dial.",
    under:
      "Your answers let moments wait. Some of them will not be there when you come back.",
    balanced:
      "Your speed lands in measure: fast where the moment is perishable, patient where it is not.",
    over:
      "Your speed runs ahead of the facts. Watch for promises made before the plan exists.",
  },
  independence: {
    forming: "No reads yet. Your Stage 1 answers will place this dial.",
    under:
      "Your answers hand off fast and wide. Watch that your eyes stay on what you gave away.",
    balanced:
      "Your independence lands in measure: you hand work over with support, and you keep the parts that are yours.",
    over:
      "Your independence runs past the line. Watch for the business depending on your hands for work your people could own.",
  },
};

export function dialRead(dial: Dial, tally: DialTally): string {
  return DIAL_READS[dial][dialLean(tally)];
}
