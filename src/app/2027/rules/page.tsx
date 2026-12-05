import { redirect } from "next/navigation";

// The Official Rules live on /2027. This keeps the longer address working for
// any link, printed asset or in-app deep link that uses it.
export default function GiveawayRulesRedirect() {
  redirect("/2027#official-rules");
}
