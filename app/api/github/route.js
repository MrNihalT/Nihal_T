import { getSiteSections } from "../../../lib/portfolio";
import { parseCalendar } from "../../../lib/githubCalendar.mjs";
import snapshot from "../../../lib/githubSnapshot.json";

export async function GET() {
  const {
    profile: { github },
  } = await getSiteSections();
  try {
    const response = await fetch(`https://github.com/users/${github}/contributions`, {
      next: { revalidate: 3600 },
      headers: { "Accept-Language": "en", "User-Agent": "nihalt.in portfolio" },
      signal: AbortSignal.timeout(5000),
    });
    if (response.ok) {
      const data = parseCalendar(await response.text());
      return Response.json(data, { headers: { "Cache-Control": "public, max-age=300, s-maxage=3600" } });
    }
  } catch {
    // GitHub can throttle requests or change its markup. Never fabricate missing days.
  }
  if (github.toLowerCase() !== "mrnihalt") return Response.json({ unavailable: true });
  return Response.json(
    { ...snapshot, snapshot: true },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}
