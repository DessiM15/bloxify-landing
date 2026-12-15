import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getGiveawayStatus } from "@/lib/giveaway/status";
import { CAMPAIGN_SKIN_ENABLED, ENTRIES_OPEN, ENTRIES_OPENED_ON, ENTRIES_OPEN_TARGET } from "@/lib/giveaway/campaign";
import {
  RULES_INTRO,
  RULES_LAST_UPDATED,
  RULES_SECTIONS,
  RULES_STATUS,
  RULES_VERSION,
  type RulesBlock,
} from "@/lib/giveaway/rules";
import GiveawayHero from "@/components/giveaway/GiveawayHero";
import {
  FriendsIcon,
  GrowthIcon,
  NeonRow,
  PhoneIcon,
  TicketsIcon,
  g27FontClass,
} from "@/components/giveaway/FestivalScene";
import "./giveaway.css";
import "./festival.css";

const IS_DRAFT = RULES_STATUS === "draft";

export const metadata: Metadata = {
  title: "2027 by 2027 — Win 2 VIP Passes to EDC Las Vegas 2027 | Bloxify",
  description:
    "Help Bloxify reach 2,027 players and enter to win 2 VIP passes to EDC Las Vegas 2027. Free to enter. 21+, US only. No purchase necessary. See Official Rules.",
  alternates: { canonical: "/2027" },
  // Keep the page out of search results until the rules are final and the
  // giveaway is promoted on the home page (CAMPAIGN_SKIN_ENABLED).
  robots: IS_DRAFT || !CAMPAIGN_SKIN_ENABLED ? { index: false, follow: false } : undefined,
  openGraph: {
    title: "2027 by 2027 — Help Bloxify reach 2,027 players",
    description: "Enter to win 2 VIP passes to EDC Las Vegas 2027. Free to enter. 21+, US only.",
    url: "https://bloxify.app/2027",
    siteName: "Bloxify",
    type: "website",
  },
};


const DATES = [
  ENTRIES_OPEN
    ? { when: ENTRIES_OPENED_ON || "Open now", what: "Entries opened in the Bloxify app" }
    : { when: ENTRIES_OPEN_TARGET, what: "The giveaway begins: entries open in the Bloxify app at 12:00 a.m. Central" },
  { when: "February 2, 2027", what: "Phase 2 begins: more ways to earn entries" },
  { when: "March 10, 2027", what: "Entries close at 11:59:59 p.m. Central" },
  { when: "March 15, 2027", what: "The drawing, 7:00 p.m. Central" },
].filter((d): d is { when: string; what: string } => d !== null);

