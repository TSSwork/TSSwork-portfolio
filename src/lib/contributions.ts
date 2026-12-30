// GitHub's public calendar includes only the activity visible to a signed-out visitor.
export function parseCalendar(html: string) {
  const counts = new Map<string, number>();
  for (const [, id, value] of html.matchAll(/<tool-tip\b[^>]*for="(contribution-day-component-[^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /g)) {
    counts.set(id, value === 'No' ? 0 : Number(value.replaceAll(',', '')));
  }
  const days = Array.from(html.matchAll(/<td\b[^>]+data-date="(\d{4}-\d\d-\d\d)"[^>]+id="(contribution-day-component-[^"]+)"/g),
    ([, date, id]) => ({ date, count: counts.get(id) })).sort((a, b) => a.date.localeCompare(b.date));
  const total = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?/);
  const start = Date.parse(days[0]?.date);
  const values = days.map(({ date, count }, i) => {
    if (Date.parse(date) !== start + i * 86400000 || count === undefined) throw Error('Incomplete GitHub calendar');
    return count;
  });
  if (days.length < 365 || days.length > 372 || !total ||
      values.reduce((a, b) => a + b, 0) !== Number(total[1].replaceAll(',', ''))) {
    throw Error('Unexpected GitHub calendar');
  }
  return { start: days[0].date, values };
}

export async function getCalendar() {
  const response = await fetch('https://github.com/users/TSSwork/contributions', {
    headers: { 'Accept-Language': 'en', 'User-Agent': 'TSSwork-portfolio' },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw Error('GitHub returned ' + response.status);
  return parseCalendar(await response.text());
}
