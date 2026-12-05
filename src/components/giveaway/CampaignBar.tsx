"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { GiveawayStatus } from "@/lib/giveaway/status";
import { ENTRIES_OPEN } from "@/lib/giveaway/campaign";
import "@/app/2027/giveaway.css";

/**
 * Slim bar pinned to the bottom of the home page while the giveaway runs.
 * It appears once the visitor scrolls past the hero, so the counter and the
 * link to /2027 follow them down the page without covering the hero itself.
 */
export default function CampaignBar({ status }: { status: GiveawayStatus | null }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`g27-bar fixed inset-x-0 bottom-0 z-40 px-3 pb-3 transition-all duration-300 sm:px-5 sm:pb-4 ${
        shown ? "translate-y-0 opacity-100" : "invisible translate-y-6 opacity-0"
      }`}
    >
      <Link
        href="/2027"
        tabIndex={shown ? 0 : -1}
        className="g27-bar__pill mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-6"
      >
        <span className="font-display text-base uppercase tracking-wide text-yellow sm:text-lg">2027 by 2027</span>
        <span className="min-w-0 truncate text-sm font-bold text-snow sm:text-base">
          {status
            ? `${status.count.toLocaleString("en-US")} of ${status.goal.toLocaleString("en-US")} players`
            : "Win 2 VIP festival passes"}
        </span>
        <span className="shrink-0 rounded-full bg-pink px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-void sm:text-sm">
          {ENTRIES_OPEN ? "Enter" : "Details"}
        </span>
      </Link>
    </div>
  );
}
