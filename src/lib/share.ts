/**
 * share.ts — the plain-text result a player can share. Same family
 * as Balance the Books: the day, the tier, the score, the streak,
 * and the door back to the game.
 */
import { shortDate } from "./dates";
import { tierWord, type Tier } from "./tiers";

export const APP_URL = "https://strong-suit.vercel.app";

export function buildShareText(args: {
  dateKey: string;
  score: number;
  streak: number;
  tier: Tier;
}): string {
  const { dateKey, score, streak, tier } = args;
  return [
    `Strong Suit · ${shortDate(dateKey)} (${tierWord(tier)}) — ${score} for 3 · Streak: ${streak}`,
    `Play today's round: ${APP_URL}`,
  ].join("\n");
}
