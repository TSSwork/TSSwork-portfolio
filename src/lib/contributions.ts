// GitHub's public calendar includes only the activity visible to a signed-out visitor.
export function parseCalendar(html: string) {
  const counts = new Map<string, number>();
  for (const [, id, value] of html.matchAll(/<tool-tip\b[^>]*for="(contribution-day-component-[^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /g)) {
    counts.set(id, value === 'No' ? 0 : Number(value.replaceAll(',', '')));
  }
  const days = Array.from(html.matchAll(/<td\b[^>]+data-date="(\d{4}-\d\d-\d\d)"[^>]+id="(contribution-day-component-[^"]+)"/g),
    ([, date, id]) => ({ date, count: counts.get(id) })).sort((a, b) => a.date.localeCompare(b.date));
  const total = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?/);
  return validateDays(days, Number(total?.[1].replaceAll(',', '')));
}

function validateDays(days: { date: string; count?: number }[], total: number) {
  const start = Date.parse(days[0]?.date);
  const values = days.map(({ date, count }, i) => {
    if (Date.parse(date) !== start + i * 86400000 || count === undefined || !Number.isSafeInteger(count) || count < 0) throw Error('Incomplete GitHub calendar');
    return count;
  });
  if (days.length < 365 || days.length > 372 ||
      values.reduce((a, b) => a + b, 0) !== total) {
    throw Error('Unexpected GitHub calendar');
  }
  return { start: days[0].date, values };
}

// The optional personal token is supplied only to the scheduled job.
export async function getCalendar(token?: string) {
  if (token) {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({ query: `query {
        viewer {
          login
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks { contributionDays { date contributionCount } }
            }
          }
        }
      }` }),
    });
    if (!response.ok) throw Error('GitHub GraphQL returned ' + response.status);
    const result = await response.json();
    const viewer = result.data?.viewer;
    if (result.errors?.length || viewer?.login?.toLowerCase() !== 'tsswork') {
      throw Error('Check that the calendar token belongs to TSSwork and has read:user scope.');
    }
    const calendar = viewer.contributionsCollection.contributionCalendar;
    const days = calendar.weeks.flatMap((week: { contributionDays: { date: string; contributionCount: number }[] }) =>
      week.contributionDays.map(day => ({ date: day.date, count: day.contributionCount })));
    return validateDays(days, calendar.totalContributions);
  }

  const response = await fetch('https://github.com/users/TSSwork/contributions', {
    headers: { 'Accept-Language': 'en', 'User-Agent': 'TSSwork-portfolio' },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw Error('GitHub returned ' + response.status);
  return parseCalendar(await response.text());
}