/** Highlights unresolved [BRACKETED] items while the rules are a draft. */
function withOpenItems(text: string) {
  if (!IS_DRAFT) return text;
  return text.split(/(\[[^\]]+\])/g).map((part, i) =>
    part.startsWith("[") && part.endsWith("]") ? (
      <mark key={i} className="g27-open-item">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

function RulesBlockView({ block }: { block: RulesBlock }) {
  if (typeof block === "string") {
    return <p className="mb-4">{withOpenItems(block)}</p>;
  }
  if ("list" in block) {
    return (
      <ol className="mb-4 list-decimal space-y-2 pl-6">
        {block.list.map((item) => (
          <li key={item}>{withOpenItems(item)}</li>
        ))}
      </ol>
    );
  }
  return (
    <div className="mb-5 overflow-x-auto">
      <table>
        <thead>
          <tr>
            {block.table.head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function Giveaway2027Page() {
  const status = await getGiveawayStatus();

  return (
    <div className={`g27 g27f ${g27FontClass} min-h-screen`}>
      {IS_DRAFT && (
        <div
          role="status"
          className="flex h-9 items-center justify-center overflow-hidden whitespace-nowrap bg-yellow px-3 text-xs font-bold text-void sm:text-sm"
        >
          DRAFT PREVIEW. Rules not final. Not open yet.
        </div>
      )}

      <main>
        {/* ── the poster: one full screen ── */}
        <GiveawayHero
          status={status}
          ctaHref="#how-it-works"
          ctaLabel={ENTRIES_OPEN ? "See how to enter" : "See how it works"}
          topOffset={IS_DRAFT ? "2.25rem" : "0px"}
          topSlot={
            <div className="g27-top">
              <Link
                href="/"
                aria-label="Bloxify home"
                className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
              >
                <Image
                  src="/images/bloxify-wordmark.png"
                  alt="Bloxify"
                  width={150}
                  height={36}
                  className="drop-shadow-[0_0_14px_rgba(255,63,211,0.45)]"
                  priority
                />
              </Link>
              <a href="#official-rules" className="link-pill font-bold text-snow">
                Official Rules
              </a>
            </div>
          }
        />

        {/* ── how it works: one full screen ── */}
        <section id="how-it-works" className="g27-sec">
          <h2>
            <span className="g27-heading g27-it">How it works</span>
          </h2>
          <ol className="g27-sec__rows">
            <NeonRow
              n="1"
              tone="pink"
              title="Download"
              accent="Bloxify"
              body="Free on the App Store and Google Play."
              icon={<PhoneIcon />}
            />
            <NeonRow
              n="2"
              tone="cyan"
              title="Help us reach"
              accent="2,027 players"
              body="Every new player moves the counter, wherever they live and whatever their age."
              icon={<GrowthIcon />}
            />
            <NeonRow
              n="3"
              tone="violet"
              title="Enter in the app:"
              accent="get 3 entries"
              body={
                ENTRIES_OPEN
                  ? "Enter during Phase 1 and you're a 2027 Helper: 3 entries in the drawing, automatically. 21+, US only."
                  : `Entries open ${ENTRIES_OPEN_TARGET}. Enter during Phase 1 and you're a 2027 Helper: 3 entries, automatically. 21+, US only.`
              }
              icon={<TicketsIcon />}
            />
            <NeonRow
              n="4"
              tone="lime"
              title="Bring your friends:"
              accent="up to 10 entries each"
              body="Share your code. Get 2 entries when a friend enters the drawing, and 8 more once they have played 10 games on 3 different days. Up to 20 friends. Your friend gets 2 extra entries for using your code."
              icon={<FriendsIcon />}
            />
          </ol>
          <ul className="g27-sec__chips g27-it">
            {["21+", "US only", "Free to enter", "No purchase necessary"].map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
          <p className="g27-sec__note">
            One winner. Approximate retail value $2,632.15. Passes only: travel, lodging and all other costs are not
            included. Entries can never be bought, and you get none for watching ads, leaving reviews, or following
            and liking. Under 21 or outside the US? You can&apos;t enter the drawing, but you still count toward the 2,027.
          </p>
        </section>

        {/* ── dates + fairness: one full screen ── */}
        <section id="key-dates" className="g27-sec">
          <div className="g27-sec__cards">
            <div className="g27-neon g27-neon--yellow g27-sec__card">
              <h2 className="g27-it text-yellow">Key dates</h2>
              <dl>
                {DATES.map((d) => (
                  <div key={d.when}>
                    <dt className="g27-it">{d.when}</dt>
                    <dd>{d.what}</dd>
                  </div>
                ))}
              </dl>
              <p>The drawing happens on March 15 whether or not we reach 2,027.</p>
            </div>
            <div className="g27-neon g27-neon--cyan g27-sec__card">
              <h2 className="g27-it text-cyan">A drawing you can check</h2>
              <p>
                Before the drawing we publish a fingerprint of the full entry list and name the public source of
                randomness we will use. After it, anyone can re-run the result and confirm the winner was picked
                fairly. Nobody, including us, can change an entry once it is recorded.
              </p>
            </div>
          </div>
        </section>

        {/* ── official rules ── */}
        <section id="official-rules" className="scroll-mt-6 px-4 py-14 sm:px-6">
          <div className="g27-rules mx-auto max-w-4xl px-6 py-10 sm:px-12 sm:py-14">
            <h2 className="g27-it text-4xl text-snow sm:text-5xl">Official Rules</h2>
            <p className="mt-2 text-sm text-snow-dim">
              2027 by 2027 Giveaway. Version {RULES_VERSION}. Last updated {RULES_LAST_UPDATED}.
            </p>
            {IS_DRAFT && (
              <p className="mt-4 rounded-xl border-2 border-yellow bg-yellow/10 px-4 py-3 text-sm font-bold text-yellow">
                Draft. Highlighted items in [brackets] are still to be completed.
              </p>
            )}
            <p className="mt-8 font-bold text-snow">{RULES_INTRO}</p>

            {RULES_SECTIONS.map((section, index) => (
              <section key={section.title} className="mt-10">
                <h3 className="mb-4 text-xl font-extrabold text-cyan">
                  {index + 1}. {section.title}
                </h3>
                {section.blocks.map((block, i) => (
                  <RulesBlockView key={i} block={block} />
                ))}
              </section>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden px-4 pb-12 pt-4 text-center sm:px-6">
        <span aria-hidden="true" className="g27-cube hidden sm:block" style={{ ["--tone" as string]: "var(--cyan)", left: "-18px", bottom: "-22px", transform: "rotate(-12deg)" }} />
        <span aria-hidden="true" className="g27-cube hidden sm:block" style={{ ["--tone" as string]: "var(--pink)", right: "-14px", bottom: "-26px", transform: "rotate(10deg)" }} />
        <span aria-hidden="true" className="g27-cube hidden sm:block" style={{ ["--tone" as string]: "var(--yellow)", right: "70px", bottom: "-58px", transform: "rotate(-6deg)" }} />
        <p className="mx-auto max-w-3xl text-xs leading-relaxed text-snow-dim">
          No purchase necessary. Open to legal residents of the 50 United States and DC, 21+.{" "}
          {ENTRIES_OPEN ? "" : "Entries open 12/28/26 at 12:00 a.m. CT. "}Entries close 3/10/27 at
          11:59:59 p.m. CT. Sponsor: Steady Games Studio, LLC. Apple and Google are not sponsors of this promotion. Not
          affiliated with or endorsed by Insomniac Events or EDC.
        </p>
        <p className="mt-4 text-xs text-snow-dim">
          <Link href="/" className="underline underline-offset-2 hover:text-snow">
            Bloxify home
          </Link>
          {" · "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-snow">
            Privacy Policy
          </Link>
          {" · "}
          <a href="mailto:support@bloxify.app" className="underline underline-offset-2 hover:text-snow">
            support@bloxify.app
          </a>
        </p>
      </footer>
    </div>
  );
}
