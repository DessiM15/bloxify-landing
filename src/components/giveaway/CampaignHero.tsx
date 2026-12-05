import type { GiveawayStatus } from "@/lib/giveaway/status";
import { ENTRIES_OPEN } from "@/lib/giveaway/campaign";
import GiveawayHero from "./GiveawayHero";

/**
 * Home-page hero while the 2027 by 2027 giveaway is running.
 * Shown instead of the regular Hero when isCampaignSkinLive() is true.
 */
export default function CampaignHero({
  status,
  preview = false,
}: {
  status: GiveawayStatus | null;
  preview?: boolean;
}) {
  return (
    <GiveawayHero
      status={status}
      preview={preview}
      ctaHref="/2027"
      ctaLabel={ENTRIES_OPEN ? "See how to enter" : "See how it works"}
    />
  );
}
