import { useEffect, useMemo, useState, type ReactNode } from "react";
import { longDate, todayKey } from "./lib/dates";
import { DIALS, DIAL_LABELS, SCENARIOS, type Scenario } from "./lib/bank";
import { tierForDate, tierHeadline } from "./lib/tiers";
import {
  STAGE_NAMES,
  applyAnswer,
  dialPosition,
  dialRead,
  selectRound,
  unlockedStages,
} from "./lib/game";
import {
  formatCountdown,
  playAvailability,
  recordPlay,
  streakForDisplay,
} from "./lib/streak";
import {
  loadProgress,
  saveProgress,
  type ProgressState,
} from "./lib/storage";
import { buildShareText } from "./lib/share";

const HUB_URL = "https://powerties-apps.vercel.app";
const REVIEW_360_URL = "https://360-personal-value-review.vercel.app";
const BUILDING_GOOD_PEOPLE_URL =
  "https://courses.powerties.us/p/building-good-people";

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(() =>
    loadProgress(),
  );
  const [roundKey, setRoundKey] = useState<string>(() => todayKey());
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const tier = tierForDate(roundKey);
  const availability = playAvailability(progress.streak, roundKey, nowMs);
  const playedToday =
    availability === "played" && progress.today?.dateKey === roundKey;

  // The round is a pure function of (date, plays, recent history):
  // it cannot change mid-day, and it is only dealt while unplayed.
  const round = useMemo(
    () =>
      availability === "open"
        ? selectRound(roundKey, progress.playsCompleted, progress.recentIds)
        : [],
    [availability, roundKey, progress.playsCompleted, progress.recentIds],
  );

  const displayStreak = streakForDisplay(progress.streak, roundKey);
  const unlockAt = progress.streak.nextUnlockAt;

  // Clock — keeps the countdown live and notices the unlock moment
  // and the calendar rollover without a manual refresh.
  useEffect(() => {
    const tick = () => setNowMs(Date.now());
    const id = window.setInterval(tick, 500);
    const onVisible = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  // Day rollover — once the calendar has moved on AND the next round
  // is unlocked, swap it in and reset the board.
  useEffect(() => {
    const t = todayKey();
    if (t === roundKey) return;
    if (playAvailability(progress.streak, t, nowMs) === "locked") return;
    setRoundKey(t);
    setStep(0);
    setAnswers([]);
    setRevealed(false);
    setShareNote(null);
  }, [nowMs, roundKey, progress.streak]);

  function choose(index: number) {
    if (revealed) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = index;
      return next;
    });
    setRevealed(true);
  }

  function next() {
    if (step < round.length - 1) {
      setStep(step + 1);
      setRevealed(false);
      return;
    }
    completeRound();
  }

  function completeRound() {
    const score = round.reduce(
      (sum, s, i) => sum + (answers[i] === s.correct ? 1 : 0),
      0,
    );
    let dials = progress.dials;
    round.forEach((s, i) => {
      dials = applyAnswer(dials, s, answers[i]);
    });
    const updated: ProgressState = {
      streak: recordPlay(progress.streak, roundKey, score, Date.now()),
      playsCompleted: progress.playsCompleted + 1,
      dials,
      recentIds: [
        ...round.map((s) => s.id),
        ...progress.recentIds,
      ].slice(0, 24),
      today: {
        dateKey: roundKey,
        scenarioIds: round.map((s) => s.id),
        answers: [...answers],
        score,
      },
    };
    setProgress(updated);
    saveProgress(updated);
    setShareNote(null);
  }

  async function share(score: number) {
    const text = buildShareText({
      dateKey: roundKey,
      score,
      streak: streakForDisplay(progress.streak, roundKey),
      tier,
    });
    try {
      if (navigator.share) {
        await navigator.share({ text });
        setShareNote(null);
        return;
      }
      throw new Error("no share sheet");
    } catch {
      try {
        await navigator.clipboard.writeText(text);
        setShareNote("Result copied — paste it anywhere.");
      } catch {
        setShareNote(text);
      }
    }
  }

  const countdown =
    unlockAt != null && nowMs < unlockAt ? (
      <p className="ss-countdown" role="timer">
        Next round in {formatCountdown(unlockAt - nowMs)}
      </p>
    ) : null;

  const stagesNow = unlockedStages(progress.playsCompleted);
  const showStage3Door =
    stagesNow.includes(3) ||
    (progress.today?.scenarioIds ?? []).some((id) => id.startsWith("s3-"));

  return (
    <main className="ss-shell">
      <header className="ss-header">
        <p className="ss-eyebrow">PowerTies · Daily Game</p>
        <h1 className="ss-title">Strong Suit</h1>
        <p className="ss-date">{longDate(roundKey)}</p>
        {availability === "open" && (
          <p className="ss-tier">{tierHeadline(tier)}</p>
        )}
        <div className="ss-stats" aria-label="Your record">
          <span className="ss-stat">
            Streak <strong>{displayStreak}</strong>
          </span>
          <span className="ss-stat">
            Best <strong>{progress.streak.bestStreak}</strong>
          </span>
          <span className="ss-stat">
            Rounds <strong>{progress.playsCompleted}</strong>
          </span>
        </div>
      </header>

      {availability === "locked" ? (
        <section className="ss-banner ss-banner-done" role="status">
          <h2>One round a day.</h2>
          <p>
            You played the last round, and the lesson gets time to
            settle before the next one. Today's round unlocks when
            the countdown ends.
          </p>
          {countdown}
          <ExploreButton />
        </section>
      ) : playedToday && progress.today ? (
        <Results
          progress={progress}
          onShare={() => share(progress.today!.score)}
          shareNote={shareNote}
          countdown={countdown}
          showStage3Door={showStage3Door}
        />
      ) : availability === "played" ? (
        <section className="ss-banner ss-banner-done" role="status">
          <h2>Today's round is played.</h2>
          <p>
            You scored {progress.streak.lastScore ?? 0} for 3 · Streak:{" "}
            {displayStreak} · Best: {progress.streak.bestStreak}
          </p>
          {countdown}
          <div className="ss-banner-actions">
            <button
              type="button"
              className="ss-btn ss-btn-primary"
              onClick={() => share(progress.streak.lastScore ?? 0)}
            >
              Share your result
            </button>
          </div>
          {shareNote ? <p className="ss-note">{shareNote}</p> : null}
          <ExploreButton />
        </section>
      ) : (
        <>
          <p className="ss-intro">
            Strengths and weaknesses are not fixed traits. They are
            actions on a sliding scale: the same quality is a strength
            at the right measure and a weakness past it. Three moments
            a day teach you to fit the measure to the moment, in
            yourself, in others, and across a team.
          </p>
          {round[step] && (
            <ScenarioCard
              scenario={round[step]}
              step={step}
              total={round.length}
              chosen={answers[step]}
              revealed={revealed}
              onChoose={choose}
              onNext={next}
              isLast={step === round.length - 1}
            />
          )}
        </>
      )}

      <footer className="ss-footer">
        <p>
          Nobody here is broken. One scored round a day, and a fresh
          set of moments lands every morning.
        </p>
        <p className="ss-footer-brand">
          Strong Suit is a free daily game from PowerTies Consulting
          Group.
        </p>
      </footer>
    </main>
  );
}

