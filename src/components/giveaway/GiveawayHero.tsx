import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { GiveawayStatus } from "@/lib/giveaway/status";
import { ENTRIES_OPEN, ENTRIES_OPEN_TARGET } from "@/lib/giveaway/campaign";
import { FestivalTitle, NightSky, PrizeTicket, StagePhoto, g27FontClass } from "./FestivalScene";
import "@/app/2027/giveaway.css";
import "@/app/2027/festival.css";

// Same links as components/ui/DownloadButtons.tsx (that file is client-only, so they are repeated here).
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=app.bloxify";
const APP_STORE_URL = "https://apps.apple.com/app/id6792413746";

/**
 * The giveaway poster as one full screen. Used at the top of the home page (while
 * the campaign skin is on) and at the top of /2027.
 *
 * Everything inside is sized from one unit, --u (see .g27-fit in festival.css),
 * which follows the height AND the width of the browser window, so the whole
 * poster always fits in one screen whatever the window shape.
 */
export default function GiveawayHero({
  status,
  preview = false,
  ctaHref,
  ctaLabel,
  topSlot,
  topOffset = "0px",
}: {
  status: GiveawayStatus | null;
  preview?: boolean;
  ctaHref: string;
  ctaLabel: string;
  /** Optional header drawn over the top of the poster (the /2027 page uses it). */
  topSlot?: ReactNode;
  /** Height of anything sitting above the poster, so poster + that = one screen. */
  topOffset?: string;
}) {
  const pct = status ? Math.min((status.count / status.goal) * 100, 100) : 0;

  return (
    <section
      id="top"
      className={`g27 g27f g27-fit ${g27FontClass}`}
      style={{ ["--g27-top" as string]: topOffset }}
    >
      <NightSky />
      {topSlot}

      <div className="g27-hero">
        <div className="g27-hero__title">
          {preview && <p className="g27-hero__preview">Skin preview. Not live.</p>}
          <h1>
            <FestivalTitle />
          </h1>
          <p className="sr-only">
            Background picture: Blox, the coral cube mascot, cheering on a festival stage built from glowing blocks,
            above a crowd at night.
          </p>
        </div>

        {/* the stage photograph: this box marks where Blox stands, the picture spills out around it */}
        <div className="g27-hero__blox">
          <StagePhoto />
        </div>

        <div className="g27-hero__body">
          <p className="g27-it g27-hero__tag">
            Help us reach <span className="text-yellow">2,027</span> players
          </p>

          <div className="g27-hero__ticket">
            <PrizeTicket />
          </div>

          <p className="g27-pill g27-it g27-hero__pill">
            {ENTRIES_OPEN ? (
              <>
                <b>Get 3 entries</b> when you enter in the app
              </>
            ) : (
              <>
                Entries open <b>{ENTRIES_OPEN_TARGET}</b>
              </>
            )}
          </p>

          {/* live counter, or one line of encouragement until the site is connected */}
          <div className={`g27-neon g27-neon--cyan g27-hero__count ${status ? "" : "g27-hero__count--plain"}`}>
            {status ? (
              <>
                <p className="g27-it g27-hero__count-line">
                  <span className="g27-hero__count-n">{status.count.toLocaleString("en-US")}</span> of{" "}
                  {status.goal.toLocaleString("en-US")} players
                  <span className="g27-hero__count-togo">
                    {status.goal_reached ? "Goal reached!" : `${status.to_go.toLocaleString("en-US")} to go`}
                  </span>
                </p>
                <div
                  className="g27-track g27-hero__track"
                  role="progressbar"
                  aria-label="Progress toward 2,027 players"
                  aria-valuemin={0}
                  aria-valuemax={status.goal}
                  aria-valuenow={Math.min(status.count, status.goal)}
                >
                  <div className="g27-fill" style={{ ["--g27-pct" as string]: `${pct}%` }} />
                </div>
              </>
            ) : (
              <p className="g27-it g27-hero__count-line">
                {ENTRIES_OPEN ? "Every new player moves us closer to 2,027." : "Download now: you already count toward 2,027."}
              </p>
            )}
          </div>

          <div className="g27-hero__cta">
            <Link href={ctaHref} className="btn-neon g27-hero__btn">
              {ctaLabel}
            </Link>
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="g27-hero__badge">
              <Image src="/images/google-play-badge-tight.png" alt="Get it on Google Play" width={181} height={54} />
            </a>
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="g27-hero__badge">
              <Image src="/images/app-store-badge.svg" alt="Download on the App Store" width={162} height={54} />
            </a>
            {/* on narrow windows the big button becomes this text link, to save room */}
            <Link href={ctaHref} className="g27-hero__more g27-it">
              {ctaLabel} &rarr;
            </Link>
          </div>

          <p className="g27-hero__fine">
            NO PURCHASE NECESSARY. Open to legal residents of the 50 United States and D.C., 21 or older.{" "}
            {ENTRIES_OPEN ? "" : `Entries open ${ENTRIES_OPEN_TARGET} at 12:00 a.m. CT. `}
            Entries close March 10, 2027 at 11:59:59 p.m. CT. Odds depend on the number of entries. Void where
            prohibited. Sponsor: Steady Games Studio, LLC. Not sponsored by or affiliated with the event organizer,
            Apple or Google.{" "}
            <Link href="/2027#official-rules" className="font-bold text-snow underline">
              Official Rules
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
