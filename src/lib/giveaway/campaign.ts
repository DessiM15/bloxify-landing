/**
 * The "2027 by 2027" campaign skin for the home page.
 *
 * ONE SWITCH: set CAMPAIGN_SKIN_ENABLED to false and the home page is exactly
 * what it was before the giveaway. Nothing else needs to change.
 *
 * Two safety rails sit on top of the switch:
 *  1. The skin never shows while the Official Rules are a draft. Promoting the
 *     giveaway before the rules are published is the one thing we must not do.
 *  2. The skin turns itself off when the campaign is over (CAMPAIGN_SKIN_ENDS).
 *
 * To look at the skin before the rules are final, run the site locally with
 * the env var GIVEAWAY_SKIN_PREVIEW=1. Never set that var in Vercel production.
 */
import { RULES_STATUS, START_DATE_TEXT } from "./rules";

// OFF until both stores approve the update (owners, 2026-12-15). /2027 and the
// rules are public before that, because the app links to them. Set to true and
// deploy when Dessiah says so. While false, /2027 is also hidden from search
// engines (noindex); setting it to true unhides it.
export const CAMPAIGN_SKIN_ENABLED: boolean = false;

/**
 * Can people enter yet?
 *
 * false = "announced, not open": the giveaway is public and the rules are
 * published, but entries have not opened. The site says when they open
 * (ENTRIES_OPEN_TARGET) and never tells anyone to enter now.
 *
 * Set to true (and fill in ENTRIES_OPENED_ON) the day the update is live in
 * BOTH the App Store and Google Play. The site cannot detect this by itself.
 */
export const ENTRIES_OPEN: boolean = false;

/** The day entries open: PROMOTION_START_DATE in rules.ts (and starts_at in the database). */
export const ENTRIES_OPEN_TARGET = START_DATE_TEXT;

/** Shown on /2027 once entries are open, e.g. "December 13, 2026". */
export const ENTRIES_OPENED_ON = "";

/** End of March 15, 2027 Central Time (the day of the drawing). */
export const CAMPAIGN_SKIN_ENDS = "2027-03-16T05:00:00Z";

export function isCampaignPreview(): boolean {
  return process.env.GIVEAWAY_SKIN_PREVIEW === "1";
}

export function isCampaignSkinLive(now: Date = new Date()): boolean {
  if (!CAMPAIGN_SKIN_ENABLED) return false;
  if (now.getTime() >= new Date(CAMPAIGN_SKIN_ENDS).getTime()) return false;
  if (isCampaignPreview()) return true;
  return RULES_STATUS === "final";
}
