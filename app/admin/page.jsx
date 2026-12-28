import "./admin.css";
import { authenticatedDb, configured } from "../../lib/adminAuth";
import { siteDefaults } from "../../lib/siteDefaults";
import { loginAction, logoutAction, uploadResume, changeResume } from "./actions";
import Editor from "./Editor";
import { sections, projectFields, achievementFields } from "../../lib/editor-schema.mjs";

export const metadata = { title: "Portfolio admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
const tabs = {
  profile: sections.profile.label,
  projects: "Projects",
  achievements: "Hackathons & achievements",
  ...Object.fromEntries(Object.entries(sections).map(([key, section]) => [key, section.label])),
  resume: "Résumé",
};
const notices = {
  denied: "Sign-in failed. Check your password.",
  limited: "Too many attempts. Try again in 10 minutes.",
  unavailable: "Sign-in is unavailable. Check the server configuration and database migration.",
  expired: "Your session expired. Sign in again.",
  logoutFailed: "Sign-out failed. Please try again.",
  saved: "Changes saved.",
  invalidPdf: "Enter a title and choose a PDF up to 8 MB.",
  failed: "Unable to update the résumé.",
  storage: "Record deleted. Check Supabase Storage for the remaining file.",
};
function Resume({ rows }) {
  return (
    <>
      <form action={uploadResume} className="upload">
        <label>
          Résumé title
          <input required name="title" maxLength={200} />
        </label>
        <label>
          Public PDF · up to 8 MB
          <input type="file" name="file" required accept="application/pdf" />
        </label>
        <button className="primary">Upload and activate</button>
      </form>
      <p>
        Activating a file changes the download link. Older files remain public to anyone with a direct link
        until deleted.
      </p>
      {rows.map((row) => (
        <form className="version" key={row.id} action={changeResume}>
          <input type="hidden" name="id" value={row.id} />
          <label>
            {row.is_active ? "Active" : "Previous"} · {new Date(row.created_at).toLocaleDateString("en-GB")}
            <input name="title" maxLength={200} required defaultValue={row.title} />
          </label>
          <button name="mode" value="rename">
            Rename
          </button>
          {!row.is_active && (
            <>
              <button name="mode" value="activate">
                Activate
              </button>
              <details>
                <summary>Delete</summary>
                <button className="danger" name="mode" value="delete">
                  Confirm deletion
                </button>
              </details>
            </>
          )}
        </form>
      ))}
    </>
  );
}
export default async function Admin({ searchParams }) {
  const [params, db] = await Promise.all([searchParams, authenticatedDb()]);
  const tab = typeof params.tab === "string" && Object.hasOwn(tabs, params.tab) ? params.tab : "profile";
  const notice =
    typeof params.status === "string" && Object.hasOwn(notices, params.status) ? (
      <p className="notice" role="status">
        {notices[params.status]}
      </p>
    ) : null;
  if (!db)
    return (
      <main className="console signin">
        <form action={loginAction}>
          <div className="brand">
            <img src="/taj.jpg" alt="" width="44" height="44" />
            nihalt.in
          </div>
          <h1>Portfolio admin</h1>
          {notice || (!configured() && <p>Sign-in is unavailable until the server is configured.</p>)}
          <label>
            Admin password
            <input
              type="password"
              autoComplete="current-password"
              required
              name="password"
              maxLength={1024}
            />
          </label>
          <button disabled={!configured()} className="primary">
            Sign in →
          </button>
          <a href="/">← Back to portfolio</a>
        </form>
      </main>
    );
  const collection = tab === "projects" || tab === "achievements";
  const columns =
    tab === "projects" ? [...Object.keys(projectFields), "case_study"] : Object.keys(achievementFields);
  const [result, links] = await Promise.all([
    collection
      ? db
          .from(tab)
          .select(["id", ...columns].join(","))
          .order("display_order")
          .order("title")
      : tab === "resume"
        ? db
            .from("cv_files")
            .select("id,title,is_active,created_at")
            .order("created_at", { ascending: false })
        : db.from("portfolio_content").select("content").eq("section", tab).maybeSingle(),
    tab === "achievements" ? db.from("projects").select("id,title").order("title") : null,
  ]);
  const rows = result.data;
  const editing = collection && typeof params.id === "string" && params.id;
  const item = editing ? rows?.find((r) => r.id === params.id) : null;
  const navigation = (
    <nav aria-label="Content sections">
      {Object.entries(tabs).map(([key, label]) => (
        <a key={key} aria-current={tab === key ? "page" : undefined} href={"/admin?tab=" + key}>
          {label}
        </a>
      ))}
    </nav>
  );
  return (
    <main className="console">
      <header>
        <div className="brand">
          <img src="/taj.jpg" alt="" width="32" height="32" />
          nihalt.in
        </div>
        <a href="/" target="_blank" rel="noopener">
          View site ↗
        </a>
        <form action={logoutAction}>
          <button>Sign out</button>
        </form>
      </header>
      <div className="workspace">
        {navigation}
        <details className="mobile-sections">
          <summary>Manage · {tabs[tab]}</summary>
          {navigation}
        </details>
        <section>
          {editing && <a href={"/admin?tab=" + tab}>← All {tabs[tab].toLowerCase()}</a>}
          <div className="title">
            <h1>
              {editing ? item?.title || "New " + (tab === "projects" ? "project" : "achievement") : tabs[tab]}
            </h1>
            {collection && !editing && (
              <a className="primary" href={"/admin?tab=" + tab + "&id=new"}>
                ＋ Add
              </a>
            )}
            {tab === "projects" && item?.is_featured && (
              <a target="_blank" rel="noopener" href={"/projects/" + item.slug}>
                View ↗
              </a>
            )}
          </div>
          {notice}
          {result.error || links?.error ? (
            <p role="alert">
              Could not load your content. Check the database connection and migration before editing.
            </p>
          ) : tab === "resume" ? (
            <Resume rows={rows} />
          ) : collection && !editing ? (
            <div className="records">
              {!rows.length && <p>No entries yet.</p>}
              {rows.map((row) => (
                <a key={row.id} href={"/admin?tab=" + tab + "&id=" + row.id}>
                  <span>{row.display_order}</span>
                  <div>
                    <strong>{row.title}</strong>
                    <small>
                      {row.case_study?.subtitle ? "Detailed case study" : row.category || row.event_dates}
                    </small>
                  </div>
                  <small>{(row.is_featured ?? row.is_visible) ? "Published" : "Hidden"}</small> →
                </a>
              ))}
            </div>
          ) : editing && !item && params.id !== "new" ? (
            <p>Item unavailable.</p>
          ) : (
            <Editor
              key={tab + (item?.id || "")}
              kind={tab}
              initial={collection ? item : rows?.content || siteDefaults[tab]}
              projects={links?.data || []}
            />
          )}
        </section>
      </div>
    </main>
  );
}
