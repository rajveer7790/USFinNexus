import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import RetirementSeoContent from './RetirementSeoContent';
import CalculatorFAQ from '@/components/CalculatorFAQ';

import RetirementClient from './RetirementClient';

export const dynamic = 'force-static';
export const revalidate = 86400;

const pageTitle = 'Retirement Calculator 2027: Am I On Track? Free Tool';
const pageDescription = 'Free retirement calculator: project your savings, see the target you need after Social Security and how much more to save each month, in today’s dollars.';

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: 'https://usfinnexus.com/calculators/retirement' },
    openGraph: {
        type: 'website',
        title: pageTitle,
        description: pageDescription,
        url: 'https://usfinnexus.com/calculators/retirement',
        images: [{
            url: 'https://usfinnexus.com/images/retirement-savings-lost-and-found.webp',
            width: 1200,
            height: 630,
            alt: 'Person reviewing a retirement savings projection beside a laptop',
        }],
    },
    twitter: {
        card: 'summary_large_image',
        title: pageTitle,
        description: pageDescription,
        images: ['https://usfinnexus.com/images/retirement-savings-lost-and-found.webp'],
    },
};

const RETIREMENT_FAQS = [
    {
        question: 'How much do I need to retire?',
        answer: 'Start with annual retirement spending, subtract reliable income you expect from Social Security or a pension on the same tax and dollar basis, and estimate how much savings must cover. As a rough 4% starting-withdrawal illustration, multiply that portfolio-funded amount by 25. The result is a planning reference, not a guarantee, and a longer retirement may need a more cautious assumption.',
    },
    {
        question: 'How much savings could support $100,000 a year in retirement at age 55?',
        answer: 'If $100,000 is the annual amount you need to withdraw from savings, a rough 4% benchmark is $2.5 million because $100,000 divided by 0.04 equals $2.5 million. If $100,000 is total spending and other income covers part of it, estimate the remaining portfolio-funded gap instead. Retiring at 55 can mean a longer withdrawal period, and health coverage, taxes, account access, returns and spending changes also matter.',
    },
    {
        question: 'Does this calculator tell me whether I have enough?',
        answer: 'It gives a first check. Enter your yearly retirement spending and monthly Social Security, and it sets a savings target of the spending not covered by Social Security divided by 4%, shows what percent of that target your projected balance reaches, and the extra monthly saving that would close a gap. It leaves out taxes, pensions and health costs, so treat the result as a starting point.',
    },
    {
        question: 'Does the calculator include withdrawals after I retire?',
        answer: 'The chart illustrates withdrawals equal to 4% of the projected retirement balance each year after your selected retirement age. It continues the return and inflation assumptions you entered, but does not model personal spending, taxes, Social Security or pension income. The 4% illustration is not a guarantee that savings will last.',
    },
    {
        question: 'Are the projected balances shown in today’s dollars?',
        answer: 'Yes. The calculator converts the nominal annual return and inflation inputs to a real return, then expresses balances in today’s purchasing power. Monthly contributions stay constant in real dollars, which means their future nominal amount would rise with inflation. Enter a nominal return and inflation assumption rather than subtracting inflation yourself.',
    },
    {
        question: 'What are the 2027 401(k) contribution limits?',
        answer: 'For 2027, the IRS employee deferral limit is $25,500 for most participants. The general age-50 catch-up is $8,500, for a total of $34,000 when the plan permits it. Eligible participants ages 60 through 63 may have an $11,750 higher catch-up, for a total of $37,250. Plan terms and IRS rules determine what an individual can contribute.',
    },
    {
        question: 'Is the 4% rule a guarantee that savings will last 30 years?',
        answer: 'No. The 4% rule is a historical planning reference, not a guaranteed safe withdrawal rate. Actual results depend on market returns and their timing, fees, taxes, investment mix, spending flexibility and retirement length. Use it as one comparison and test other assumptions before making a decision.',
    },
];

export default function RetirementPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Free Retirement Savings Calculator"
                description="Project retirement savings in today’s dollars and check them against a target based on your spending and Social Security."
                url="https://usfinnexus.com/calculators/retirement"
                dateModified="2027-01-02"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#tools' }, { name: 'Retirement Planner', item: '/calculators/retirement' }]} />
            <RetirementClient />
            <section className="prose prose-slate mx-auto my-8 max-w-4xl px-4">
                <h2>What does this retirement savings calculator estimate?</h2>
                <p>It projects how your current retirement balance and monthly contributions may grow by the age you choose, in today’s purchasing power, then checks that balance against a target built from your yearly spending and Social Security. For example, $60,000 of spending minus $26,040 a year of Social Security ($2,170 a month, the SSA’s estimated 2027 average for retired workers) leaves $33,960 for savings to cover, which at a 4% withdrawal is a target of $849,000. Compare the projection with your expected spending and other retirement income using the <a href="https://www.investor.gov/financial-tools-calculators/financial-tools/ballpark-etimate">Investor.gov Ballpark E$timate worksheet</a>.</p>
            </section>
            <RetirementSeoContent />
            <CalculatorFAQ faqs={RETIREMENT_FAQS} title="Retirement Planning — Frequently Asked Questions" />
            <ContextualInternalLinks currentSlug="retirement" showBlogs showCalculators />
            <CalculatorBenchmarks slug="retirement" />
        </div>
    );
}
