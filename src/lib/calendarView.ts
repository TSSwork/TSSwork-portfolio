export const levels = [0, 1, 5, 10, 20];

export function calendarView({ start, values }: { start: string; values: number[] }) {
  const first = Date.parse(start);
  if (!/^\d{4}-\d\d-\d\d$/.test(start) || !Number.isFinite(first) ||
      new Date(first).toISOString().slice(0, 10) !== start ||
      !Array.isArray(values) || values.length < 365 || values.length > 372 ||
      values.some(n => !Number.isSafeInteger(n) || n < 0)) throw Error('Invalid calendar');

  const offset = new Date(first).getUTCDay();
  const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', dateStyle: 'medium' });
  const month = new Intl.DateTimeFormat('en', { timeZone: 'UTC', month: 'short' });
  const months: { col: number; name: string }[] = [];
  const days = values.map((count, i) => {
    const date = new Date(first + i * 86400000);
    if (date.getUTCDate() === 1 && i < values.length - 14) {
      months.push({ col: Math.floor((offset + i) / 7) + 1, name: month.format(date) });
    }
    return {
      level: levels.filter(n => n <= count).length - 1,
      title: `${format.format(date)} · ${count} contribution${count === 1 ? '' : 's'}`,
    };
  });
  const end = first + (values.length - 1) * 86400000;
  return {
    days, months, end, offset, weeks: Math.ceil((offset + values.length) / 7),
    range: format.format(first) + ' to ' + format.format(end),
    label: 'Daily contributions on GitHub. Busiest day: ' + days[values.indexOf(Math.max(...values))].title,
    total: values.reduce((sum, n) => sum + n, 0).toLocaleString('en-US'),
    active: values.filter(Boolean).length,
  };
}
