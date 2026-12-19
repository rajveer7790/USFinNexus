// Sources: SSA Publication 05-10031 (2027 and 2026 editions) and POMS GN 02402.002
// for the January third-of-month payment that crosses into December 2026.
export const socialDates = [["2026-12-31","2027-01-13","2027-01-20","2027-01-27"],
  ["2027-02-03","2027-02-10","2027-02-17","2027-02-24"],
  ["2027-03-03","2027-03-10","2027-03-17","2027-03-24"],
  ["2027-04-02","2027-04-14","2027-04-21","2027-04-28"],
  ["2027-05-03","2027-05-12","2027-05-19","2027-05-26"],
  ["2027-06-03","2027-06-09","2027-06-16","2027-06-23"],
  ["2027-07-02","2027-07-14","2027-07-21","2027-07-28"],
  ["2027-08-03","2027-08-11","2027-08-18","2027-08-25"],
  ["2027-09-03","2027-09-08","2027-09-15","2027-09-22"],
  ["2027-10-01","2027-10-13","2027-10-20","2027-10-27"],
  ["2027-11-03","2027-11-10","2027-11-17","2027-11-24"],
  ["2027-12-03","2027-12-08","2027-12-15","2027-12-22"]] as const;
export const ssiDates = [["2026-12-31","January 2027"],
  ["2027-02-01","February 2027"],
  ["2027-03-01","March 2027"],
  ["2027-04-01","April 2027"],
  ["2027-04-30","May 2027"],
  ["2027-06-01","June 2027"],
  ["2027-07-01","July 2027"],
  ["2027-07-30","August 2027"],
  ["2027-09-01","September 2027"],
  ["2027-10-01","October 2027"],
  ["2027-11-01","November 2027"],
  ["2027-12-01","December 2027"],
  ["2027-12-30","January 2028"]] as const;

export const calendars = [
  { file: 'ssi.ics', label: 'SSI only' },
  { file: 'social-security-third.ics', label: 'Social Security: usually paid on the 3rd' },
  { file: 'social-security-birthdays-1-10.ics', label: 'Worker birthday: 1st to 10th' },
  { file: 'social-security-birthdays-11-20.ics', label: 'Worker birthday: 11th to 20th' },
  { file: 'social-security-birthdays-21-31.ics', label: 'Worker birthday: 21st to 31st' },
  { file: 'ssi-and-social-security.ics', label: 'SSI + Social Security (both benefits)' },
] as const;

export function displayDate(value: string, format: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en-US', { ...format, timeZone: 'UTC' }).format(new Date(value));
}

export function buildCalendar(file: string) {
  const group = calendars.findIndex((calendar) => calendar.file === file);
  if (group === -1) return null;
  const events: { date: string; kind: string; title: string }[] = [];
  if (group === 0 || group === 5) {
    for (const [date, month] of ssiDates) events.push({ date, kind: 'ssi', title: 'SSI payment: ' + month + ' benefit' });
  }
  if (group > 0) {
    const column = group === 5 ? 0 : group - 1;
    for (const row of socialDates) events.push({
      date: row[column],
      kind: 'social-security',
      title: 'Social Security payment (scheduled)',
    });
  }
  events.sort((a, b) => a.date.localeCompare(b.date) || a.kind.localeCompare(b.kind));
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//USFinNexus//2027 Benefit Dates//EN', 'CALSCALE:GREGORIAN'];
  for (const { date, kind, title } of events) {
    const end = new Date(date);
    end.setUTCDate(end.getUTCDate() + 1);
    lines.push('BEGIN:VEVENT',
      'UID:' + kind + '-' + date + '@usfinnexus.com',
      'DTSTAMP:20261219T000000Z',
      'DTSTART;VALUE=DATE:' + date.replaceAll('-', ''),
      'DTEND;VALUE=DATE:' + end.toISOString().slice(0, 10).replaceAll('-', ''),
      'SUMMARY:' + title,
      'DESCRIPTION:Scheduled date only. Check the official SSA calendar.',
      'URL:https://www.ssa.gov/pubs/EN-05-10031-2027.pdf',
      'TRANSP:TRANSPARENT',
      'END:VEVENT');
  }
  return [...lines, 'END:VCALENDAR', ''].join('\r\n');
}
