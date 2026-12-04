"use server";
import { createClient } from "@/lib/supabase/server";
import { importSheet } from "@/lib/sheet-jobs";
import { feedKeys } from "@/lib/jobs";
import { revalidatePath } from "next/cache";

// Owner only: reads a pasted job-sheet link and adds its new jobs straight away (lib/sheet-jobs.js).
// The database checks the owner again (add_sheet_jobs refuses anyone else), so this check is just for a clear message.
export async function addSheet(_prev, formData) {
  const link = String(formData.get("link") || "").trim();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "owner" };
  const { data: owner, error } = await supabase.rpc("am_owner");
  if (error) return { error: "setup" };
  if (!owner) return { error: "owner" };
  const result = await importSheet(link, supabase, await feedKeys());
  if (result.counts?.added) revalidatePath("/owner/sheets");
  return { ...result, link };
}
