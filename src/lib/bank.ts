/**
 * bank.ts — the Strong Suit scenario bank (v1).
 *
 * THIS FILE IS THE CONTENT. Keith reviews and edits the game here;
 * the readable review document (Strong-Suit-Scenario-Bank.docx) is
 * generated from this data, never the other way around.
 *
 * The doctrine the bank teaches: strengths and weaknesses are
 * ACTIONS on a sliding scale, not fixed traits. The same quality is
 * a strength at the right measure and a weakness overplayed or
 * underplayed. Nobody is broken. A weakness is a strength at the
 * wrong measure, or a gap a teammate fills. Options are never
 * labeled for the player; the tags below are data only.
 *
 * Tag meanings:
 *  - Stages 1-2, each option carries a MEASURE tag: where the action
 *    (stage 1) or the read (stage 2) places the scenario's dial.
 *    "under" = the quality held back, "fit" = the quality in
 *    measure, "over" = the quality at full stretch. The correct
 *    option is the one whose measure fits the moment — and that is
 *    NOT always "fit": some moments need the far end of the scale.
 *  - Stage 3, each lineup is tagged "fit", "partial", or "poor" for
 *    the job described; the correct lineup is the "fit" one.
 *
 * Writing rule (Keith's): every option must be one a decent owner
 * might genuinely pick on a tired day. No caricatures, no straw
 * men. Wrong options are tempting: short-term relief, good
 * intentions. The setup carries the facts that decide the answer.
 * No em dashes anywhere in the copy.
 *
 * Where scenarios come from (Keith, Nov 27, 2026): the bank is fed
 * over time by scenarios derived from PowerTies' published posts,
 * so the learning links up. Every scenario carries two provenance
 * fields:
 *  - source: "bank v1" for the hand-written bank below, or the
 *    source post's title and date for a post-derived scenario.
 *  - availableFrom: the first date (YYYY-MM-DD) the scenario may
 *    be dealt. Bank v1 scenarios use the launch date, 2026-11-27.
 *    A post-derived scenario uses the source post's date + 28
 *    days, so a scenario NEVER runs at the same time as the post
 *    it came from. The dealer filters out anything whose
 *    availableFrom is still in the future.
 */
import type { Tier } from "./tiers";

export type Dial =
  | "empathy"
  | "directness"
  | "caution"
  | "speed"
  | "independence";

export type Measure = "under" | "fit" | "over";
export type LineupTag = "fit" | "partial" | "poor";
export type OptionTag = Measure | LineupTag;

export interface ScenarioOption {
  text: string;
  tag: OptionTag;
}

export interface Person {
  name: string;
  hand: string;
}

export interface Scenario {
  id: string;
  stage: 1 | 2 | 3;
  tier: Tier;
  /** Stage 1: the player's dial. Stage 2: the person's main dial. Stage 3: null. */
  dial: Dial | null;
  title: string;
  setup: string;
  /** Stage 3 only: the people available for the lineup. */
  people?: Person[];
  question: string;
  options: [ScenarioOption, ScenarioOption, ScenarioOption];
  correct: 0 | 1 | 2;
  feedback: string;
  /** "bank v1" for hand-written scenarios, or the source post's title and date. */
  source: string;
  /** First date (YYYY-MM-DD) this scenario may be dealt. Post-derived
   *  scenarios: source post date + 28 days. Never dealt before it. */
  availableFrom: string;
}

export const DIALS: Dial[] = [
  "empathy",
  "directness",
  "caution",
  "speed",
  "independence",
];

export const DIAL_LABELS: Record<Dial, string> = {
  empathy: "Empathy",
  directness: "Directness",
  caution: "Caution",
  speed: "Speed",
  independence: "Independence",
};

