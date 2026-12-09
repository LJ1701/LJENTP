import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { startCheckout } from "@/lib/checkout";

export const dynamic = "force-dynamic";
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|whatsapp|telegram|discord|slack|linkedin|twitter|curl|wget|python|headless/i;

// /billing/checkout?kind=pro|pack|quarter|year: straight to Stripe's payment page in one click (8 Dec 2026).
// Someone not signed in gets a guest Passport first (the same as "Try it as a guest"), so nothing stands
// between the click and paying. Link-preview robots are sent to the pricing page instead.
export async function GET(request) {
  const url = new URL(request.url);
  const kind = url.searchParams.get("kind") || "pack";
  const back = (msg) => NextResponse.redirect(new URL(`/pricing${msg ? `?error=${encodeURIComponent(msg)}` : ""}`, url.origin));
  if (BOT.test(request.headers.get("user-agent") || "")) return back();
  const supabase = await createClient();
  let { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    const { data, error } = await supabase.auth.signInAnonymously();
    if (error || !data?.user) return back();
    user = data.user;
  }
  const host = request.headers.get("x-forwarded-host") || url.host;
  const proto = request.headers.get("x-forwarded-proto") || url.protocol.replace(":", "");
  const res = await startCheckout(user, kind, `${proto}://${host}`);
  if (res.error) return back(res.error);
  return NextResponse.redirect(res.url, 303);
}