function ScenarioCard({
  scenario,
  step,
  total,
  chosen,
  revealed,
  onChoose,
  onNext,
  isLast,
}: {
  scenario: Scenario;
  step: number;
  total: number;
  chosen: number | undefined;
  revealed: boolean;
  onChoose: (index: number) => void;
  onNext: () => void;
  isLast: boolean;
}) {
  return (
    <section className="ss-card" aria-label={scenario.title}>
      <div className="ss-card-head">
        <span className="ss-stage-chip">
          Stage {scenario.stage} · {STAGE_NAMES[scenario.stage]}
        </span>
        <span className="ss-step">
          Scenario {step + 1} of {total}
        </span>
      </div>
      <h2 className="ss-scenario-title">{scenario.title}</h2>
      <p className="ss-setup">{scenario.setup}</p>
      {scenario.people && (
        <ul className="ss-people">
          {scenario.people.map((p) => (
            <li key={p.name} className="ss-person">
              <strong>{p.name}.</strong> {p.hand}
            </li>
          ))}
        </ul>
      )}
      <p className="ss-question">{scenario.question}</p>
      <div className="ss-options">
        {scenario.options.map((option, i) => {
          const isChosen = chosen === i;
          const isCorrect = scenario.correct === i;
          const cls = [
            "ss-option",
            revealed && isCorrect ? "ss-option-correct" : "",
            revealed && isChosen && !isCorrect ? "ss-option-wrong" : "",
            revealed && !isChosen && !isCorrect ? "ss-option-dim" : "",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <button
              key={i}
              type="button"
              className={cls}
              disabled={revealed}
              aria-pressed={isChosen}
              onClick={() => onChoose(i)}
            >
              <span className="ss-option-text">{option.text}</span>
              {revealed && isCorrect && (
                <span className="ss-option-mark">The measure that fits</span>
              )}
              {revealed && isChosen && !isCorrect && (
                <span className="ss-option-mark">Your pick</span>
              )}
            </button>
          );
        })}
      </div>
      {revealed && (
        <div className="ss-feedback" role="status">
          <p>{scenario.feedback}</p>
          <button type="button" className="ss-btn ss-btn-primary" onClick={onNext}>
            {isLast ? "See your results" : "Next scenario"}
          </button>
        </div>
      )}
    </section>
  );
}

