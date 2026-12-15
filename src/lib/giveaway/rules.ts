/**
 * Official Rules for the "2027 by 2027" giveaway.
 *
 * SINGLE SOURCE OF TRUTH for the rules text. The in-app rules screen
 * (Bloxify game repo, src/constants/giveawayRules.ts) must carry the same
 * words and the same version string.
 *
 * THE START DATE is the one thing left open. It is filled in on the day the
 * app update is submitted to the stores (that day plus 5 days). Fill in
 * PROMOTION_START_DATE below, e.g. "December 13, 2026", and nothing else:
 * the rules, the page and the home-page skin all read it, and RULES_STATUS
 * becomes "final" by itself. Until then the text carries the marker
 * [START DATE], the page shows a draft banner and is hidden from search
 * engines, and the skin stays off.
 *
 * Not reviewed by a lawyer (owners' decision). After the rules are published,
 * any change to the words needs a new RULES_VERSION and the same change in
 * the in-app copy. The in-app copy is generated from this file by
 * _project/landing-site/make-in-app-rules.cjs in the portal repo.
 */

/** The day entries open, at 12:00:00 a.m. Central Time. "" = not chosen yet. */
export const PROMOTION_START_DATE: string = "December 28, 2026";

/** What the rules and the site print for the start date. */
export const START_DATE_TEXT = PROMOTION_START_DATE || "[START DATE]";

export const RULES_STATUS: "draft" | "final" = PROMOTION_START_DATE ? "final" : "draft";
export const RULES_VERSION = "2027-v1";
export const RULES_LAST_UPDATED = "December 15, 2026";

export type RulesBlock =
  | string
  | { list: string[] }
  | { table: { head: string[]; rows: string[][] } };

export interface RulesSection {
  title: string;
  blocks: RulesBlock[];
}

export const RULES_INTRO =
  "NO PURCHASE NECESSARY TO ENTER OR WIN. A PURCHASE WILL NOT INCREASE YOUR CHANCES OF WINNING. " +
  "OPEN ONLY TO LEGAL RESIDENTS OF THE 50 UNITED STATES AND THE DISTRICT OF COLUMBIA WHO ARE 21 OR OLDER. VOID WHERE PROHIBITED.";

