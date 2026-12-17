// Public profile and production history only. No credentials needed.
const user = "sabharwalainesh";
const repo = `https://api.github.com/repos/${user}/portfolio`;

async function get(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "ainesh-portfolio", "Accept-Language": "en-US" },
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
  return response;
}

async function calendar() {
  const html = await (await get(`https://github.com/users/${user}/contributions`)).text();
  // GitHub groups cells by weekday. Match counts by ID and sort into date order.
  const counts = new Map();
  for (const [, id, number] of html.matchAll(/<tool-tip\b[^>]*\bfor="(contribution-day-[^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on/gi)) {
    counts.set(id, number.toLowerCase() === "no" ? 0 : Number(number.replaceAll(",", "")));
  }
  const days = [];
  for (const [cell, date] of html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d\d-\d\d)"[^>]*>/g)) {
    const id = cell.match(/\bid="([^"]+)"/)?.[1];
    const level = cell.match(/\bdata-level="([0-4])"/)?.[1];
    if (level && counts.has(id)) days.push({ date, level, count: counts.get(id) });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 365 || days.some(({ date }, i) => Date.parse(date) !== Date.parse(days[0].date) + i * 86400000)) {
    throw new Error("Incomplete contribution calendar");
  }
  return { start: days[0].date, levels: days.map(day => day.level).join(""), counts: days.map(day => day.count) };
}

async function deployment() {
  const deployments = await (await get(`${repo}/deployments?environment=Production&per_page=3`)).json();
  // A pending or failed release should not replace the last successful one.
  for (const { id, sha } of deployments) {
    const [status] = await (await get(`${repo}/deployments/${id}/statuses`)).json();
    if (status?.state === "success") return { sha, time: status.created_at };
  }
  return null;
}

module.exports = async function activity(req, res) {
  const [days, deploy] = await Promise.allSettled([calendar(), deployment()]);
  if (days.status === "rejected" && !deploy.value) return res.status(503).json({ error: "GitHub unavailable" });
  res.setHeader("Cache-Control", "public, max-age=300, s-maxage=1800, stale-while-revalidate=3600");
  res.json({ calendar: days.value, deployment: deploy.value });
};
