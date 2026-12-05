import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import MarqueeBar from "@/components/ui/MarqueeBar";
import LiveNow from "@/components/sections/LiveNow";
import GameModes from "@/components/sections/GameModes";
import AdventureMode from "@/components/sections/AdventureMode";
import Gallery from "@/components/sections/Gallery";
import MakeItYours from "@/components/sections/MakeItYours";
import DailyRewards from "@/components/sections/DailyRewards";
import Soundtrack from "@/components/sections/Soundtrack";
import DownloadCTA from "@/components/sections/DownloadCTA";
import Footer from "@/components/sections/Footer";
import CampaignHero from "@/components/giveaway/CampaignHero";
import CampaignBar from "@/components/giveaway/CampaignBar";
import { isCampaignPreview, isCampaignSkinLive } from "@/lib/giveaway/campaign";
import { getGiveawayStatus } from "@/lib/giveaway/status";

// Re-check once a minute so the counter stays fresh and the campaign skin
// switches itself off when the giveaway ends.
export const revalidate = 60;

export default async function Home() {
  // 2027 by 2027 campaign skin. One switch: src/lib/giveaway/campaign.ts
  const campaign = isCampaignSkinLive();
  const status = campaign ? await getGiveawayStatus() : null;

  return (
    <>
      <Navbar />
      <main>
        {campaign ? <CampaignHero status={status} preview={isCampaignPreview()} /> : <Hero />}
        <MarqueeBar />
        <LiveNow />
        <GameModes />
        <AdventureMode />
        <Gallery />
        <MarqueeBar />
        <MakeItYours />
        <DailyRewards />
        <Soundtrack />
        <DownloadCTA />
      </main>
      <Footer />
      {campaign && <CampaignBar status={status} />}
    </>
  );
}