export const RULES_SECTIONS: RulesSection[] = [
  {
    title: "Sponsor",
    blocks: [
      'The 2027 by 2027 Giveaway (the "Promotion") is sponsored by Steady Games Studio, LLC, 13100 Wortham Center Drive, 3rd Floor, Suite 3116, Houston, Texas 77065 ("Sponsor"), the developer of the Bloxify mobile game.',
      "Apple Inc. is not a sponsor of, and is not involved in, this Promotion in any manner. Google LLC is not a sponsor of, and is not involved in, this Promotion in any manner. This Promotion is in no way sponsored, endorsed, administered by, or associated with Instagram, Facebook, Meta, X, YouTube, TikTok, Reddit or Discord.",
      "Sponsor is not affiliated with, sponsored by, or endorsed by Insomniac Holdings, LLC, Insomniac Events, or the Electric Daisy Carnival. EDC is named only to describe the prize.",
    ],
  },
  {
    title: "Who can enter",
    blocks: [
      "The Promotion is open only to legal residents of the 50 United States and the District of Columbia who are at least 21 years old at the time of entry.",
      "Owners, employees and contractors of Sponsor, and members of their immediate families (spouse, parents, children and siblings) and of their households, are not eligible to enter or win.",
      "Players under 21 and players outside the United States are welcome to play Bloxify and count toward the community goal described below, but cannot enter the drawing and cannot win.",
    ],
  },
  {
    title: "Promotion period",
    blocks: [
      `The Promotion begins at 12:00:00 a.m. Central Time on ${START_DATE_TEXT} (the "Entry Start Date") and ends at 11:59:59 p.m. Central Time on March 10, 2027, when entries close (the "Promotion Period"). Sponsor's database clock is the official timekeeper for the Promotion. No entry can be made before the Entry Start Date.`,
      "Entering requires the current version of the Bloxify app, which includes the 2027 by 2027 entry screen. Earlier versions of the app do not show it. The app version may become available in the App Store and in Google Play at different times; this does not change the number of entries anyone receives.",
    ],
  },
  {
    title: "How to enter",
    blocks: [
      "Entry is free. To enter:",
      {
        list: [
          "Download the free Bloxify app from the App Store or Google Play and open it. No purchase is required and none of the app's paid features affect this Promotion.",
          "Open the 2027 by 2027 screen in the app and choose to enter.",
          "Provide your email address, date of birth and state of residence, and agree to these Official Rules.",
          "Confirm your email address by entering the code sent to it. You are not entered until the code is confirmed.",
        ],
      },
      "Limit one entrant registration per person and per email address. Email addresses that deliver to the same inbox count as one address. Temporary or disposable email addresses are not accepted. Using multiple accounts, automated means, or false information to enter is prohibited and is grounds for disqualification. Anyone found using more than one account to enter is ineligible.",
      "Internet access and a compatible device are required. Standard data rates may apply.",
    ],
  },
  {
    title: "The 2,027 community goal and the two phases",
    blocks: [
      "The Promotion has a community goal of 2,027 Bloxify player accounts. Progress toward the goal is shown in the app and at bloxify.app/2027. The goal is for fun only. The drawing will be held and the prize will be awarded whether or not the goal is reached.",
      "Phase 1 begins on the Entry Start Date and ends on February 1, 2027 at 11:59:59 p.m. Central Time. Phase 2 begins on February 2, 2027 at 12:00 a.m. Central Time and lasts until entries close. These dates do not change if the goal is reached early or is not reached. Which phase you entered in is decided by the time your email address was confirmed.",
    ],
  },
  {
    title: "How entries are earned",
    blocks: [
      "Every entry is one chance in the drawing. Entries are awarded only by Sponsor's servers, in the fixed amounts below. Entry amounts are never random.",
      {
        table: {
          head: ["What you do", "Entries", "Limit"],
          rows: [
            ["Enter during Phase 1 (you become a \"2027 Helper\")", "3", "Once"],
            ["Enter during Phase 2", "1", "Once"],
            [
              "Enter the drawing after joining Bloxify with a friend's invite code. The code must belong to another Bloxify player, and that player must also enter the drawing. Available in Phase 1 and Phase 2.",
              "2",
              "Once",
            ],
            [
              "A friend you referred enters the drawing. The friend must have used your Bloxify invite code and must complete their own eligible entry. Available in Phase 1 and Phase 2.",
              "2 per friend",
              "20 friends",
            ],
            [
              "That friend keeps playing: after entering, the friend finishes 10 games on at least 3 different days (what counts is described below). Available in Phase 1 and Phase 2.",
              "8 more per friend",
              "20 friends",
            ],
          ],
        },
      },
      "An invite code can be added only once, on the screen shown when the Bloxify app is first opened after it is installed. You cannot use your own code, you can have only one code, and the first code you add stays. The 2 entries for joining with a friend's code are awarded once both you and the player whose code you used have entered the drawing: if you enter first, they are added when that player enters, and a code from a player who never enters the drawing earns no entries. You receive them even if that player has already reached the limit of 20 friends, and you keep them if that player later deletes their Bloxify account or is disqualified.",
      "For the 8 additional referral entries, a game counts only if your friend plays it to its end after their own entry was confirmed. A game the friend quits does not count. A free-play game counts only if it scores 300 points or more. A completed Adventure level counts as one game. Daily challenges do not count, and a game or level finished after a revive was used does not count. Days are calendar days in Coordinated Universal Time (UTC), measured by Sponsor's database clock at the moment each result is received. A referral counts only while the referred friend remains entered: if the friend deletes their Bloxify account, the entries you received for that friend are cancelled.",
      "The following become available when Phase 2 opens. Only activity completed after Phase 2 opens, and after your own entry was confirmed, counts. For the limits below, a day is a calendar day in Central Time, measured by Sponsor's database clock. A login day is a day on which you open the Bloxify app while signed in to the account you entered with. Login streaks are counted from February 2, 2027: days you logged in before Phase 2 opened do not count toward a streak. A leaderboard week runs from Sunday at 6:00 p.m. Central Time to the following Sunday at 5:59:59 p.m. Central Time.",
      {
        table: {
          head: ["Phase 2 activity", "Entries", "Limit"],
          rows: [
            ["Complete a daily challenge", "3", "1 per day, 20 total"],
            ["Reach a 3-day login streak", "3", "Once"],
            ["Reach a 7-day login streak", "5", "Once"],
            ["Reach a 30-day login streak", "5", "Once"],
            ["Beat a boss puzzle", "4", "1 per day, 15 total"],
            ["Complete an Adventure realm", "5", "6 total"],
            ["Post a score to the weekly leaderboard", "3", "1 per leaderboard week"],
            ["Play 25 games (a game counts the same way as for the referral entries above)", "3", "Once"],
          ],
        },
      },
      "Share entries are available in Phase 2 only. You can earn them by posting about Bloxify from your own account on Instagram, X, YouTube, TikTok and Reddit, and then pasting the link to your post into the 2027 by 2027 screen in the app.",
      {
        table: {
          head: ["Phase 2 share entry", "Entries", "Limit"],
          rows: [
            ["A qualifying post on Instagram, X, YouTube, TikTok or Reddit, with its link submitted in the app", "5 per platform", "Once per platform (25 total)"],
          ],
        },
      },
      "To qualify, a post must: (a) be made from your own account and be public; (b) show Bloxify gameplay or your 2027 by 2027 progress; (c) include the hashtag #Bloxify_Sweepstakes, which tells readers the post was made to enter a sweepstakes; (d) include your Bloxify invite code; (e) be truthful and follow the rules of the platform it is posted on (for YouTube, the Community Guidelines at https://www.youtube.com/howyoutubeworks/policies/community-guidelines/; entries that do not comply are disqualified); (f) on Reddit, be posted only in a community that allows it; and (g) stay public and unchanged in these respects until the drawing. Each link can be used once, by one entrant. Posting the same content repeatedly, or from more than one account, earns nothing more. Posts on Facebook do not earn entries. A person checks posts before the prize is awarded. A post that is missing, private, deleted or does not meet these requirements earns no entries, and any entries already given for it are cancelled.",
      "An activity earns entries only if it is completed without using a revive. A game, level or puzzle that is finished after a revive was used, however the revive was obtained, earns no entries; you may play it again without a revive. Watching an advertisement never earns entries and never helps to earn them.",
      "You can see your current entries, itemized, in the app at any time.",
      "Entries cannot be bought. No entries are awarded for any purchase, for watching advertisements, for rating or reviewing the app, or for following, liking, commenting or tagging on any social platform. The only social posts that earn entries are the share entries described above. Entries have no cash value and cannot be transferred or exchanged.",
      "If you delete your Bloxify account, your entries are cancelled and you are removed from the drawing.",
    ],
  },
  {
    title: "The drawing and your odds",
    blocks: [
      "One random drawing will be held on March 15, 2027 at 7:00 p.m. Central Time from all eligible entries received during the Promotion Period.",
      "So that anyone can check the result, Sponsor will publish at bloxify.app/2027, before the drawing, a cryptographic fingerprint of the final list of entries and the public source of randomness that will be used. The drawing places every entrant in a single ranked order. The entrant ranked first is the potential winner.",
      "Entries are verified before the prize is awarded. Entries that do not meet these Official Rules are void. If the potential winner's entries are found to be void, or the potential winner is found ineligible, the next entrant in the ranked order becomes the potential winner, as described under \"Winner notification and claiming the prize\".",
      "Odds of winning depend on the total number of eligible entries received.",
    ],
  },
  {
    title: "The prize",
    blocks: [
      "One (1) prize: two (2) VIP passes to EDC Las Vegas 2027, the first of the event's two weekends, scheduled for May 14-16, 2027 in Las Vegas, Nevada. Approximate Retail Value (ARV): $2,632.15.",
      "The prize is the two passes only. Travel, lodging, meals, ground transportation, and every other cost of attending are not included and are the winner's responsibility. The winner and their guest must each be 21 or older and must follow the event organizer's terms, ticket terms and entry requirements.",
      "The prize is delivered as two (2) physical event wristbands. After the winner has been verified and has returned all required documents, Sponsor will ship the wristbands to the winner's U.S. street address by a tracked and insured carrier, with a signature required on delivery. Sponsor expects the wristbands to arrive within five (5) to ten (10) business days after that point. The winner must provide a valid U.S. mailing address (no P.O. boxes) and must register or activate the wristbands as the event organizer requires. Sponsor is not responsible for an incorrect address supplied by the winner, or for wristbands that are lost, stolen or damaged after delivery.",
      "The prize is awarded only to the verified winner. It is not transferable and may not be sold or assigned before it is delivered. No cash alternative and no substitution, except that Sponsor may substitute a prize of equal or greater value if the prize becomes unavailable. If the event is cancelled, postponed or changed, the winner receives whatever the event organizer provides to pass holders and nothing more from Sponsor.",
    ],
  },
  {
    title: "Winner notification and claiming the prize",
    blocks: [
      "The potential winner will be notified at the email address they entered with, within 48 hours after the drawing, and must respond within 72 hours of the notification being sent.",
      "To claim the prize the potential winner must, within seven (7) days of receiving them, complete and return an Affidavit of Eligibility, a Liability and Publicity Release, and an IRS Form W-9, and must pass a government-issued photo ID check confirming age and U.S. residency.",
      "If the potential winner does not respond in time, cannot be verified, is found ineligible, or declines the prize, the prize is forfeited and the next entrant in the ranked order becomes the potential winner, on the same terms. There is only one drawing; it is never re-run.",
      "The prize must be claimed by April 20, 2027. If no eligible entrant has claimed it by then, the prize will not be awarded, and Sponsor will say so at bloxify.app/2027.",
    ],
  },
  {
    title: "Taxes",
    blocks: [
      "The winner is responsible for all federal, state and local taxes on the prize. Sponsor will report the value of the prize to the IRS as the law requires and will send the winner an IRS Form 1099-MISC.",
    ],
  },
  {
    title: "Announcing the winner",
    blocks: [
      "Except where prohibited by law, accepting the prize is permission for Sponsor to announce the winner's first name, last initial and state of residence. Sponsor will not publish more than that without the winner's separate written consent.",
      "The winner's first name, last initial and state will be posted at bloxify.app/2027 after the prize is claimed.",
    ],
  },
  {
    title: "Fair play",
    blocks: [
      "Play fair. Peace, Love, Unity and Respect apply here too. Anyone who cheats, including by using fake or duplicate accounts, fake referrals, bots or other automated means, false or misleading posts, or by tampering with the game or the entry process, will be disqualified and will lose all entries, at Sponsor's sole discretion.",
      "Sponsor may disqualify any person it reasonably believes has tampered with the entry process, used more than one account, used automated or fraudulent means, supplied false information, or otherwise broken these Official Rules, and may cancel that person's entries.",
      "If the Promotion cannot run as planned because of technical failure, fraud or any cause beyond Sponsor's reasonable control, Sponsor may cancel, suspend or modify it, and if it is ended early will award the prize in a random drawing from the eligible entries received up to that point. Sponsor's decisions on all matters relating to the Promotion are final.",
    ],
  },
  {
    title: "Release and limits of liability",
    blocks: [
      "By entering, you release Sponsor, its owners and contractors, and Apple, Google, Meta, Instagram, Facebook, X, YouTube, TikTok, Reddit and Discord from any claim arising from the Promotion or from accepting, using or misusing the prize, including travel to and attendance at the event, to the fullest extent the law allows. Sponsor is not responsible for lost, late, incomplete or misdirected entries or emails, or for technical problems of any kind.",
    ],
  },
  {
    title: "Disputes",
    blocks: [
      "If you have a problem with the Promotion, email support@bloxify.app first. Sponsor will try in good faith to resolve it within 30 days.",
      "These Official Rules and the Promotion are governed by the laws of the State of Texas, without regard to its conflict-of-law rules. Any dispute that is not resolved informally will be decided individually, not as part of a class action, in the state or federal courts located in Harris County, Texas. To the fullest extent the law allows, any recovery is limited to your actual out-of-pocket costs of entering, if any, and does not include punitive, incidental or consequential damages or attorneys' fees.",
    ],
  },
  {
    title: "General",
    blocks: [
      "By entering, you agree to these Official Rules. If there is a dispute about who submitted an entry, the entrant is the authorized account holder of the email address used to enter. If any part of these Official Rules is found to be invalid or unenforceable, the rest remains in effect.",
    ],
  },
  {
    title: "Your information",
    blocks: [
      "Sponsor uses the information you provide to run the Promotion: to confirm you are eligible, to prevent duplicate and fraudulent entries, and to contact the winner. If you submit a share entry, Sponsor keeps the link you submitted so that the post can be checked. Sponsor does not sell your information. See the Bloxify Privacy Policy at bloxify.app/privacy.",
      "Entrants' email records, dates of birth and states are deleted 90 days after the drawing, except what Sponsor must keep about the winner for tax and legal reasons. You will receive Bloxify news by email only if you separately chose to when you entered, and you can unsubscribe at any time.",
    ],
  },
  {
    title: "Winner information and a copy of these rules",
    blocks: [
      "These Official Rules are available at bloxify.app/2027 and inside the Bloxify app. For the winner's name (first name, last initial and state), check bloxify.app/2027 after April 20, 2027, or email support@bloxify.app with the subject line \"2027 by 2027 Winner\" before June 13, 2027.",
    ],
  },
];
