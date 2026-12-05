/**
 * Live progress for the 2027 by 2027 giveaway.
 *
 * Reads the same number the game shows: the `giveaway_public_status` RPC in
 * the game's Supabase project (player accounts created, not store downloads).
 * Uses the public anon key, which is safe to expose; the RPC is read-only.
 *
 * Needs two env vars (Vercel -> Settings -> Environment Variables):
 *   NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY
 * Without them, or if the request fails, this returns null and the page
 * shows the goal without a live number rather than a wrong one.
 */

export interface GiveawayStatus {
  count: number;
  goal: number;
  to_go: number;
  goal_reached: boolean;
  phase: 1 | 2;
  entries_open: boolean;
}

const REVALIDATE_SECONDS = 60;

export async function getGiveawayStatus(): Promise<GiveawayStatus | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  try {
    const res = await fetch(`${url}/rest/v1/rpc/giveaway_public_status`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: "{}",
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const data: unknown = await res.json();
    if (
      typeof data !== "object" ||
      data === null ||
      typeof (data as GiveawayStatus).count !== "number" ||
      typeof (data as GiveawayStatus).goal !== "number"
    ) {
      return null;
    }
    return data as GiveawayStatus;
  } catch {
    return null;
  }
}
