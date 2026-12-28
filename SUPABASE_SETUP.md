# Portfolio admin setup

## Upgrade the database

For the existing database with `projects` and `cv_files`, back up the database and run **only `supabase/portfolio-v3.sql`** in the Supabase SQL Editor. This works with or without the earlier achievements upgrade. On a new empty project, run `supabase/setup.sql` first. Keep these SQL files backed up locally. Git ignores them deliberately.

The upgrade adds the case study, slug, icon, category and contribution fields, the achievements table if missing, public content sections and private session tables. It adds the login limiter and résumé activation functions, sets read policies and restricts writes to the server. It expects the Supabase roles and Storage schema.

On first upgrade it adds missing portfolio entries, normalizes technology labels, and hides the old Tiqnia, Blog, Arts Management System, Elara Stays and FD Events project rows. The last two have separate freelance entries. The upgrade keeps existing CV records. Running v3 again leaves your edited and deleted project rows alone. The old admin cannot create projects with the new required slug, so deploy the updated app with this upgrade.

If you already applied v3, you can run only `supabase/profile-refresh.sql` to refresh the backend engineering introduction. This script preserves profile fields you have customized. You can also edit the text under Profile. Contributor lists use the existing `case_study` JSON column for both detailed and standard projects.

## Configure the server

Set the four values below in the hosting environment and in an ignored `.env.local` for local use.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_PASSWORD=
```

The admin password must be at least 8 characters long. Use a unique password. Rotate the password if shared in a chat or log. Keep the service role key and password in server secrets. Run `node scripts/check-env.mjs` locally to check availability without printing values. Restart the local server after changes. Rebuild and redeploy the hosted app over HTTPS after updating environment variables.

An unconfigured local preview uses bundled content and disables sign-in. With server keys configured, a missing v3 migration also prevents login.

## Edit content

Open `/admin` and sign in. The mobile **Manage** menu and desktop sidebar open the same sections. Saves update published content immediately. Use **View site** to check the public result.

- **Projects** controls order, visibility, stable URL, card text, icon, links and technology labels. Lower order numbers appear first. Paste the public GitHub repository root in **Source code** for automatic folder updates. The toggle is on by default. Enter an optional manual tree under **Detailed case study** to provide a fallback. These options use the existing `case_study` column. Open **Contributors** and choose **Add contributor** to enter a name and optional GitHub handle, responsibilities, badge or portfolio URL. Under **Detailed case study**, expand a group to edit rows. Use the arrows to reorder them. Each team project already has the complete study. Turning off its detailed study and saving removes that write-up and preserves the contributor list. Hide a project to keep a draft instead. The **Project snapshot** link credits the source of the metrics, which are manually edited.
- **Hackathons & achievements** links an event to a project. Deleting the project leaves the event in place and clears the link.
- **Profile** updates the biography, contact details, GitHub activity username, time zone, clock abbreviation and portrait. **Social links** controls the public buttons. Update both places when changing GitHub handles. Use HTTPS links or a local image path such as `/taj.jpg` for images. The favicon stays at `/taj.jpg`.
- **Freelance**, **Skills**, **Education**, **Experience** and **Page headings** control the corresponding sections and page introductions. The design engine, button labels and layout code remain in the repository.
- **Résumé** uploads and activates a PDF up to 8 MB, renames a version or switches the active file. Activate a replacement before deleting the current version. The `portfolio` bucket is public. Anyone with an old direct URL can view an inactive PDF until the file is deleted. Upload public résumés only.

## Access and recovery

Each session expires after eight hours. Sign out to revoke that browser session. Changing the server password and redeploying invalidates previously issued sessions. The single admin account has a shared allowance of eight attempts in ten minutes. A successful sign-in resets the count. If blocked, wait for the window to expire.

For an unavailable sign-in, verify the migration and server variables. For a failed upload check the PDF, hosting request limit and the public `portfolio` bucket. The server determines the storage path and writes files under `cv/`. Avoid adding anonymous write policies or exposing the service key in browser code.
