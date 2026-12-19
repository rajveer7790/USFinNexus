import { buildCalendar, calendars } from '@/lib/social-security-2027-calendar';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return calendars.map(({file}) => ({ file }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const calendar = buildCalendar(file);
  if (calendar === null) return new Response(null, { status: 404 });
  return new Response(calendar, {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': `attachment; filename="2027-${file}"` },
  });
}
