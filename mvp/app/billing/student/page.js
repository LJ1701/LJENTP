import { redirect } from "next/navigation";
import { createHash } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import { adminClient } from "@/lib/supabase/admin";
import { isStudentEmail } from "@/lib/billing";
import { getT } from "@/lib/i18n-server";

export const dynamic = "force-dynamic";
export const metadata = { title: "Student check · The Assist", robots: { index: false } };

// The link in the school email lands here (through /auth/callback). The code must match the one we sent in
// the last hour, and the account's email must still be a school email. Then the student price stays for a year.
export default async function StudentCheck({ searchParams }) {
  const { c } = await searchParams;
  const { t } = await getT();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/");
  const db = adminClient();
  let ok = false;
  if (db && /^[0-9a-f]{32}$/.test(String(c)) && isStudentEmail(user)) {
    const { data: check } = await db.from("student_checks").select("code_hash, expires_at").eq("user_id", user.id).maybeSingle();
    if (check && new Date(check.expires_at) > new Date() && check.code_hash === createHash("sha256").update(c).digest("hex")) {
      await db.from("billing").upsert({ user_id: user.id }, { onConflict: "user_id", ignoreDuplicates: true });
      const { error } = await db.from("billing").update({ student_verified_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq("user_id", user.id);
      await db.from("student_checks").delete().eq("user_id", user.id);
      ok = !error;
    }
  }
  redirect(`/pricing?${ok ? "ok" : "error"}=${encodeURIComponent(t(ok ? "billing.studentOk" : "billing.studentFailed"))}`);
}
