import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/new-york-home-care-aide-minimum-wage-2027';
const url = `https://usfinnexus.com${path}`;
const title = 'New York Home Care Aide Minimum Wage 2027';
const description = 'New York home care aides have new $20 and $19 hourly minimums in 2027. Compare gross pay and check a pay stub that spans December and January.';
const image = '/images/new-york-home-care-aide-minimum-wage-2027.webp';
const alt = 'Home care worker in blue scrubs checking a paper record at a kitchen table';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: {
    type: 'article', title, description, url, publishedTime: '2027-01-02', modifiedTime: '2027-01-02',
    images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const rates = { downstate: { before: 1965, current: 2000 }, restOfState: { before: 1865, current: 1900 } };
const shifts = [20, 30, 40];
const change = rates.downstate.current - rates.downstate.before;
const dollars = (cents: number) => (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

const faqs: [string, string][] = [
  ['What is the New York home care aide minimum wage in 2027?', 'As of January 1, covered home care aides must earn at least $20 an hour for work in New York City, Nassau, Suffolk or Westchester County, and $19 an hour for work in the rest of New York State.'],
  ['Did the New York general minimum wage also rise in January 2027?', 'No. The January 1 general minimum stayed $17 in New York City, Long Island and Westchester and $16 in the rest of the state. The home care aide schedule increased separately.'],
  ['Does the new rate apply to December hours paid in January?', 'The January 1 change applies to covered work performed on or after January 1. If one pay period includes both December and January hours, separate them by work date when checking the rate. The deposit date does not tell you which hours earned the new rate.'],
  ['How much more does a 40-hour home care aide make?', 'For a worker paid the minimum in both years, the 35-cent increase adds $14 in gross pay for 40 straight-time hours. That is $28 for two such weeks fully under the new rate, before taxes and deductions.'],
  ['What if I already earn more than the new minimum?', 'The new floor does not itself require an extra 35 cents for a worker whose rate already meets or exceeds it. An employment agreement or another applicable pay rule may provide a higher rate.'],
  ['What if my pay stub shows a lower rate?', 'Check the work dates, work locations, paid hours and the base rate before comparing the total. Ask payroll for its breakdown. If the discrepancy remains, the New York Department of Labor accepts labor standards complaints, including claims about minimum wage and missing pay statements.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2027-01-02" modified="2027-01-02" image={image} alt={alt} faqs={faqs}
      answer={<>Starting January 1, 2027, covered New York home care aides earn at least <strong>$20 an hour</strong> for work in New York City, Long Island or Westchester County, and <strong>$19 an hour</strong> elsewhere in the state. Both floors rose by 35 cents. If your first January check includes December shifts, split the hours by work date before comparing the rates.</>}
    >
      <h2>What changed on January 1?</h2>
      <p>The <a href="https://dol.ny.gov/minimum-wage-home-care-aides-fare-grant">New York Department of Labor’s home care wage notice</a> sets the rates for covered work performed from January 1, 2027. <a href="https://www.nysenate.gov/legislation/laws/PBH/3614-F">Public Health Law § 3614-f</a> shows that the 2026 floors were $19.65 in the higher-rate region and $18.65 elsewhere. The department’s <a href="https://dol.ny.gov/minimum-wage">general minimum wage notice</a> shows no January increase to its $17 and $16 rates. A condition in the general wage law paused the automatic increase. The home care schedule adjusts separately, with a cap of $3 above the general floor.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption>New York hourly wage floors in U.S. dollars, effective January 1, 2027</caption>
          <thead><tr><th scope="col">Location of the work</th><th scope="col">2026 home care aide</th><th scope="col">2027 home care aide</th><th scope="col">2027 general minimum</th></tr></thead>
          <tbody>
            <tr><th scope="row">NYC, Nassau, Suffolk and Westchester</th><td>$19.65</td><td>$20.00</td><td>$17.00</td></tr>
            <tr><th scope="row">All other New York counties</th><td>$18.65</td><td>$19.00</td><td>$16.00</td></tr>
          </tbody>
        </table>
      </div>
      <p>The $3 difference compares two wage schedules in 2027. A worker moving from last year’s home care minimum to this year’s minimum sees a 35-cent hourly increase. If you already earned $20.50 at a covered New York City assignment, for example, the $20 floor alone would leave that rate above the minimum. Keep following any higher rate your employment terms require.</p>

      <h2>Which shifts use the home care rate?</h2>
      <p>Start with what you do and where you did it. The labor department describes covered aides as workers whose main job is helping someone with daily activities at home. The definition in <a href="https://www.nysenate.gov/legislation/laws/PBH/3614-C">Public Health Law § 3614-c</a> includes roles such as home health aides, personal care aides and personal assistants, subject to the statutory definition. A job title on a schedule may give you a clue. If the job combines roles or settings, ask the state labor department whether the work falls within this schedule.</p>
      <p>For an aide who lives in one county and works in another, the location of the assignment is what matters for the published wage zones. If you work in more than one zone, save the location and hours for each shift. For example, a week that includes both Westchester and a county outside the higher-rate region needs an assignment-by-assignment check. Ask payroll to identify the rates and hours used for each location, including how it handled any travel time.</p>

      <h2>How the increase shows up in gross pay</h2>
      <p>Multiply paid straight-time hours by the applicable rate. The three schedules below hold the hours constant in both years and assume the aide earns exactly the legal minimum. They exclude overtime, wage-parity supplements, allowances and other pay. These are gross wages in U.S. dollars for one week before deductions.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption>Weekly gross base pay at the home care minimum, using the January 1 rate change</caption>
          <thead><tr><th scope="col">Paid hours per week</th><th scope="col">Higher-rate region in 2026 → 2027</th><th scope="col">Rest of the state in 2026 → 2027</th><th scope="col">Gross increase</th></tr></thead>
          <tbody>{shifts.map(hours => (
            <tr key={hours}><th scope="row">{hours}</th><td>{dollars(hours * rates.downstate.before)} → {dollars(hours * rates.downstate.current)}</td><td>{dollars(hours * rates.restOfState.before)} → {dollars(hours * rates.restOfState.current)}</td><td>{dollars(hours * change)}</td></tr>
          ))}</tbody>
        </table>
      </div>
      <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
        <figcaption className="font-semibold">Weekly gross raise at the new minimum</figcaption>
        <div className="mt-3 space-y-3" aria-hidden="true">
          {shifts.map(hours => (
            <div key={hours}>
              <div className="flex justify-between text-sm"><span>{hours} hours</span><span>{dollars(hours * change)}</span></div>
              <div className="mt-1 h-3 rounded bg-slate-100">
                <div className="h-full rounded bg-blue-700" style={{ width: `${hours * change / 15}%` }} />
              </div>
            </div>
          ))}
          <p className="text-xs">Scale: $0 to $15 per week</p>
        </div>
        <p className="mt-3 text-sm">Twenty hours adds $7.00 a week, 30 hours adds $10.50, and 40 hours adds $14.00. The chart uses the 35-cent change in the statutory and NYSDOL rates effective January 1, 2027.</p>
      </figure>
      <p>Your deposit can change by a different amount. For a rough take-home estimate, use the <Link href="/calculators/paycheck">New York take-home paycheck calculator</Link> by selecting New York and entering your current gross wages and pay frequency. Check any deduction that the calculator may not capture against your stub. If your hours vary, estimate a typical check and a shorter one before committing the extra money to a recurring bill. The <Link href="/blog/save-per-paycheck-for-annual-bills">guide to setting money aside per paycheck for annual bills</Link> can help you use the estimate in your budget.</p>

      <h2>Check the first pay period that spans New Year’s Day</h2>
      <h3>Use your shift dates and pay period</h3>
      <p>Say an aide works 40 paid straight-time hours in December and 40 in January at a New York City assignment, all at the applicable minimum. The first group earns 40 × $19.65, or $786. The second earns 40 × $20, or $800. The base gross pay is $1,586 for those 80 hours. Two 40-hour weeks fully under the January rate would instead total $1,600. The amounts assume two separate workweeks and exclude other compensation and deductions.</p>
      <p>Start with the pay period dates near the top of the stub. Compare the recorded hours with your timesheet. If a line blends a pay period with two rate periods, ask payroll for the hours and rate behind the total. For a shift that crossed midnight or a week with overtime, show payroll the shift times and ask it to explain its calculation. The straight-time table above is a starting point for reviewing the base wages.</p>

      <h3>Read wage parity and overtime lines separately</h3>
      <p><a href="https://dol.ny.gov/home-health-care-aides-and-wage-parity">New York’s wage-parity guidance</a> addresses certain Medicaid-reimbursed home care in New York City, Nassau, Suffolk and Westchester. The guidance describes supplemental benefits and requires the wage statement to list each wage-parity supplemental benefit provided and its hourly rate. An aide may see wage and benefit entries on the same pay statement. Ask payroll to tell you which entry is the base wage and which entries satisfy any applicable wage-parity obligations.</p>
      <p>Complex shifts raise separate questions about payable hours and overtime. A long assignment can involve time between clients, a live-in arrangement or time spent on duty while a client sleeps. The <a href="https://www.dol.gov/agencies/whd/direct-care/faq">U.S. Department of Labor’s home care guidance</a> explains why the answer can depend on who employs you and how you spend the time. If you think a shift was undercounted, ask about the hours first. A correct hourly rate cannot make up for missing payable time.</p>

      <h2>What to do if the base pay still looks low</h2>
      <ol className="list-decimal pl-5">
        <li><strong>Keep your own records.</strong> Save pay stubs, work dates, hours, assignment locations and any pay-rate notice. Use only the details needed to establish the work location. Keep client medical information out of a pay inquiry.</li>
        <li><strong>Request the breakdown in writing.</strong> Identify the pay period and the shifts you have questions about. Ask payroll to reconcile the rate and hours, separate any wage-parity entries, and tell you when an adjustment will appear if it finds an error.</li>
        <li><strong>Raise an unresolved issue with New York labor officials.</strong> The state’s <a href="https://dol.ny.gov/filing-labor-standards-complaint-fare-grant">labor standards complaint page</a> provides Form LS223 and filing instructions. Complaints can cover unpaid wages, wage supplements, overtime, minimum-wage violations or missing pay statements. Keep a copy of anything you send.</li>
      </ol>
    </ReviewedGuide>
  );
}