export const SCENARIOS: Scenario[] = [
  // ══════════════ STAGE 1 — KNOW YOUR OWN HAND ══════════════
  // ── Easy: clean reads, the extremes are visible ──
  {
    id: "s1-e01",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "easy",
    dial: "empathy",
    title: "Rosa and the payroll run",
    setup:
      "Your bookkeeper, Rosa, has kept your books clean for six years. This morning she tells you, voice shaking, that her husband's surgery is Friday and she may miss the payroll run.",
    question: "What do you do?",
    options: [
      {
        text: "Tell her to take Friday and the weekend. You will run payroll yourself this once, and you will sort out coverage together on Monday.",
        tag: "fit",
      },
      {
        text: "Tell her payroll cannot slip, and she needs a backup plan by lunch.",
        tag: "under",
      },
      {
        text: "Tell her to take the whole month off, paid, and not think about work at all.",
        tag: "over",
      },
    ],
    correct: 0,
    feedback:
      "The moment needed real cover for one payroll run. A hard line forgets the person, and a paid month is more than a small business can carry.",
  },
  {
    id: "s1-e02",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "easy",
    dial: "directness",
    title: "The scratch Danny did not mention",
    setup:
      "A customer calls about a scratch your crew left on her hardwood floor. Your lead tech, Danny, already knows he did it and has said nothing for two days.",
    question: "What do you do?",
    options: [
      {
        text: "Hope the customer lets it go, and say nothing to Danny either.",
        tag: "under",
      },
      {
        text: "Call the customer today, own the scratch, and schedule the repair. Then tell Danny plainly: next time, the call comes from him the same day.",
        tag: "fit",
      },
      {
        text: "Fire Danny in front of the crew, so everyone learns what honesty means.",
        tag: "over",
      },
    ],
    correct: 1,
    feedback:
      "The moment needed the truth told once, to both people, today. Silence teaches hiding, and a public firing teaches fear.",
  },
  {
    id: "s1-e03",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "easy",
    dial: "caution",
    title: "The one-time materials deal",
    setup:
      "A supplier offers a one-time deal: prepay for a year of materials at 20 percent off. The catch is that the money leaves your account this week, and two big jobs have not paid you yet.",
    question: "What do you do?",
    options: [
      {
        text: "Pass without looking. Any deal that needs a fast answer is a trap.",
        tag: "over",
      },
      {
        text: "Take the deal today. Twenty percent is too good to pass up.",
        tag: "under",
      },
      {
        text: "Hold the deal for 48 hours, check what is owed to you and when it lands, then decide with the real numbers.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "A discount is only a deal if the cash is there when the bills come. The moment needed a look at the numbers, not a leap and not a freeze.",
  },
  {
    id: "s1-e04",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "easy",
    dial: "speed",
    title: "The salesperson who quit at noon",
    setup:
      "Your best salesperson quit this morning. By noon, three customers have called asking who handles their accounts now.",
    question: "What do you do?",
    options: [
      {
        text: "Wait a week to see how things settle before telling the customers anything.",
        tag: "under",
      },
      {
        text: "Call the three customers today yourself, tell them you are their person for now, and start the hiring search this week.",
        tag: "fit",
      },
      {
        text: "Hire the first applicant who walks in this afternoon, so the seat is filled.",
        tag: "over",
      },
    ],
    correct: 1,
    feedback:
      "Customers needed a name today, not a warm body in the chair. Fast where it counts, patient where it counts.",
  },
  {
    id: "s1-e05",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "easy",
    dial: "independence",
    title: "Your Sunday evenings",
    setup:
      "You have done your own scheduling for nine years. It takes your whole Sunday evening, every week, and your office manager has offered twice to take it over.",
    question: "What do you do?",
    options: [
      {
        text: "Keep doing it yourself. Nobody schedules your crews the way you do.",
        tag: "over",
      },
      {
        text: "Hand her the schedule for two weeks, review it together on Fridays, and take your Sundays back.",
        tag: "fit",
      },
      {
        text: "Give her the schedule, the dispatch calls, and the customer callbacks too, starting Monday, with no review at all.",
        tag: "under",
      },
    ],
    correct: 1,
    feedback:
      "Letting go works when it comes with a short leash and a review. A grip that never opens keeps you the bottleneck, and a handoff with no eyes on it is a gamble.",
  },
  {
    id: "s1-e06",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "easy",
    dial: "empathy",
    title: "The apprentice in the doorway",
    setup:
      "Marcus, your apprentice of eight months, mixed up two job addresses and cost you a morning. He is standing in the shop doorway looking like he expects to be sent home.",
    question: "What do you do?",
    options: [
      {
        text: "Walk him through how the mix-up happened, fix the address check together, and put him back on the next job.",
        tag: "fit",
      },
      {
        text: "Tell him it is no big deal at all, mistakes happen, and change nothing.",
        tag: "over",
      },
      {
        text: "Send him home for the day, so he learns the cost of a mistake.",
        tag: "under",
      },
    ],
    correct: 0,
    feedback:
      "A young worker needed a lesson and a fix, not a punishment and not a shrug. Both of the easy options teach him the wrong thing.",
  },
  {
    id: "s1-e07",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "easy",
    dial: "directness",
    title: "Why the quote went up",
    setup:
      "Your prices have not moved in three years, and your costs have climbed every one of them. A longtime customer asks why this year's quote is higher.",
    question: "What do you do?",
    options: [
      {
        text: "Apologize for the increase and quietly cut it back to last year's price.",
        tag: "under",
      },
      {
        text: "Tell him straight: materials and wages went up, the price follows them, and here is what he gets for it.",
        tag: "fit",
      },
      {
        text: "Tell him the price is the price, and he is free to find someone cheaper.",
        tag: "over",
      },
    ],
    correct: 1,
    feedback:
      "The moment needed a straight answer with the reason in it. Folding teaches customers to push, and daring them to leave teaches them to go.",
  },
  // ── Standard: the extremes are disguised; the setup decides ──
  {
    id: "s1-s01",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "standard",
    dial: "empathy",
    title: "Ray, the good-hearted tech",
    setup:
      "You are known as the kindest owner in town, and you mean it. Ray has worked for you for three years. He is good-hearted, customers like him, and for the fourth month running he has missed the mark: jobs run long, callbacks pile up, and the rest of the crew quietly covers for him. You have mentioned it twice, gently, in passing. Nothing changed.",
    question: "What do you do?",
    options: [
      {
        text: "Let him go today, kindly but finally. Four months is enough warning.",
        tag: "under",
      },
      {
        text: "Give him another month. He is going through a lot, and a good man deserves more time.",
        tag: "over",
      },
      {
        text: "Sit him down this week. Name the standard plainly, name the four months, and set a short clock: four weeks, checked weekly, and both of you know what happens at the end of it.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "The kind-looking option is the one hurting your crew. The moment needed the hard conversation this week, with a fair clock and a clear end.",
  },
  {
    id: "s1-s02",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "standard",
    dial: "caution",
    title: "Ninety days from your biggest customer",
    setup:
      "Your biggest customer, a property manager worth a third of your revenue, asks you to carry their next three jobs on 90-day payment terms. They have always paid, just slowly, and saying yes keeps your crews busy through winter.",
    question: "What do you do?",
    options: [
      {
        text: "Say yes to one job on those terms, in writing, and see it paid before the next two start.",
        tag: "fit",
      },
      {
        text: "Say no to all three. No customer gets 90 days from you, ever.",
        tag: "over",
      },
      {
        text: "Say yes to all three. Busy crews through winter are worth the wait.",
        tag: "under",
      },
    ],
    correct: 0,
    feedback:
      "A third of your revenue on one slow payer can sink a healthy shop. The moment needed a small test with the terms in writing, not the whole winter bet on trust.",
  },
  {
    id: "s1-s03",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "standard",
    dial: "speed",
    title: "The installer everybody wants",
    setup:
      "A competitor across town just closed. Their best installer, Tony, is available, and two other shops are calling him. Your own pipeline is steady but not growing, and adding Tony means real payroll before new work arrives.",
    question: "What do you do?",
    options: [
      {
        text: "Hire him today at his full asking pay, before anyone else signs him.",
        tag: "over",
      },
      {
        text: "Meet him tomorrow, check two references the same day, and make a fair offer by Friday, with a start date tied to two booked jobs.",
        tag: "fit",
      },
      {
        text: "Think it over for a few weeks. Good people come around again.",
        tag: "under",
      },
    ],
    correct: 1,
    feedback:
      "Waiting loses him, and rushing overpays for him. The moment needed a fast week, not a fast hour and not a slow month.",
  },
  {
    id: "s1-s04",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "standard",
    dial: "directness",
    title: "Family on the crew",
    setup:
      "Your brother-in-law works for you and is family at Sunday dinner. On the job, he has started leaving early on Fridays. The crew has noticed, and one of them just asked you, in front of everyone, whether family gets different rules.",
    question: "What do you do?",
    options: [
      {
        text: "Laugh it off and change the subject. You will talk to your brother-in-law at home sometime.",
        tag: "under",
      },
      {
        text: "Answer the crew plainly: the rules are the same for everyone. Then tell your brother-in-law today, in private, that Fridays end when the job ends.",
        tag: "fit",
      },
      {
        text: "Write him up in front of the crew, so there is no doubt the rules are equal.",
        tag: "over",
      },
    ],
    correct: 1,
    feedback:
      "The crew needed to hear the rule is real, and he needed to hear it in private. A public write-up buys fairness at the price of family.",
  },
  {
    id: "s1-s05",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "standard",
    dial: "independence",
    title: "The big bid",
    setup:
      "Business is growing, and you are the only one who can price the big jobs. A bid is due Friday. Your estimator, Lisa, has priced small jobs well for a year and asks to take this one, with you reviewing before it goes out.",
    question: "What do you do?",
    options: [
      {
        text: "Price it yourself over the weekend, like always. Big bids are too risky to hand off.",
        tag: "over",
      },
      {
        text: "Hand her the whole bid with no review. She asked, and you need to let go sometime.",
        tag: "under",
      },
      {
        text: "Let her build the bid, and sit with her Thursday to review every line before it goes out.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "The moment needed her hands on the work and your eyes on the risk. Doing it yourself keeps you the bottleneck, and skipping the review bets the company on a first try.",
  },
  {
    id: "s1-s06",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "standard",
    dial: "empathy",
    title: "Dee has gone short with customers",
    setup:
      "Your office manager, Dee, is sharp and loyal, and lately she has been short with customers on the phone. Two have mentioned it. You know her mother moved in this year, and Dee is carrying a lot at home.",
    question: "What do you do?",
    options: [
      {
        text: "Say nothing for now. She has earned patience, and she will settle down.",
        tag: "over",
      },
      {
        text: "Tell her the next complaint means a written warning. Customers come first, full stop.",
        tag: "under",
      },
      {
        text: "Ask her honestly how she is doing, and tell her what customers are hearing. Agree together on what changes, and check in next week.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "Patience with no conversation lets a good person damage the business in silence. The moment needed care and the truth in the same talk.",
  },
  {
    id: "s1-s07",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "standard",
    dial: "caution",
    title: "The lead service contract",
    setup:
      "A salesman shows you a lead service: pay per lead, dozens a month, more work than you can staff. The contract runs a year, and the fine print says leads are shared with up to four other companies.",
    question: "What do you do?",
    options: [
      {
        text: "Sign for the year. More leads are more leads, and you can hire as they come.",
        tag: "under",
      },
      {
        text: "Walk away from every service like this. Paid leads are all a scam.",
        tag: "over",
      },
      {
        text: "Take the smallest monthly option if there is one, work those leads yourself for a month, and count what actually closes before signing anything long.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "Shared leads and a year-long contract are the facts that matter. The moment needed a small, counted test, not a leap and not a rule against ever trying.",
  },
  {
    id: "s1-s08",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "standard",
    dial: "speed",
    title: "Water rising at 4 p.m.",
    setup:
      "A good customer calls at 4 p.m. with a burst pipe and water rising. Your crews are finishing two jobs, and your on-call tech is an hour away. The customer is panicking and asking if anyone can come now.",
    question: "What do you do?",
    options: [
      {
        text: "Send the nearest crew to shut off the water and make it safe, even if their job finishes tomorrow. Call the customer yourself and tell her exactly that.",
        tag: "fit",
      },
      {
        text: "Book her first thing in the morning. The schedule is the schedule.",
        tag: "under",
      },
      {
        text: "Promise her every tech you have within the hour, then figure out how.",
        tag: "over",
      },
    ],
    correct: 0,
    feedback:
      "The emergency needed one fast, honest move: stop the water today, finish the rest tomorrow. Promising everyone teaches customers your word is soft.",
  },
  {
    id: "s1-s09",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "standard",
    dial: "directness",
    title: "Rot behind the walls",
    setup:
      "You quoted a kitchen job at a fixed price. Halfway through, you find rot behind the walls that nobody could have seen. Fixing it right adds two days and real money. The homeowner is already stretched.",
    question: "What do you do?",
    options: [
      {
        text: "Absorb the cost quietly and say nothing. You quoted the price, so you eat it.",
        tag: "under",
      },
      {
        text: "Stop work until she agrees to the full added price, in writing, today.",
        tag: "over",
      },
      {
        text: "Show her the rot, explain the options and what each one costs, and let her choose with the facts in front of her before work continues.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "Eating the cost teaches your business to bleed quietly, and an ultimatum breaks trust. The moment needed the facts on the table and her choice respected.",
  },
  {
    id: "s1-s10",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "standard",
    dial: "independence",
    title: "The owner on the roof",
    setup:
      "You started the business doing the work yourself, and you still take the hardest jobs. This month you have turned down two meetings with your accountant because you were on a roof. The numbers are fine. The business is not getting your thinking time.",
    question: "What do you do?",
    options: [
      {
        text: "Keep taking the hard jobs. The crew trusts a boss who works, and the books can wait.",
        tag: "over",
      },
      {
        text: "Give the hardest job this month to your senior tech, with you on call, and keep the accountant meeting. Review the job together at the end.",
        tag: "fit",
      },
      {
        text: "Step off the tools entirely, starting Monday. Owners should not touch the work.",
        tag: "under",
      },
    ],
    correct: 1,
    feedback:
      "Your thinking time is a real asset the business is not getting. The moment needed one job handed over with support, not a cold stop and not another month on the roof.",
  },
  {
    id: "s1-s11",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "standard",
    dial: "speed",
    title: "The cheaper quote in a text message",
    setup:
      "A longtime customer texts you a photo of a competitor's lower quote and asks if you will match it today. You can see the competitor's quote leaves out the permit and the disposal. The customer has not noticed.",
    question: "What do you do?",
    options: [
      {
        text: "Match it on the spot by text. A longtime customer is worth keeping, and speed wins.",
        tag: "over",
      },
      {
        text: "Split the difference and call it fair. He feels heard, and you keep most of the margin.",
        tag: "fit",
      },
      {
        text: "Tell him you will put the two quotes side by side tonight and answer in the morning, because they are not quoting the same job.",
        tag: "under",
      },
    ],
    correct: 2,
    feedback:
      "Both fast answers lose money or mislead him. The moment needed one night of homework, so the answer he gets in the morning is an honest one.",
  },
  // ── Hard: two defensible options, or the far end is the right measure ──
  {
    id: "s1-h01",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "hard",
    dial: "directness",
    title: "The harness, third time",
    setup:
      "For the third time this season, you find your lead roofer, Vic, working a steep pitch with his harness unclipped. He has been trained twice, he signed the safety agreement in March, and a new hire was on the roof watching him today. Vic is your best roofer, and tomorrow's job needs him.",
    question: "What do you do?",
    options: [
      {
        text: "Pull him off the roof, suspend him for the rest of the week, and put a final written warning in his file.",
        tag: "fit",
      },
      {
        text: "Talk to him again, seriously this time, and make him promise it will not happen again.",
        tag: "under",
      },
      {
        text: "Take him off the roof and end his employment today. Pay what he is owed, and tell the crew the rule and the reason before the day ends.",
        tag: "over",
      },
    ],
    correct: 2,
    feedback:
      "Some moments have no middle. A third warning teaches the whole crew the rule is negotiable, and a man can fall while you are being reasonable.",
  },
  {
    id: "s1-h02",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "hard",
    dial: "empathy",
    title: "Sam's worst week",
    setup:
      "Sam has run your warehouse for eleven years. His wife died on Sunday. The funeral is Thursday. Your busiest shipping week of the year starts Monday, and two of the crew have already come to you asking to cover his shifts and give him their own days.",
    question: "What do you do?",
    options: [
      {
        text: "Send flowers, cover Thursday for the funeral, and quietly move his deadlines back a week so he can ease in.",
        tag: "fit",
      },
      {
        text: "Send a card from the company, and let him take the three bereavement days in the handbook.",
        tag: "under",
      },
      {
        text: "Take his whole week yourself, together with the crew's offered days. Go to the funeral. Tell him his job is held, his pay is whole, and he comes back when he is ready to walk in, not before.",
        tag: "over",
      },
    ],
    correct: 2,
    feedback:
      "A measured response would read as cold to a man who gave you eleven years. The moment needed the full measure, and the crew was already asking to help you give it.",
  },
  {
    id: "s1-h03",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "hard",
    dial: "caution",
    title: "Buying the building",
    setup:
      "Your landlord offers to sell you the building your shop has rented for eight years, at a fair price, if you can close in 60 days. Your lease has three years left. The bank will lend most of it, but the payment would leave you thin in a slow winter, and you have no other location to fall back on.",
    question: "What do you do?",
    options: [
      {
        text: "Sign this week. Owners who wait lose buildings, and rent is money thrown away.",
        tag: "under",
      },
      {
        text: "Take the 60 days. Get the building inspected, run the slow-winter numbers with your accountant, and sign only if the business survives the bad case on paper.",
        tag: "fit",
      },
      {
        text: "Pass for good. Debt that big can kill a small business, and renting has worked fine.",
        tag: "over",
      },
    ],
    correct: 1,
    feedback:
      "Both fast answers skip the only thing that decides this: whether the bad winter still works on paper. The moment needed the homework done inside the deadline.",
  },
  {
    id: "s1-h04",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "hard",
    dial: "speed",
    title: "The wrong tile",
    setup:
      "At 9 a.m. your foreman calls: the wrong tile went into a customer's only bathroom, and she is hosting family this weekend. The right tile is at a supplier two hours away. Rework costs a day of labor, and the tile run costs a tech half a day. She has not seen the bathroom yet.",
    question: "What do you do?",
    options: [
      {
        text: "Send a tech for the tile now and rework tonight, and only mention it to her if she asks.",
        tag: "over",
      },
      {
        text: "Call her before she finds it herself. Tell her the plan: tile run today, rework tomorrow, bathroom working by Friday night, and the rework is on you.",
        tag: "fit",
      },
      {
        text: "Finish the week as scheduled and rework it Monday. One bathroom, one weekend, it can wait.",
        tag: "under",
      },
    ],
    correct: 1,
    feedback:
      "Rushing in silence bets she does not notice, and waiting bets she forgives. The moment needed the truth fast, with a plan she could count on.",
  },
  {
    id: "s1-h05",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "hard",
    dial: "independence",
    title: "The buyout offer",
    setup:
      "A regional company offers to buy your business. The money would set your family up well. But the buyer plans to fold your name into theirs, move the work to their crews, and your people would be rehired at lower pay, if they are rehired at all. The offer expires in 30 days.",
    question: "What do you do?",
    options: [
      {
        text: "Take the money. You built it, it is yours to sell, and your people are adults who will land somewhere.",
        tag: "under",
      },
      {
        text: "Refuse without a meeting. Nobody buys your name and treats your people like that.",
        tag: "over",
      },
      {
        text: "Meet them. Put your people's terms on the table in writing: who stays, at what pay, for how long. If the deal cannot carry your people, the price is not the real price.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "Both quick answers skip the negotiation that decides what this sale actually is. The moment needed your terms in writing before their deadline decided for you.",
  },
  {
    id: "s1-h06",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 1,
    tier: "hard",
    dial: "directness",
    title: "Your partner's side money",
    setup:
      "Your business partner of ten years, who owns half the company, has started taking supplier kickbacks. It is small money so far. You found it by accident, in an email he did not mean you to see. He does not know that you know.",
    question: "What do you do?",
    options: [
      {
        text: "Watch quietly for a month and gather proof before saying anything.",
        tag: "under",
      },
      {
        text: "Tell him this week, in private, exactly what you found, and that it ends now: the money goes back, the supplier goes, and the books get an outside review you both see.",
        tag: "fit",
      },
      {
        text: "Call the crew together and tell them what he did, before he can spin it.",
        tag: "over",
      },
    ],
    correct: 1,
    feedback:
      "Waiting lets it grow and poisons your own hands, and a public ambush ends the company either way. The moment needed the truth told privately, completely, and now.",
  },
  // ══════════════ STAGE 2 — READ OTHER HANDS ══════════════
  // Each option is a READ of the person: where it places their main
  // dial (under / fit / over), with a strength and a gap. The correct
  // read is the one that matches what the setup actually shows.
  // ── Easy ──
  {
    id: "s2-e01",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "easy",
    dial: "caution",
    title: "Marta checks everything twice",
    setup:
      "Marta dispatches your crews. She checks every schedule twice before it goes out, and about once a week she catches an error that would have sent a crew to the wrong town. The board sometimes goes out twenty minutes late while she finishes checking.",
    question: "Which read of Marta is the true one?",
    options: [
      {
        text: "Strength: she is organized. Gap: she is too slow, and she holds the crews up.",
        tag: "over",
      },
      {
        text: "Strength: she catches mistakes before they cost money. Gap: the board runs late while she checks, so the schedule has to be built around her pace.",
        tag: "fit",
      },
      {
        text: "Strength: her checking means nothing ever goes wrong. Gap: none worth naming; the crews should just wait.",
        tag: "under",
      },
    ],
    correct: 1,
    feedback:
      "Marta's caution is in measure for the work she guards. Calling it slowness misses what it saves, and calling it flawless misses the schedule cost.",
  },
  {
    id: "s2-e02",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "easy",
    dial: "speed",
    title: "Junior is first to everything",
    setup:
      "Junior, your youngest salesman, calls every lead back within the hour and gets quotes out the same day. About one quote in five comes back needing a scope fix, because he priced it before walking the job.",
    question: "Which read of Junior is the true one?",
    options: [
      {
        text: "Strength: he means well. Gap: he is careless, and he should be slowed down to everyone else's pace.",
        tag: "under",
      },
      {
        text: "Strength: he is fast, and speed is the whole job. Gap: none; the fixes are just paperwork.",
        tag: "fit",
      },
      {
        text: "Strength: nobody outruns him to a customer. Gap: his speed skips the walk-through, and the misses land on the crews.",
        tag: "over",
      },
    ],
    correct: 2,
    feedback:
      "Junior's speed is a real strength running past its measure. The fix is a walk-through rule, not a slower man.",
  },
  {
    id: "s2-e03",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "easy",
    dial: "independence",
    title: "Pete never asks for help",
    setup:
      "Pete is a finish carpenter whose solo work is flawless. He never asks for help, even when a job clearly needs two sets of hands. Twice this year he has muscled a big piece into place alone and damaged it, then fixed it on his own time without a word.",
    question: "Which read of Pete is the true one?",
    options: [
      {
        text: "Strength: he is completely reliable alone. Gap: his independence runs so high that he would rather damage a piece than ask for a second pair of hands.",
        tag: "over",
      },
      {
        text: "Strength: he is a craftsman. Gap: he is proud, and pride is a character problem.",
        tag: "fit",
      },
      {
        text: "Strength: he gets things done. Gap: he needs closer supervision, so someone should check on him hourly.",
        tag: "under",
      },
    ],
    correct: 0,
    feedback:
      "Pete is not broken and he is not a supervision problem. His independence is a strength past its measure, and the gap shows up exactly where a second pair of hands belongs.",
  },
  {
    id: "s2-e04",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "easy",
    dial: "empathy",
    title: "Angela knows every customer's story",
    setup:
      "Angela runs your front desk. Customers ask for her by name, and she remembers their kids, their dogs, and their last three jobs. She also gives discounts to anyone with a hard story, about twice a month, without asking. The discounts come to real money by year's end.",
    question: "Which read of Angela is the true one?",
    options: [
      {
        text: "Strength: she makes people feel known, and that is why they come back. Gap: her empathy spends the company's money, because nobody gave her a limit to give within.",
        tag: "over",
      },
      {
        text: "Strength: she is friendly. Gap: she is too soft for the front desk and should be moved off customer contact.",
        tag: "under",
      },
      {
        text: "Strength: customers trust her completely. Gap: none; the discounts are just the cost of goodwill.",
        tag: "fit",
      },
    ],
    correct: 0,
    feedback:
      "Angela's empathy is the reason customers return, running past the line where it starts spending money that is not hers to give. She needs a limit, not a transfer.",
  },
  {
    id: "s2-e05",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "easy",
    dial: "directness",
    title: "Rob says it the minute he sees it",
    setup:
      "Rob, your foreman, tells you exactly what is wrong on a job the minute he sees it, and his calls are right nine times out of ten. Homeowners sometimes find him blunt at the door, though none has complained about the work.",
    question: "Which read of Rob is the true one?",
    options: [
      {
        text: "Strength: nobody ever wonders where they stand with him. Gap: he uses the shop voice at the customer's front door.",
        tag: "fit",
      },
      {
        text: "Strength: he is honest. Gap: he is rude, and it is only a matter of time before it costs a customer.",
        tag: "over",
      },
      {
        text: "Strength: he knows the work. Gap: he should keep his opinions to himself until he is asked.",
        tag: "under",
      },
    ],
    correct: 0,
    feedback:
      "Rob's directness is in measure in the shop and only needs a different setting at the door. The strength is real, and so is the small gap; neither one cancels the other.",
  },
  {
    id: "s2-e06",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "easy",
    dial: "caution",
    title: "Tina pays every bill the day it arrives",
    setup:
      "Tina keeps your books. Every bill gets paid the day it arrives, vendors love her, and nothing has been late in four years. Twice this quarter, though, payroll week ran thin because big bills went out before customer checks came in.",
    question: "Which read of Tina is the true one?",
    options: [
      {
        text: "Strength: nothing is ever late, and vendors trust her completely. Gap: none; thin weeks are just business.",
        tag: "fit",
      },
      {
        text: "Strength: she is careless with cash. Gap: she should be replaced by someone who watches the calendar.",
        tag: "over",
      },
      {
        text: "Strength: her record with vendors is perfect. Gap: her caution about being late runs ahead of her caution about cash, so bills need a payment rhythm, not a same-day rule.",
        tag: "under",
      },
    ],
    correct: 2,
    feedback:
      "Tina's gap is not carelessness. One kind of caution is crowding out the other, and the fix is a rhythm: bills paid on their dates, not on their arrival.",
  },
  // ── Standard ──
  {
    id: "s2-s01",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "standard",
    dial: "empathy",
    title: "Greg, whose people would walk through a wall",
    setup:
      "Greg runs a shop across town that you partner with on big jobs. His people would walk through a wall for him. He has also carried a failing tech for two years, shifting the man's work onto the rest of the crew, because the tech has a family and Greg cannot be the one to end it.",
    question: "Which read of Greg is the true one?",
    options: [
      {
        text: "Strength: his loyalty builds a crew that never quits. Gap: his empathy runs so far past the line that his best people pay for his kindest impulse.",
        tag: "over",
      },
      {
        text: "Strength: he is a good man. Gap: he is weak, and weak owners get used.",
        tag: "fit",
      },
      {
        text: "Strength: he cares about people. Gap: none that matters; the crew does not mind covering.",
        tag: "under",
      },
    ],
    correct: 0,
    feedback:
      "Greg's empathy is a genuine strength at the wrong measure. The crew does mind covering; they just have not told the man they would walk through a wall for.",
  },
  {
    id: "s2-s02",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "standard",
    dial: "speed",
    title: "Dana, the fastest bid in town",
    setup:
      "Dana estimates for a friendly competitor and sometimes prices overflow work for you. Her bids go out faster than anyone's, and she wins a lot of them. Her change orders pile up higher than anyone's too, because the fast bid missed the details the job actually held.",
    question: "Which read of Dana is the true one?",
    options: [
      {
        text: "Strength: she wins work. Gap: change orders are how the business really makes money, so there is no real gap.",
        tag: "fit",
      },
      {
        text: "Strength: she is quick and confident. Gap: she is sloppy, and sloppy people should not price work.",
        tag: "under",
      },
      {
        text: "Strength: her speed wins bids nobody else reaches. Gap: the same speed skips the details, and the profit leaks out through change orders and callbacks.",
        tag: "over",
      },
    ],
    correct: 2,
    feedback:
      "Dana's speed is real, and so is where it tips over. Reading her as sloppy misses the strength; reading the change orders as profit misses what they cost in trust.",
  },
  {
    id: "s2-s03",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "standard",
    dial: "independence",
    title: "Old Sam will not teach",
    setup:
      "Sam is the best plumber in the county, forty years in. He will not teach the younger techs. He says watching is how he learned, and his hands slow down when someone stands over him. He retires in two years, and everything he knows about the old buildings in this town is in his head.",
    question: "Which read of Sam is the true one?",
    options: [
      {
        text: "Strength: unmatched craft. Gap: he is selfish with it, and selfishness is the whole story.",
        tag: "fit",
      },
      {
        text: "Strength: everything he knows is gold. Gap: his independence runs so high that what he knows leaves the trade when he does, unless someone finds the way he can teach.",
        tag: "over",
      },
      {
        text: "Strength: he does great work. Gap: none; every master has his ways, and two years is a long time.",
        tag: "under",
      },
    ],
    correct: 1,
    feedback:
      "Sam's independence built the craft and now guards it. The gap is not selfishness; it is that nobody has found the shape of teaching his hands can accept.",
  },
  {
    id: "s2-s04",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "standard",
    dial: "directness",
    title: "Priya knows a week early",
    setup:
      "Priya coordinates your projects. She can see a job going off track a full week before anyone else. But she softens the news so gently, wrapping it in good news and maybes, that nobody acts until the problem is too big to hide, including you.",
    question: "Which read of Priya is the true one?",
    options: [
      {
        text: "Strength: she sees trouble early. Gap: none; people should listen to her better.",
        tag: "fit",
      },
      {
        text: "Strength: her early warning is worth gold. Gap: her directness runs so low that the warning arrives too soft to move anyone, and the week she bought gets spent.",
        tag: "under",
      },
      {
        text: "Strength: she is diplomatic. Gap: she is afraid of conflict, and coordination needs a firmer person.",
        tag: "over",
      },
    ],
    correct: 1,
    feedback:
      "Priya does not need replacing; she needs her warnings at full volume. A strength that arrives too soft to use is a gap in measure, not in character.",
  },
  {
    id: "s2-s05",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "standard",
    dial: "caution",
    title: "Caleb says yes to everything",
    setup:
      "Caleb, your newest hire, runs toward every job nobody wants. Last week he took a two-man ladder job alone because the other tech was out, and he finished it fine. He has been with you four months, and he has never once said a job was beyond him.",
    question: "Which read of Caleb is the true one?",
    options: [
      {
        text: "Strength: he will run toward work nobody else wants. Gap: his caution has not caught up with his willingness, and his yes comes before his judgment.",
        tag: "under",
      },
      {
        text: "Strength: great attitude. Gap: none; this is exactly the hire every owner prays for.",
        tag: "over",
      },
      {
        text: "Strength: he is eager. Gap: he is reckless, and reckless hires get someone hurt.",
        tag: "fit",
      },
    ],
    correct: 0,
    feedback:
      "Caleb is not reckless and he is not a finished gift. His willingness is real, and it is running ahead of the caution that keeps a man safe at year four, not just month four.",
  },
  {
    id: "s2-s06",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "standard",
    dial: "empathy",
    title: "Rosa takes the calls home",
    setup:
      "Rosa leads customer service for a shop you work alongside. Customers ask for her by name. She has started taking complaint calls at home at night, answering on the first ring, because she cannot stand knowing someone is upset. Her manager says she looks tired in a way sleep does not fix.",
    question: "Which read of Rosa is the true one?",
    options: [
      {
        text: "Strength: she cares more than anyone. Gap: none; the company should simply appreciate her more.",
        tag: "fit",
      },
      {
        text: "Strength: customers feel carried by her. Gap: her empathy has no closing time, and it is spending her; without a boundary, the company will lose the very person it leans on.",
        tag: "over",
      },
      {
        text: "Strength: she is dedicated. Gap: she is too emotional for customer service.",
        tag: "under",
      },
    ],
    correct: 1,
    feedback:
      "Appreciation is not the fix for a strength with no off switch. Rosa's empathy is the asset, and protecting it takes a boundary she will not set for herself.",
  },
  {
    id: "s2-s07",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "standard",
    dial: "directness",
    title: "Mike tells the truth in the shop",
    setup:
      "Mike is a mechanic in a partner garage. In the shop, his word is law because he has never once softened a diagnosis: if it is broken, he says so, and he is right. Twice this year he has used the same tone with a customer at the counter, and both times the customer took the car and the story to another shop.",
    question: "Which read of Mike is the true one?",
    options: [
      {
        text: "Strength: he is the most honest man in the building. Gap: he is rude, and rude people should not face customers.",
        tag: "over",
      },
      {
        text: "Strength: nobody ever wonders where they stand with him. Gap: he has one voice for every room, and the counter needs a different setting than the shop floor.",
        tag: "fit",
      },
      {
        text: "Strength: he knows cars. Gap: he should let the service writer do all the talking.",
        tag: "under",
      },
    ],
    correct: 1,
    feedback:
      "Mike's directness is in measure for the work; it is the setting that is off. Taking him off customers entirely wastes the trust his honesty builds.",
  },
  {
    id: "s2-s08",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "standard",
    dial: "caution",
    title: "Walt will not start without it in writing",
    setup:
      "Walt is an electrician you sub work to. His paperwork is perfect and his permits land early, every time. He also will not start a job until every question is answered in writing, so his starts run two or three days behind everyone else's, even on simple work.",
    question: "Which read of Walt is the true one?",
    options: [
      {
        text: "Strength: his work never creates a paperwork problem. Gap: his caution runs past the risk on small jobs, and the delay becomes the problem it was trying to prevent.",
        tag: "over",
      },
      {
        text: "Strength: he is careful. Gap: none; careful is what you hire an electrician for.",
        tag: "fit",
      },
      {
        text: "Strength: he follows rules. Gap: he is slow, and slow subs should be replaced.",
        tag: "under",
      },
    ],
    correct: 0,
    feedback:
      "Walt's caution is a strength that does not know the size of the job in front of it. The same measure on a panel upgrade and a whole building is the gap.",
  },
  {
    id: "s2-s09",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "standard",
    dial: "speed",
    title: "Jenny ships every campaign fast",
    setup:
      "Jenny runs marketing for a friend's company and sometimes helps with yours. She ships campaigns in days, tests everything, and learns fast from the numbers. But the company's voice wobbles from ad to ad, because she writes and launches before anyone checks the tone.",
    question: "Which read of Jenny is the true one?",
    options: [
      {
        text: "Strength: she learns faster than anyone because she ships. Gap: none; the voice sorts itself out over time.",
        tag: "over",
      },
      {
        text: "Strength: her speed is the engine of the whole marketing effort. Gap: she needs one check before launch, a voice check, because fast and off-brand costs more than slow.",
        tag: "fit",
      },
      {
        text: "Strength: she works hard. Gap: she is careless about the brand, and carelessness is a character flaw.",
        tag: "under",
      },
    ],
    correct: 1,
    feedback:
      "Jenny's speed is in measure for learning and out of measure for publishing. One check at the right gate keeps the strength and closes the gap.",
  },
  // ── Hard ──
  {
    id: "s2-h01",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "hard",
    dial: "directness",
    title: "Blake, whom every customer loves",
    setup:
      "Blake sells for a supplier you buy from. Customers love him, his numbers lead the region, and he never leaves a room without a yes. Your crews know the other half: what Blake promises in the room and what arrives on the truck are often two different things, and your people quietly absorb the difference to keep customers calm.",
    question: "Which read of Blake is the true one?",
    options: [
      {
        text: "Strength: people trust him fast. Gap: minor; every salesman rounds the edges a little.",
        tag: "fit",
      },
      {
        text: "Strength: he can sell anything. Gap: he is a liar, and liars should be cut off completely.",
        tag: "over",
      },
      {
        text: "Strength: his warmth opens doors nobody else can. Gap: his directness runs so low that the truth is whatever closes the deal, and operations pays for the difference every week.",
        tag: "under",
      },
    ],
    correct: 2,
    feedback:
      "The comfortable read calls it rounding the edges. Blake's gap is a measure problem with the truth itself, and everyone downstream of his yes is paying for it.",
  },
  {
    id: "s2-h02",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "hard",
    dial: "independence",
    title: "Frank, whose business is Frank",
    setup:
      "Frank, 61, owns a shop you have thought about buying someday. Revenue is strong and customers are loyal. Frank also does every estimate, every hard job, and every customer save himself. The books are in his head and on paper slips. His two techs are good hands who have never been allowed to run a job start to finish.",
    question: "Which read of Frank is the true one?",
    options: [
      {
        text: "Strength: the business runs on his craft and his name. Gap: his independence runs so high that there is no business separate from the man, and a buyer would be purchasing a job, not a company.",
        tag: "over",
      },
      {
        text: "Strength: he built something real. Gap: he is a control freak, and control freaks should not own businesses.",
        tag: "fit",
      },
      {
        text: "Strength: customers trust him personally. Gap: small; he just needs a computer system for the books.",
        tag: "under",
      },
    ],
    correct: 0,
    feedback:
      "A computer system is not the gap. Frank's independence means the value of forty years walks out the door every night with him, and no buyer can purchase what only he can carry.",
  },
  {
    id: "s2-h03",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "hard",
    dial: "caution",
    title: "Deshawn starts slow and never comes back",
    setup:
      "Deshawn leads a crew for a roofer you know. He starts every job slowly: he measures twice, walks the ground, and checks the weather himself. Owners tease him about it. His record: zero callbacks in three years, on the hardest roofs in the county, and his jobs finish within a day of the estimate anyway.",
    question: "Which read of Deshawn is the true one?",
    options: [
      {
        text: "Strength: he is careful. Gap: his caution costs the first hour of every job, and a faster start would make him complete.",
        tag: "over",
      },
      {
        text: "Strength: his caution is in measure for the work he leads; the slow start is the price of zero callbacks, and it is cheap. Gap: only that schedules must be built honestly around his pace.",
        tag: "fit",
      },
      {
        text: "Strength: his record is perfect. Gap: none at all; every crew lead should work exactly like him.",
        tag: "under",
      },
    ],
    correct: 1,
    feedback:
      "The teasing read mistakes a working measure for a flaw. Deshawn's caution fits his work exactly, and the only gap is a schedule that pretends otherwise.",
  },
  {
    id: "s2-h04",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "hard",
    dial: "directness",
    title: "Grace argues in the meeting",
    setup:
      "Grace manages your office. She disagrees with you in meetings, sometimes in front of the crew, and she does not soften it. Her last three disagreements: she stopped a hire that would have failed, caught a pricing error worth real money, and pushed back on a deadline you later admitted was impossible.",
    question: "Which read of Grace is the true one?",
    options: [
      {
        text: "Strength: she will tell you the truth when it costs her. Gap: her directness runs high, and she has not yet learned to pick the room; the same truth lands better in private half the time.",
        tag: "over",
      },
      {
        text: "Strength: she is brave. Gap: none; an owner should want every disagreement in the open.",
        tag: "fit",
      },
      {
        text: "Strength: she is smart. Gap: she does not respect the chain of command, and that has to be corrected before it spreads.",
        tag: "under",
      },
    ],
    correct: 0,
    feedback:
      "Grace's directness runs high and it is earning its keep. The gap is the room she picks, not the truth she tells, and correcting her like a discipline problem would cost you the next pricing error she catches.",
  },
  {
    id: "s2-h05",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 2,
    tier: "hard",
    dial: "independence",
    title: "Hank's paper system",
    setup:
      "Hank, a veteran tech at a partner company, refuses the new dispatch software. He runs his work from a paper notebook he has kept for fifteen years. In fifteen years his system has never lost a job, a part, or a promise. Nobody else can read the notebook, and when Hank was out with a bad back last spring, his route took three people to reconstruct.",
    question: "Which read of Hank is the true one?",
    options: [
      {
        text: "Strength: his system works and he owns it completely. Gap: he is stubborn, and stubborn men should be made to comply like everyone else.",
        tag: "fit",
      },
      {
        text: "Strength: fifteen years without a lost job is a record anyone would take. Gap: his independence keeps the whole system inside one man's notebook, so the company borrows its own memory instead of owning it.",
        tag: "over",
      },
      {
        text: "Strength: he is reliable. Gap: small; paper worked fine for decades before software.",
        tag: "under",
      },
    ],
    correct: 1,
    feedback:
      "Hank is not a compliance problem. His independence built a perfect system that the company cannot hold, and the gap only shows on the day he is not there to read it.",
  },
  // ══════════════ STAGE 3 — BUILD THE TABLE ══════════════
  // Given people with known hands and a real job, set the lineup.
  // Scored on fit: gaps covered, strengths where the job needs
  // them, nobody asked to be what they are not.
  // ── Easy ──
  {
    id: "s3-e01",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "easy",
    dial: null,
    title: "The flooded restaurant kitchen",
    setup:
      "A restaurant kitchen flooded overnight. The owner needs it repaired and inspected in three days or he loses his weekend trade.",
    people: [
      { name: "Marco", hand: "Fastest hands on the crew. When he rushes, he starts before he measures." },
      { name: "Dee", hand: "Careful checker. Catches other people's errors, works at a steady pace." },
      { name: "Luis", hand: "Calm with upset customers. Runs a room well and keeps people informed." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Luis leads and faces the restaurant owner. Marco does the repair work. Dee checks every connection before the water goes back on.",
        tag: "fit",
      },
      {
        text: "Marco leads so it goes fast. Luis supports him, and Dee sits this one out to keep the crew lean.",
        tag: "partial",
      },
      {
        text: "Dee leads and does the work herself, start to finish, at her pace.",
        tag: "poor",
      },
    ],
    correct: 0,
    feedback:
      "The job needed speed with a checker behind it and a calm face for the owner. Speed with no check is how a three-day job becomes a second flood.",
  },
  {
    id: "s3-e02",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "easy",
    dial: null,
    title: "The school district bid",
    setup:
      "A school district maintenance contract is out for bid. The paperwork is heavy, the deadline is strict, and the award goes to the most complete bid, not the cheapest.",
    people: [
      { name: "Ana", hand: "Precise with documents. Slow, and nothing she submits has ever been sent back." },
      { name: "Chris", hand: "Great talker. Wins rooms, loose with details and dates." },
      { name: "Sam", hand: "Steady all-rounder. Prices work honestly and finishes what he starts." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Chris leads the bid and writes it himself, since he will present it. Ana reviews at the end if there is time.",
        tag: "partial",
      },
      {
        text: "Ana leads alone and skips the presentation meeting to protect her writing time.",
        tag: "poor",
      },
      {
        text: "Ana builds the bid, Sam prices the work inside it, and Chris presents it to the district.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "A completeness contest belongs to the precise hand, with the talker doing the talking. Putting the loose hand on the documents bets the contract on his weakest measure.",
  },
  {
    id: "s3-e03",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "easy",
    dial: null,
    title: "Training two apprentices",
    setup:
      "Two apprentices start Monday for the summer. Somebody has to own their training, or they will spend the season carrying tools and learning habits nobody chose.",
    people: [
      { name: "Old Joe", hand: "Master craftsman. Impatient with questions, and his hands slow down when someone watches." },
      { name: "Bella", hand: "Patient explainer. Mid-level skill, and beginners relax around her." },
      { name: "Rick", hand: "Fast worker. Cuts corners when nobody is observing him." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Old Joe leads the training. The best hands should teach, and the boys will toughen up.",
        tag: "partial",
      },
      {
        text: "Bella leads the training day to day. Old Joe gets two scheduled demo sessions a week, where watching is the job. Rick sits training duty out.",
        tag: "fit",
      },
      {
        text: "Rick leads, since he is closest to their age and speed. Bella checks in on Fridays.",
        tag: "poor",
      },
    ],
    correct: 1,
    feedback:
      "Beginners copy what they live with. The patient hand teaches daily, the master teaches in the shape his hands accept, and the corner-cutter teaches nobody.",
  },
  {
    id: "s3-e04",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "easy",
    dial: null,
    title: "The weekend emergency rotation",
    setup:
      "You are starting a weekend emergency-call rotation for one month. Four weekends to cover, and the calls are usually small but urgent.",
    people: [
      { name: "Tom", hand: "Volunteers for everything. By the third straight weekend, his work and his mood both slip." },
      { name: "Ana", hand: "Steady and reliable. Has young kids, and can honestly give one weekend a month." },
      { name: "Pete", hand: "Glad for the overtime. Reliable alone, and his work needs no checking." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Tom takes all four weekends. He volunteered, and the others keep their family time.",
        tag: "poor",
      },
      {
        text: "Split it evenly, two weekends each for Ana and Pete, and Tom rests.",
        tag: "partial",
      },
      {
        text: "Pete takes two weekends, Ana takes one, and Tom takes one, with a hard stop: he is not allowed to volunteer for more.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "The volunteer's offer is real and so is his third weekend. A good lineup uses his willingness at the measure he can sustain, and Pete's independence carries the heavy share.",
  },
  {
    id: "s3-e05",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "easy",
    dial: null,
    title: "The second van across town",
    setup:
      "You are putting a second service van on the road across town. It needs a lead tech on the tools, somebody holding the schedule and the paperwork, and support on the big jobs.",
    people: [
      { name: "Kim", hand: "Knows the work cold and wants to run her own show. Paperwork piles up wherever she is in charge of it." },
      { name: "Jo", hand: "Runs a tight board and clean paperwork. Newer to the trade, still building judgment on hard calls." },
      { name: "Al", hand: "Loyal, follows a plan exactly, and does not improvise when the plan breaks." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Kim runs the van. Jo dispatches her and holds the paperwork. Al supports Kim on the big jobs.",
        tag: "fit",
      },
      {
        text: "Kim runs the van and the paperwork both. It is her show, and support would slow her down.",
        tag: "partial",
      },
      {
        text: "Jo runs the van on the tools, since she is the most organized. Kim stays at the main shop where she can be watched.",
        tag: "poor",
      },
    ],
    correct: 0,
    feedback:
      "Kim's independence is the asset the second van exists for, and Jo's order covers the gap it comes with. Watching Kim at the main shop spends the whole point of the van.",
  },
  // ── Standard ──
  {
    id: "s3-s01",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "standard",
    dial: null,
    title: "The holiday rush",
    setup:
      "Bookings double for three weeks in December. Quotes, phones, and field work all spike at once, and a sloppy December costs you January's reputation.",
    people: [
      { name: "Dana", hand: "Fastest estimator you have. Under pressure, her bids miss details." },
      { name: "Walt", hand: "Slow and exact. His paperwork has never caused a problem." },
      { name: "Rosa", hand: "Customers love her. Under pressure, she gives away time and discounts to keep people happy." },
      { name: "Ben", hand: "Solid field tech. Quiet, steady, finishes what he starts." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Dana quotes everything at full speed, Rosa takes the phones with no limits, and Walt sits the rush out so nothing slows down.",
        tag: "poor",
      },
      {
        text: "Walt leads the rush from the office, Dana supports him, Rosa takes phones, and Ben leads the field.",
        tag: "partial",
      },
      {
        text: "Dana quotes at volume with Walt checking every bid before it goes out. Rosa takes the phones inside discount limits she helped set. Ben leads the field.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "The rush needs Dana's speed with Walt's eyes behind it, and Rosa's warmth inside limits. Sitting the checker out during the busiest weeks spends January cleaning up December.",
  },
  {
    id: "s3-s02",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "standard",
    dial: null,
    title: "The eight-week remodel",
    setup:
      "You won an eight-week commercial remodel, your biggest job ever. It has height work, a hard deadline, and a client who walks the site every Friday.",
    people: [
      { name: "Greg", hand: "Loyal lead. His people would walk through a wall for him, and he carries weak workers too long." },
      { name: "Vic", hand: "Best builder on the crew. Has two safety warnings in his file, both about his harness." },
      { name: "Caleb", hand: "New hire. Says yes to everything, and his judgment has not caught up with his willingness." },
      { name: "Marta", hand: "Dispatcher. Catches scheduling errors before they cost money." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Greg leads the job and owns the Friday walk-through. Marta runs the schedule. Vic builds, with Greg checking harnesses daily. Caleb is paired with Greg and never works height alone.",
        tag: "fit",
      },
      {
        text: "Vic leads, since he is the best builder. Greg supports him, and Caleb floats wherever hands are needed.",
        tag: "partial",
      },
      {
        text: "Greg leads, Vic builds, Caleb pairs with Vic to learn from the best, and Marta stays on the regular schedule.",
        tag: "poor",
      },
    ],
    correct: 0,
    feedback:
      "The job needed Greg's leadership with his carrying watched, Vic's hands with his harness checked daily, and the eager new hire beside the lead, not beside the risk.",
  },
  {
    id: "s3-s03",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "standard",
    dial: null,
    title: "Fixing the callback problem",
    setup:
      "Callbacks are running at twelve percent, and they are eating your profit and your name. You are standing up a one-month push to find the cause and cut it in half.",
    people: [
      { name: "Deshawn", hand: "Zero callbacks in three years. Starts slow, measures twice, finishes on time." },
      { name: "Marco", hand: "Fastest hands on the crew. A third of the callbacks trace to his jobs." },
      { name: "Tina", hand: "Keeps the books. Sees every cost the day it lands." },
      { name: "Pete", hand: "Flawless solo work. Never asks for help, even when a job needs two sets of hands." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Marco leads the push. Nobody knows the callback jobs better than the man who made them.",
        tag: "partial",
      },
      {
        text: "Deshawn leads alone and redoes every callback himself for the month, so the work is finally right.",
        tag: "poor",
      },
      {
        text: "Deshawn leads the review and rides along on the fixes, with Marco beside him seeing what his speed leaves behind. Tina tracks the callback cost weekly, in the open. Pete gets paired work for the month, so problems surface early.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "The fix needed the zero-callback standard in the lead, the fast hands close enough to learn from it, and the cost counted where everyone can see it.",
  },
  {
    id: "s3-s04",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "standard",
    dial: null,
    title: "Thirty days to train an office manager",
    setup:
      "You hired an office manager from outside the trade. She is sharp, and she has thirty days to learn your customers, your systems, and your way of answering the phone.",
    people: [
      { name: "Dee", hand: "Knows everything in the office. Has no spare time, and explains things fast, once." },
      { name: "Bella", hand: "Patient explainer. People relax around her and ask the real questions." },
      { name: "Sam", hand: "Steady all-rounder. Knows the systems and finishes what he starts." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Dee trains her. She knows everything, and the new manager should learn it the real way.",
        tag: "partial",
      },
      {
        text: "Sam builds the training plan and owns the thirty days. Bella does the daily coaching. Dee answers only the questions nobody else can.",
        tag: "fit",
      },
      {
        text: "Let her shadow whoever is free each day. She is sharp, and she will piece it together.",
        tag: "poor",
      },
    ],
    correct: 1,
    feedback:
      "Thirty days needs a plan owner and a patient daily coach. The expert with no time becomes the bottleneck, and shadowing whoever is free teaches her everyone's habits and no one's standard.",
  },
  {
    id: "s3-s05",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "standard",
    dial: null,
    title: "Saving the key customer",
    setup:
      "Your second-biggest customer is threatening to leave after two late jobs. One of the lates came from a date your own office promised without checking the schedule. He has agreed to one meeting.",
    people: [
      { name: "Rob", hand: "Blunt and honest. His calls about what went wrong are right nine times out of ten." },
      { name: "Rosa", hand: "Customers love her. She promised one of the two late dates herself, from the heart, without checking." },
      { name: "Luis", hand: "Calm under pressure. Runs a room well and keeps people informed." },
    ],
    question: "Set the lineup for the meeting.",
    options: [
      {
        text: "Luis leads the meeting. Rob gives the straight account of what went wrong and what changed. Rosa sits this one out.",
        tag: "fit",
      },
      {
        text: "Rosa leads. The customer loves her, and her warmth will carry the day.",
        tag: "partial",
      },
      {
        text: "Rob leads alone. The customer respects straight talk, and Rob is the straightest talker you have.",
        tag: "poor",
      },
    ],
    correct: 0,
    feedback:
      "The save needed a calm lead, the honest facts, and the promise-maker out of the room where new promises get made. Warmth caused one of the lates; it cannot be the plan for fixing both.",
  },
  {
    id: "s3-s06",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "standard",
    dial: null,
    title: "The slow winter",
    setup:
      "Work will be thin for two months. You need to cut costs without losing the crew you will need in spring, and everyone in the shop knows it.",
    people: [
      { name: "Tom", hand: "Volunteers for everything, including reduced hours. Burns out when he carries too much for too long." },
      { name: "Tina", hand: "Keeps the books. Sees every cost the day it lands." },
      { name: "Al", hand: "Follows a plan exactly. Anxious when things change without warning." },
      { name: "Marco", hand: "Fastest hands on the crew. Two other shops would hire him tomorrow." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Cut everyone by the same percentage. Equal pain is fair pain.",
        tag: "partial",
      },
      {
        text: "Let Tom take all the reduced hours he volunteers for. He offered, and it protects everyone else.",
        tag: "poor",
      },
      {
        text: "Tina builds the cut list from the real numbers. Tom's reduced hours are capped at what he can sustain, Marco stays whole so spring keeps its best hands, and Al gets the maintenance backlog with a steady schedule he can count on.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "Equal cuts feel fair and lose you the people spring needs. The honest lineup is built from the numbers, protects the flight risk, and caps the volunteer before his offer becomes his breaking point.",
  },
  {
    id: "s3-s07",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "standard",
    dial: null,
    title: "Saturday hours for a season",
    setup:
      "Demand is strong enough to open Saturdays for one season. The work is mostly solo service calls, with a dispatcher reachable by phone.",
    people: [
      { name: "Ana", hand: "Steady and reliable. Young kids at home; she can honestly give one Saturday a month." },
      { name: "Pete", hand: "Glad for overtime. Flawless alone, and his work needs no checking." },
      { name: "Tom", hand: "Volunteers for every Saturday. History says his work slips badly by the third straight one." },
      { name: "Kim", hand: "Wants to run her own show and hates being scheduled. Great alone, and her paperwork needs a chaser." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Rotate all four evenly, one Saturday each. Fair is fair.",
        tag: "partial",
      },
      {
        text: "Pete carries most Saturdays. Kim takes the solo Saturday calls her own way, with her paperwork chased on Mondays. Ana takes her one. Tom is capped at one, whatever he volunteers.",
        tag: "fit",
      },
      {
        text: "Tom takes every Saturday. He wants them, and wanting the work is half the job.",
        tag: "poor",
      },
    ],
    correct: 1,
    feedback:
      "An even rotation spends Ana past her honest limit and wastes Pete's willingness. The lineup that fits pays the overtime to the man built for it and protects the volunteer from himself.",
  },
  // ── Hard ──
  {
    id: "s3-h01",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "hard",
    dial: null,
    title: "The hospital contract",
    setup:
      "A hospital wing service contract: scheduled checks on life-safety systems, zero tolerance for a missed or sloppy check, and an audit trail the hospital reviews monthly. The pace is unhurried. The standard is absolute.",
    people: [
      { name: "Walt", hand: "Perfect paperwork, permits always early. Starts jobs slowly and will not start until questions are answered in writing." },
      { name: "Deshawn", hand: "Zero callbacks in three years. Starts slow, measures twice." },
      { name: "Junior", hand: "Fastest quote and fastest hands. About one job in five needs a scope fix afterward." },
      { name: "Marta", hand: "Dispatcher. Catches other people's errors about once a week." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Junior leads the checks for pace, Walt owns the paperwork, and Marta audits the log monthly.",
        tag: "partial",
      },
      {
        text: "Deshawn leads the checks. Walt owns the contract paperwork and the written questions. Marta audits the log weekly. Junior sits this contract out.",
        tag: "fit",
      },
      {
        text: "Walt leads everything, checks and paperwork both, and the others rotate under him.",
        tag: "poor",
      },
    ],
    correct: 1,
    feedback:
      "Zero tolerance changes what the job rewards. Two slow starters are not the problem here; they are the point, and the fast hands are the risk the contract cannot carry.",
  },
  {
    id: "s3-h02",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "hard",
    dial: null,
    title: "The dedicated crew",
    setup:
      "Your biggest customer offers a year-long contract if you give them a dedicated crew, led by one of your people, on their sites full time. Your home operation still has to run, and it only has two people who can lead.",
    people: [
      { name: "Greg", hand: "Loyal lead, beloved by this customer. Carries weak workers too long, and the home crews lean on him hard." },
      { name: "Sam", hand: "Steady all-rounder. The only other person who can run a crew without you." },
      { name: "Rosa", hand: "Customers love her. Gives away time and discounts unless she has limits." },
      { name: "Ben", hand: "Solid, quiet tech. Finishes what he starts and fills any gap in a lineup." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Greg leads the dedicated crew, since the customer loves him. Sam stretches across the home operation, and you fill in where it hurts.",
        tag: "partial",
      },
      {
        text: "Sam leads the dedicated crew, since he can run a year without leaning on you. Greg stays home-side, where the crews lean on him. Rosa visits the customer monthly, inside limits. Ben fills gaps on both sides.",
        tag: "fit",
      },
      {
        text: "Rosa leads the dedicated crew. The relationship is the contract, and she is the relationship.",
        tag: "poor",
      },
    ],
    correct: 1,
    feedback:
      "The tempting pick sends the beloved lead away and leaves the home operation with nobody it leans on. A year-long post belongs to the person who can run it without you.",
  },
  {
    id: "s3-h03",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "hard",
    dial: null,
    title: "Answering the insurer",
    setup:
      "After a minor injury on a job, your insurer is reviewing your safety records. Some records are paper, some are missing, and the review decides whether your rates double. The response is due in three weeks.",
    people: [
      { name: "Hank", hand: "Veteran tech. Keeps a perfect paper notebook for fifteen years that nobody else can read." },
      { name: "Grace", hand: "Tells the truth when it costs her. Caught a pricing error last year that everyone else missed." },
      { name: "Walt", hand: "Permits and paperwork always perfect and early. Slow to start anything new." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Grace leads the response and tells the insurer exactly what the records show. Walt rebuilds the record set in proper form. Hank sits with Walt as the checker while his notebooks are transcribed.",
        tag: "fit",
      },
      {
        text: "Walt leads and polishes the submission until it gleams. Grace stays out of it; her bluntness could hurt the case.",
        tag: "partial",
      },
      {
        text: "Hank leads, since the records are his system, and the others support him.",
        tag: "poor",
      },
    ],
    correct: 0,
    feedback:
      "An insurer review is a truth test before it is a paperwork test. The honest voice leads, the perfect paperwork follows it, and the man whose notebook nobody can read becomes its checker, not its owner.",
  },
  {
    id: "s3-h04",
    source: "bank v1",
    availableFrom: "2026-11-27",
    stage: 3,
    tier: "hard",
    dial: null,
    title: "Launching the membership plan",
    setup:
      "You are launching a paid maintenance membership for homeowners: a monthly fee, two tune-ups a year, priority booking. The math has to work, the marketing has to sound like you, and the first hundred members set the plan's reputation.",
    people: [
      { name: "Jenny", hand: "Ships marketing fast and learns from the numbers. The brand voice wobbles when she publishes unchecked." },
      { name: "Rosa", hand: "Customers love her. Gives away time and discounts unless the terms are fixed." },
      { name: "Tina", hand: "Keeps the books. Sees every cost the day it lands." },
      { name: "Chris", hand: "Great talker who wins rooms. Loose with details, dates, and numbers." },
    ],
    question: "Set the lineup.",
    options: [
      {
        text: "Jenny leads the launch end to end. Speed matters most, and the rest can be corrected after the first hundred join.",
        tag: "partial",
      },
      {
        text: "Chris leads the launch. A membership is a relationship product, and he is the best relationship talker you have.",
        tag: "poor",
      },
      {
        text: "Tina designs the plan's math and terms. Jenny markets it inside Tina's guardrails, with the customer wording checked before it ships. Rosa sells it to existing customers at the fixed terms. Chris sits the launch out.",
        tag: "fit",
      },
    ],
    correct: 2,
    feedback:
      "A membership sells a promise a hundred times over. The math has to lead, the fast marketing works inside guardrails, and the loose talker cannot be the voice of a plan built on exact terms.",
  },
];
