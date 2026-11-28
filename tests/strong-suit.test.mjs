#!/usr/bin/env node
/**
 * strong-suit.test.mjs — the test plan, run against the app's real
 * lib code (src/lib), staged and bundled with esbuild, executed
 * under node. Prints PASS/FAIL per assertion and exits non-zero on
 * any failure.
 *
 * Coverage:
 *  - Bank integrity: counts per stage and tier, every scenario has
 *    exactly 3 options, a valid correct index, a feedback line, a
 *    dial where one belongs; NO em dash or en dash anywhere in the
 *    bank copy; correct answers distributed across option positions
 *    and across measure positions (the right measure is NOT always
 *    the "fit"-looking one); far-end-correct scenarios exist in the
 *    Standard and Hard tiers; Stage 3 lineups carry exactly one
 *    "fit" tag and it is the correct one.
 *  - Round selection: deterministic for the same (date, plays,
 *    recent) inputs; the round always matches the day's tier; stage
 *    unlock boundaries at plays 7/8 and 14/15; recent scenarios are
 *    avoided while the shelf allows.
 *  - Tier schedule: deterministic, near the 30/45/25 mix across a
 *    year, never three Hard days in a row.
 *  - Dials: under/fit/over answers move the dial by -1/0/+1; only
 *    Stage 1 answers move dials; position and lean thresholds.
 *  - Streak + lockout: a completed round counts the day WHATEVER
 *    the score; unlock = later of next day's start and play + 12h;
 *    availability flips at the moment; migration; countdown.
 *  - Shared hub key: every save writes
 *    powerties-games:streak:strong-suit in the hub's shape.
 *  - Share text: the exact published format.
 *  - Explore button: a proper button at the game's end states only,
 *    never a link at the top or in the middle (source-pinned).
 *
 * Usage: node tests/strong-suit.test.mjs   (from the app root)
 */
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const staging = join(here, ".staging");
const esbuildBin = join(root, "node_modules", ".bin", "esbuild");

rmSync(staging, { recursive: true, force: true });
mkdirSync(join(staging, "lib"), { recursive: true });
for (const f of ["prng.ts", "dates.ts", "tiers.ts", "bank.ts", "game.ts", "streak.ts", "share.ts", "storage.ts"]) {
  cpSync(join(root, "src", "lib", f), join(staging, "lib", f));
}