function Results({
  progress,
  onShare,
  shareNote,
  countdown,
  showStage3Door,
}: {
  progress: ProgressState;
  onShare: () => void;
  shareNote: string | null;
  countdown: ReactNode;
  showStage3Door: boolean;
}) {
  const today = progress.today!;
  // The recap needs the scenario bodies; they come from the bank by id.
  const scenarios = today.scenarioIds
    .map((id) => SCENARIOS.find((s) => s.id === id))
    .filter((s): s is Scenario => s != null);

  return (
    <>
      <section className="ss-banner ss-banner-done" role="status">
        <h2>
          {today.score} for 3 today.
        </h2>
        <p>
          Streak: {progress.streak.currentStreak} · Best:{" "}
          {progress.streak.bestStreak} · Rounds played:{" "}
          {progress.playsCompleted}
        </p>
        {countdown}
        <div className="ss-banner-actions">
          <button
            type="button"
            className="ss-btn ss-btn-primary"
            onClick={onShare}
          >
            Share your result
          </button>
        </div>
        {shareNote ? <p className="ss-note">{shareNote}</p> : null}
      </section>

      <section className="ss-recap" aria-label="Today's moments, reviewed">
        <h2 className="ss-section-title">The moments, again</h2>
        {scenarios.map((s, i) => {
          const mine = today.answers[i];
          const right = mine === s.correct;
          return (
            <article key={s.id} className="ss-recap-item">
              <p className="ss-recap-head">
                <strong>{s.title}</strong>{" "}
                <span className={right ? "ss-right" : "ss-missed"}>
                  {right ? "You read it right." : "You read it differently."}
                </span>
              </p>
              <p className="ss-recap-pick">
                Your pick: {s.options[mine]?.text}
              </p>
              {!right && (
                <p className="ss-recap-pick">
                  The measure that fit: {s.options[s.correct]?.text}
                </p>
              )}
              <p className="ss-recap-feedback">{s.feedback}</p>
            </article>
          );
        })}
      </section>

      <section className="ss-dials" aria-label="Your hand so far">
        <h2 className="ss-section-title">Your hand so far</h2>
        <p className="ss-dials-note">
          Placed by your own Stage 1 answers: the measure you chose,
          not the grade you got.
        </p>
        {DIALS.map((dial) => {
          const tally = progress.dials[dial];
          const pos = dialPosition(tally);
          return (
            <div key={dial} className="ss-dial">
              <div className="ss-dial-head">
                <span className="ss-dial-name">{DIAL_LABELS[dial]}</span>
                <span className="ss-dial-ends">Held back · Full stretch</span>
              </div>
              <div className="ss-dial-track" aria-hidden="true">
                {pos != null && (
                  <span
                    className="ss-dial-marker"
                    style={{ left: `${((pos + 1) / 2) * 100}%` }}
                  />
                )}
              </div>
              <p className="ss-dial-read">{dialRead(dial, tally)}</p>
            </div>
          );
        })}
      </section>

      <section className="ss-doors" aria-label="Go deeper">
        <h2 className="ss-section-title">Go deeper</h2>
        <p className="ss-door">
          Know your own hand, and read the hands around you:{" "}
          <a className="ss-door-link" href={REVIEW_360_URL}>
            The 360 Personal Value Review
          </a>
        </p>
        {showStage3Door && (
          <p className="ss-door">
            Building the table is a skill of its own:{" "}
            <a className="ss-door-link" href={BUILDING_GOOD_PEOPLE_URL}>
              Building Good People, the course
            </a>
          </p>
        )}
      </section>

      <ExploreButton />
    </>
  );
}

/**
 * The explore-other-apps affordance (Keith's rule for all the hub
 * games, Nov 27, 2026): a proper BUTTON, and only at the END of the
 * game — on the round-results screen after everything else, and on
 * the end-state panels. Never a link at the top or in the middle.
 */
function ExploreButton() {
  return (
    <div className="ss-explore">
      <a className="ss-btn ss-explore-btn" href={HUB_URL}>
        Explore the other PowerTies apps
      </a>
    </div>
  );
}
