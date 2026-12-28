"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin, startSession, endSession } from "../../lib/adminAuth";
import {
  sections,
  projectFields,
  achievementFields,
  validate,
  projectDetails,
  uuid,
  InputError,
} from "../../lib/editor-schema.mjs";

export async function loginAction(form) {
  const status = await startSession(form.get("password"));
  redirect(status ? "/admin?status=" + status : "/admin");
}
export async function logoutAction() {
  await endSession();
  redirect("/admin");
}

function refreshSite() {
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
}
const invalid = { error: "Invalid item." };
const failed = { error: "Could not save. Check your connection and try again." };
const collection = (kind) => kind === "projects" || kind === "achievements";
export async function saveContent(kind, id, input) {
  const db = await requireAdmin();
  if (typeof kind !== "string" || (id !== null && (typeof id !== "string" || !uuid.test(id)))) return invalid;
  try {
    let result;
    if (Object.hasOwn(sections, kind)) {
      const content = validate(sections[kind].fields, input);
      result = await db.from("portfolio_content").upsert({ section: kind, content });
    } else if (collection(kind)) {
      const project = kind === "projects";
      const row = validate(project ? projectFields : achievementFields, input);
      if (project) {
        row.case_study = projectDetails(input.case_study, input.team, input.autoFolders);
        row.demo_url ||= null;
        row.source_url ||= null;
        row.contribution ||= null;
      } else {
        row.project_id ||= null;
        row.certificate_url ||= null;
      }
      const table = db.from(kind);
      result = await (id ? table.update(row).eq("id", id) : table.insert(row)).select("id").single();
    } else return invalid;
    if (result.error?.code === "23505") return { error: "That title or URL is already taken." };
    if (result.error) return failed;
    refreshSite();
    return { ok: true, id: result.data?.id };
  } catch (error) {
    return error instanceof InputError ? { error: error.message } : failed;
  }
}
export async function deleteItem(kind, id) {
  const db = await requireAdmin();
  if (!collection(kind) || typeof id !== "string" || !uuid.test(id)) return invalid;
  const { error } = await db.from(kind).delete().eq("id", id).select("id").single();
  if (error) return { error: "Could not delete this item." };
  refreshSite();
  return { ok: true };
}

function resumeResult(status) {
  refreshSite();
  redirect("/admin?tab=resume&status=" + status);
}
export async function uploadResume(form) {
  const db = await requireAdmin();
  const file = form.get("file");
  const title = form.get("title")?.trim();
  if (
    !title ||
    title.length > 200 ||
    !(file instanceof File) ||
    file.type !== "application/pdf" ||
    file.size > 8 * 1024 * 1024 ||
    !(await file.slice(0, 5).text()).startsWith("%PDF-") ||
    !(await file.slice(-1024).text()).includes("%%EOF")
  )
    resumeResult("invalidPdf");
  const path = "cv/" + randomUUID() + ".pdf";
  const bucket = db.storage.from("portfolio");
  const { error } = await bucket.upload(path, file, { contentType: "application/pdf", upsert: false });
  if (error) resumeResult("failed");
  const { data } = bucket.getPublicUrl(path);
  const result = await db.rpc("portfolio_set_cv", {
    p_id: randomUUID(),
    p_title: title,
    p_path: path,
    p_url: data.publicUrl,
  });
  if (result.error) {
    // Avoid deleting a published file if the transaction committed but the response was lost.
    const check = await db.from("cv_files").select("id").eq("file_path", path).maybeSingle();
    if (!check.error && !check.data) await bucket.remove([path]);
    resumeResult("failed");
  }
  resumeResult("saved");
}
export async function changeResume(form) {
  const db = await requireAdmin();
  const id = form.get("id"),
    mode = form.get("mode");
  if (!uuid.test(id)) resumeResult("failed");
  if (mode === "activate") {
    const { error } = await db.rpc("portfolio_set_cv", { p_id: id });
    resumeResult(error ? "failed" : "saved");
  }
  if (mode === "rename") {
    const title = form.get("title")?.trim();
    if (!title || title.length > 200) resumeResult("failed");
    const { error } = await db.from("cv_files").update({ title }).eq("id", id).select("id").single();
    resumeResult(error ? "failed" : "saved");
  }
  if (mode !== "delete") resumeResult("failed");
  const { data, error } = await db
    .from("cv_files")
    .select("file_path")
    .eq("id", id)
    .eq("is_active", false)
    .single();
  if (error || !/^cv\/[\w.-]+\.pdf$/i.test(data?.file_path)) resumeResult("failed");
  const deletion = await db
    .from("cv_files")
    .delete()
    .eq("id", id)
    .eq("is_active", false)
    .select("id")
    .single();
  if (deletion.error) resumeResult("failed");
  const storage = await db.storage.from("portfolio").remove([data.file_path]);
  resumeResult(storage.error ? "storage" : "saved");
}