const driver = `
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { addDays, startOfDayMs } from "./lib/dates";
import { SCENARIOS, DIALS } from "./lib/bank";
import { tierForDate } from "./lib/tiers";
import {
  selectRound, stagePlan, unlockedStages,
  emptyDials, applyAnswer, dialPosition, dialLean, dialRead,
  STAGE2_UNLOCK_PLAYS, STAGE3_UNLOCK_PLAYS,
} from "./lib/game";
import {
  emptyStreakState, recordPlay, isPlayedToday, streakForDisplay,
  computeUnlockAt, isLockedOut, playAvailability, formatCountdown,
  normalizeStreakState,
} from "./lib/streak";
import { buildShareText } from "./lib/share";
import {
  loadProgress, saveProgress, emptyProgress, SHARED_STREAK_KEY,
} from "./lib/storage";

let passed = 0;
const failures = [];
function check(name, fn) {
  try { fn(); passed++; console.log("PASS", name); }
  catch (err) { failures.push(name); console.log("FAIL", name, String(err)); }
}

// ── Bank integrity ────────────────────────────────────────────────────
check("bank: 60 scenarios — Stage 1: 24, Stage 2: 20, Stage 3: 16", () => {
  assert.equal(SCENARIOS.length, 60);
  assert.equal(SCENARIOS.filter((s) => s.stage === 1).length, 24);
  assert.equal(SCENARIOS.filter((s) => s.stage === 2).length, 20);
  assert.equal(SCENARIOS.filter((s) => s.stage === 3).length, 16);
  assert.equal(new Set(SCENARIOS.map((s) => s.id)).size, 60, "ids unique");
});

check("bank: tier spread within each stage is roughly 30/45/25", () => {
  const want = {
    1: { easy: 7, standard: 11, hard: 6 },
    2: { easy: 6, standard: 9, hard: 5 },
    3: { easy: 5, standard: 7, hard: 4 },
  };
  for (const stage of [1, 2, 3]) {
    for (const tier of ["easy", "standard", "hard"]) {
      const n = SCENARIOS.filter((s) => s.stage === stage && s.tier === tier).length;
      assert.equal(n, want[stage][tier], "stage " + stage + " " + tier + " = " + n);
    }
  }
});

check("bank: every scenario is well-formed", () => {
  for (const s of SCENARIOS) {
    assert.equal(s.options.length, 3, s.id + " options");
    assert.ok(s.correct === 0 || s.correct === 1 || s.correct === 2, s.id + " correct");
    assert.ok(s.feedback.trim().length > 20, s.id + " feedback");
    assert.ok(s.setup.trim().length > 40, s.id + " setup");
    assert.ok(s.title.trim().length > 0, s.id + " title");
    assert.ok(s.question.trim().length > 0, s.id + " question");
    if (s.stage === 3) {
      assert.equal(s.dial, null, s.id + " stage 3 dial");
      assert.ok(s.people && s.people.length >= 3, s.id + " people");
      for (const o of s.options) {
        assert.ok(["fit", "partial", "poor"].includes(o.tag), s.id + " lineup tag " + o.tag);
      }
      const fits = s.options.filter((o) => o.tag === "fit");
      assert.equal(fits.length, 1, s.id + " exactly one fit lineup");
      assert.equal(s.options[s.correct].tag, "fit", s.id + " correct lineup is the fit one");
    } else {
      assert.ok(DIALS.includes(s.dial), s.id + " dial");
      for (const o of s.options) {
        assert.ok(["under", "fit", "over"].includes(o.tag), s.id + " measure tag " + o.tag);
      }
    }
  }
});

check("bank: no em dash or en dash anywhere in the copy", () => {
  const bad = /[\\u2014\\u2013]/;
  for (const s of SCENARIOS) {
    const texts = [s.title, s.setup, s.question, s.feedback,
      ...s.options.map((o) => o.text),
      ...(s.people ?? []).flatMap((p) => [p.name, p.hand])];
    for (const t of texts) {
      assert.ok(!bad.test(t), s.id + " has a dash: " + t);
    }
  }
});

check("bank: correct answers are distributed across option positions", () => {
  const pos = [0, 0, 0];
  for (const s of SCENARIOS) pos[s.correct]++;
  for (let i = 0; i < 3; i++) {
    assert.ok(pos[i] >= 12, "position " + i + " has only " + pos[i] + " correct answers");
  }
});

check("bank: the right measure is NOT always the fit-looking option", () => {
  const byTag = { under: 0, fit: 0, over: 0 };
  for (const s of SCENARIOS) {
    if (s.stage === 3) continue;
    byTag[s.options[s.correct].tag]++;
  }
  assert.ok(byTag.fit >= 15, "fit correct = " + byTag.fit);
  assert.ok(byTag.over >= 8, "over correct = " + byTag.over);
  assert.ok(byTag.under >= 4, "under correct = " + byTag.under);
});

check("bank: far-end-correct scenarios exist in Standard and Hard", () => {
  for (const tier of ["standard", "hard"]) {
    const far = SCENARIOS.filter((s) =>
      s.stage !== 3 && s.tier === tier &&
      (s.options[s.correct].tag === "under" || s.options[s.correct].tag === "over"));
    assert.ok(far.length >= 3, tier + " far-end correct = " + far.length);
  }
  // Keith's canonical case is in the bank, Stage 1 Standard, empathy.
  const ray = SCENARIOS.find((s) => s.id === "s1-s01");
  assert.ok(ray, "canonical Ray scenario present");
  assert.equal(ray.stage, 1);
  assert.equal(ray.tier, "standard");
  assert.equal(ray.dial, "empathy");
  assert.equal(ray.options[ray.correct].tag, "fit");
});

// ── Tier schedule ─────────────────────────────────────────────────────
const start = "2026-01-01";
const yearKeys = [];
for (let i = 0; i < 365; i++) yearKeys.push(addDays(start, i));

// Rounds are dealt from the launch date forward: every bank v1
// scenario carries availableFrom 2026-11-27, so pre-launch dates
// have no shelf to deal from.
const dealStart = "2026-11-27";
const dealKeys = [];
for (let i = 0; i < 365; i++) dealKeys.push(addDays(dealStart, i));

check("schedule: deterministic, near 30/45/25 across a year, never 3 Hard in a row", () => {
  const counts = { easy: 0, standard: 0, hard: 0 };
  let run = 0;
  for (const key of yearKeys) {
    const t = tierForDate(key);
    counts[t]++;
    run = t === "hard" ? run + 1 : 0;
    assert.ok(run <= 2, "three Hard days ending at " + key);
    assert.equal(tierForDate(key), t, key + " not deterministic");
  }
  assert.ok(counts.easy >= 95 && counts.easy <= 125, "easy=" + counts.easy);
  assert.ok(counts.standard >= 150 && counts.standard <= 180, "standard=" + counts.standard);
  assert.ok(counts.hard >= 75 && counts.hard <= 105, "hard=" + counts.hard);
});

// ── Round selection ───────────────────────────────────────────────────
check("round: deterministic for the same inputs", () => {
  for (const [date, plays] of [["2026-11-28", 0], ["2026-11-28", 9], ["2026-12-03", 20], ["2027-01-15", 3]]) {
    const a = selectRound(date, plays, []).map((s) => s.id);
    const b = selectRound(date, plays, []).map((s) => s.id);
    assert.deepEqual(a, b, date + " plays " + plays);
    assert.equal(a.length, 3);
    assert.equal(new Set(a).size, 3, "round scenarios are distinct");
  }
});

check("round: every scenario matches the day's tier", () => {
  for (const key of dealKeys) {
    for (const plays of [0, 9, 20]) {
      const round = selectRound(key, plays, []);
      for (const s of round) {
        assert.equal(s.tier, tierForDate(key), key + " plays " + plays + " drew " + s.id);
      }
    }
  }
});

check("round: stage unlock boundaries (plays 7 vs 8, 14 vs 15)", () => {
  assert.equal(STAGE2_UNLOCK_PLAYS, 7);
  assert.equal(STAGE3_UNLOCK_PLAYS, 14);
  assert.deepEqual(unlockedStages(0), [1]);
  assert.deepEqual(unlockedStages(6), [1]);
  assert.deepEqual(unlockedStages(7), [1, 2]);
  assert.deepEqual(unlockedStages(13), [1, 2]);
  assert.deepEqual(unlockedStages(14), [1, 2, 3]);
  // Play 7 (6 completed): Stage 1 only.
  for (const key of dealKeys.slice(0, 60)) {
    assert.ok(selectRound(key, 6, []).every((s) => s.stage === 1), key + " play 7");
  }
  // Play 8 (7 completed): Stage 2 present, Stage 3 absent.
  for (const key of dealKeys.slice(0, 60)) {
    const stages = selectRound(key, 7, []).map((s) => s.stage);
    assert.ok(stages.includes(2), key + " play 8 has a Stage 2");
    assert.ok(!stages.includes(3), key + " play 8 has no Stage 3");
  }
  // Play 15 (14 completed): exactly one scenario per stage.
  for (const key of dealKeys.slice(0, 60)) {
    const stages = selectRound(key, 14, []).map((s) => s.stage).sort();
    assert.deepEqual(stages, [1, 2, 3], key + " play 15");
  }
  const plan = stagePlan(7, () => 0.25);
  assert.deepEqual([...plan].sort(), [1, 1, 2]);
});

check("round: recent scenarios are avoided while the shelf allows", () => {
  const key = "2026-11-28";
  const first = selectRound(key, 0, []).map((s) => s.id);
  const second = selectRound(key, 1, first).map((s) => s.id);
  for (const id of second) {
    assert.ok(!first.includes(id), "repeated " + id + " on the next play");
  }
});

// ── Availability (source / availableFrom) ─────────────────────────────
check("bank: every scenario carries source and availableFrom; v1 values are uniform", () => {
  for (const s of SCENARIOS) {
    assert.ok(typeof s.source === "string" && s.source.length > 0, s.id + " source");
    assert.ok(/^\\d{4}-\\d{2}-\\d{2}$/.test(s.availableFrom), s.id + " availableFrom " + s.availableFrom);
    assert.equal(s.source, "bank v1", s.id + " v1 source");
    assert.equal(s.availableFrom, "2026-11-27", s.id + " v1 availableFrom is the launch date");
  }
});

check("availability: v1 bank keeps its stage/tier counts under the filter at launch dates", () => {
  for (const date of ["2026-11-27", "2026-11-28", "2026-12-25", "2027-06-01", "2027-11-27"]) {
    const live = SCENARIOS.filter((s) => s.availableFrom <= date);
    assert.equal(live.length, 60, date + " total");
    assert.equal(live.filter((s) => s.stage === 1).length, 24, date + " stage 1");
    assert.equal(live.filter((s) => s.stage === 2).length, 20, date + " stage 2");
    assert.equal(live.filter((s) => s.stage === 3).length, 16, date + " stage 3");
    for (const stage of [1, 2, 3]) {
      for (const tier of ["easy", "standard", "hard"]) {
        assert.equal(
          live.filter((s) => s.stage === stage && s.tier === tier).length,
          SCENARIOS.filter((s) => s.stage === stage && s.tier === tier).length,
          date + " stage " + stage + " " + tier);
      }
    }
  }
});

check("availability: a future-dated scenario is never dealt, and deals once its date arrives", () => {
  // A small controlled shelf: four Stage 1 Standard scenarios.
  const shelf = SCENARIOS.filter((s) => s.stage === 1 && s.tier === "standard")
    .slice(0, 4).map((s) => ({ ...s, availableFrom: "2026-01-01" }));
  const future = { ...shelf[3], id: "s1-future", availableFrom: "2027-03-01" };
  const bank = [shelf[0], shelf[1], shelf[2], future];
  const standardDays = (from, to) => {
    const out = [];
    for (let k = from; ; k = addDays(k, 1)) {
      if (tierForDate(k) === "standard") out.push(k);
      if (k === to) break;
    }
    return out;
  };
  // Before 2027-03-01: the future scenario never appears, rounds stay full.
  const before = standardDays("2026-11-27", "2027-02-27");
  assert.ok(before.length >= 20, "sample of standard days before: " + before.length);
  for (const key of before) {
    const round = selectRound(key, 0, [], bank);
    assert.equal(round.length, 3, key + " round size");
    assert.ok(!round.some((s) => s.id === "s1-future"), key + " dealt a future scenario");
  }
  // On and after 2027-03-01 it is an ordinary member of the shelf.
  const after = standardDays("2027-03-01", "2027-06-30");
  const seen = new Set();
  for (const key of after) {
    for (const s of selectRound(key, 0, [], bank)) seen.add(s.id);
  }
  assert.ok(seen.has("s1-future"), "the scenario never dealt after its date arrived");
});

check("availability: the real bank deals cleanly from launch day onward", () => {
  for (const key of dealKeys.slice(0, 90)) {
    for (const plays of [0, 7, 14]) {
      const round = selectRound(key, plays, []);
      assert.equal(round.length, 3, key + " plays " + plays);
      for (const s of round) {
        assert.ok(s.availableFrom <= key, key + " dealt " + s.id + " before " + s.availableFrom);
      }
    }
  }
});

// ── Dials ─────────────────────────────────────────────────────────────
check("dials: under/fit/over answers move the dial by -1/0/+1", () => {
  const scenario = SCENARIOS.find((s) => s.id === "s1-e01"); // empathy
  const byTag = {};
  scenario.options.forEach((o, i) => { byTag[o.tag] = i; });
  let d = emptyDials();
  d = applyAnswer(d, scenario, byTag.over);
  assert.deepEqual(d.empathy, { sum: 1, count: 1 });
  d = applyAnswer(d, scenario, byTag.under);
  assert.deepEqual(d.empathy, { sum: 0, count: 2 });
  d = applyAnswer(d, scenario, byTag.fit);
  assert.deepEqual(d.empathy, { sum: 0, count: 3 });
  assert.equal(d.directness.count, 0, "other dials untouched");
  assert.equal(dialPosition(d.empathy), 0);
  assert.equal(dialLean(d.empathy), "balanced");
});

check("dials: only Stage 1 answers move the player's dials", () => {
  const s2 = SCENARIOS.find((s) => s.stage === 2);
  const s3 = SCENARIOS.find((s) => s.stage === 3);
  let d = emptyDials();
  d = applyAnswer(d, s2, s2.correct);
  d = applyAnswer(d, s3, s3.correct);
  for (const dial of DIALS) assert.equal(d[dial].count, 0, dial + " moved");
});

check("dials: lean thresholds and reads", () => {
  assert.equal(dialLean({ sum: 0, count: 0 }), "forming");
  assert.equal(dialPosition({ sum: 0, count: 0 }), null);
  assert.equal(dialLean({ sum: -2, count: 3 }), "under");
  assert.equal(dialLean({ sum: 2, count: 3 }), "over");
  assert.equal(dialLean({ sum: 1, count: 3 }), "balanced");
  assert.ok(dialRead("empathy", { sum: 3, count: 3 }).includes("team pays"));
});

// ── Streak + lockout ──────────────────────────────────────────────────
const D = "2026-11-27";
const at = (dayOffset, h, m = 0) =>
  new Date(2026, 10, 27 + dayOffset, h, m, 0).getTime();

check("streak: a completed round counts the day whatever the score", () => {
  for (const score of [0, 1, 2, 3]) {
    const s = recordPlay(emptyStreakState(), D, score);
    assert.equal(s.currentStreak, 1, "score " + score);
    assert.equal(s.lastScore, score);
    assert.ok(isPlayedToday(s, D));
  }
});

check("streak: next-day play extends; a missed day breaks; best is kept", () => {
  let s = recordPlay(emptyStreakState(), D, 2);
  s = recordPlay(s, addDays(D, 1), 3);
  assert.equal(s.currentStreak, 2);
  s = recordPlay(s, addDays(D, 3), 1); // skipped D+2
  assert.equal(s.currentStreak, 1);
  assert.equal(s.bestStreak, 2);
  assert.equal(streakForDisplay(s, addDays(D, 3)), 1);
  assert.equal(streakForDisplay(s, addDays(D, 5)), 0);
});

check("lockout: play at 07:00 unlocks at the next day's start", () => {
  assert.equal(computeUnlockAt(D, at(0, 7)), at(1, 0));
  assert.equal(computeUnlockAt(D, at(0, 7)), startOfDayMs(addDays(D, 1)));
});

check("lockout: play at 14:00 unlocks 12 hours later, at 02:00", () => {
  assert.equal(computeUnlockAt(D, at(0, 14)), at(1, 2));
});

check("lockout: play at 23:30 unlocks at 11:30 the next day", () => {
  assert.equal(computeUnlockAt(D, at(0, 23, 30)), at(1, 11, 30));
});

check("lockout: availability flips at the unlock moment; replay never extends it", () => {
  const s = recordPlay(emptyStreakState(), D, 2, at(0, 14));
  assert.equal(s.nextUnlockAt, at(1, 2));
  assert.ok(isLockedOut(s, at(1, 1, 59)));
  assert.ok(!isLockedOut(s, at(1, 2)));
  assert.equal(playAvailability(s, D, at(0, 15)), "played");
  assert.equal(playAvailability(s, addDays(D, 1), at(1, 1)), "locked");
  assert.equal(playAvailability(s, addDays(D, 1), at(1, 2)), "open");
  const s2 = recordPlay(s, D, 3, at(0, 18));
  assert.equal(s2.nextUnlockAt, at(1, 2), "same-day replay does not push the unlock out");
  assert.equal(s2.lastScore, 2, "the day's first record stands");
});

check("lockout: migration of a pre-rule saved state", () => {
  const s = normalizeStreakState({
    lastPlayedDate: D, currentStreak: 2, bestStreak: 3,
    playedDate: D, lastScore: 2,
  });
  assert.equal(s.nextUnlockAt, startOfDayMs(addDays(D, 1)));
  assert.deepEqual(normalizeStreakState({}), emptyStreakState());
  assert.equal(formatCountdown(7 * 3600_000 + 42 * 60_000 + 10_000), "7:42:10");
  assert.equal(formatCountdown(-1), "0:00:00");
});

// ── Shared hub key ────────────────────────────────────────────────────
check("shared hub key: every save writes the hub shape under the shared key", () => {
  const mem = new Map();
  globalThis.localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, v); },
    removeItem: (k) => { mem.delete(k); },
  };
  try {
    assert.equal(SHARED_STREAK_KEY, "powerties-games:streak:strong-suit");
    const p = emptyProgress();
    p.streak = recordPlay(p.streak, D, 2, at(0, 14));
    p.playsCompleted = 1;
    saveProgress(p);
    assert.deepEqual(JSON.parse(mem.get(SHARED_STREAK_KEY)),
      { current: 1, best: 1, lastPlayed: D });
    assert.deepEqual(loadProgress().playsCompleted, 1);
    assert.equal(loadProgress().streak.currentStreak, 1);
  } finally {
    delete globalThis.localStorage;
  }
});

// ── Share text ────────────────────────────────────────────────────────
check("share: exact format, tier word included", () => {
  const text = buildShareText({ dateKey: "2026-11-28", score: 3, streak: 2, tier: "hard" });
  assert.equal(
    text,
    "Strong Suit · Nov 28 (Hard) — 3 for 3 · Streak: 2\\n" +
      "Play today's round: https://strong-suit-one.vercel.app",
  );
  const easy = buildShareText({ dateKey: "2026-11-27", score: 1, streak: 1, tier: "easy" });
  assert.ok(easy.startsWith("Strong Suit · Nov 27 (Easy) — 1 for 3 · Streak: 1"));
});

// ── Explore button placement (Keith's rule for all hub games) ────────
// A proper BUTTON at the END of the game, never a link at the top or
// in the middle. The harness exercises src/lib, so these read the
// component source and pin the placement there.
check("explore button: button-styled, end states only, no hub link up top or mid-game", () => {
  const app = readFileSync(new URL("../../src/App.tsx", import.meta.url), "utf8");
  assert.ok(app.includes("Explore the other PowerTies apps"), "button label present");
  assert.ok(/className="ss-btn ss-explore-btn"/.test(app), "label sits on a button-styled element");
  assert.ok(app.includes('href={HUB_URL}'), "button points at the apps hub");
  assert.ok(!app.includes("ss-hub-link"), "old inline hub link is gone");
  assert.ok(!app.includes("ss-hub-invite"), "old hub invite paragraph is gone");
  // Exactly three render sites, all end states: locked panel,
  // played panel, results screen.
  assert.equal(app.split("<ExploreButton />").length - 1, 3, "three end-state render sites");
  // Header carries no explore affordance.
  const header = app.slice(app.indexOf("<header"), app.indexOf("</header>"));
  assert.ok(!header.includes("ExploreButton"), "no explore affordance in the header");
  // The scenario card (mid-game) carries none either.
  const card = app.slice(app.indexOf("function ScenarioCard"), app.indexOf("function Results"));
  assert.ok(!card.includes("ExploreButton"), "no explore affordance during play");
  // On the results screen the button renders AFTER the course doors.
  const results = app.slice(app.indexOf("function Results"));
  assert.ok(results.indexOf("ss-doors") >= 0, "doors section present in results");
  assert.ok(
    results.indexOf("<ExploreButton />") > results.indexOf("ss-doors"),
    "explore button comes after the doors, at the very end of the results screen");
  // The course doors themselves stay.
  assert.ok(results.includes("360 Personal Value Review"), "360 door kept");
  assert.ok(results.includes("Building Good People"), "Building Good People door kept");
});

check("explore button: stylesheet styles it as a button; old link styles gone", () => {
  const css = readFileSync(new URL("../../src/game.css", import.meta.url), "utf8");
  assert.ok(css.includes(".ss-explore-btn"), "explore button style present");
  assert.ok(!css.includes(".ss-hub-link"), "old hub link style gone");
  assert.ok(!css.includes(".ss-hub-invite"), "old hub invite style gone");
});

console.log("\\n" + passed + " passed, " + failures.length + " failed");
if (failures.length) process.exit(1);
`;

writeFileSync(join(staging, "driver.ts"), driver);
execFileSync(
  esbuildBin,
  [
    join(staging, "driver.ts"),
    "--bundle",
    "--platform=node",
    "--format=esm",
    `--outfile=${join(staging, "driver.mjs")}`,
  ],
  { stdio: "inherit" },
);
execFileSync(process.execPath, [join(staging, "driver.mjs")], {
  stdio: "inherit",
});
