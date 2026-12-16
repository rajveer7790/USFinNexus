import Link from 'next/link';

const TYPES = [
    { href: '/calculators/mortgage-calculator', label: 'Conventional', note: 'PMI under 20% down', current: true },
    { href: '/calculators/fha', label: 'FHA', note: '3.5% down, upfront + annual MIP' },
    { href: '/calculators/va', label: 'VA', note: 'No down payment, funding fee' },
    { href: '/calculators/fha-va-usda', label: 'USDA', note: 'Rural, guarantee fee' },
    { href: '/calculators/affordability', label: 'How much can I afford?', note: 'Price from your income' },
];

export default function LoanTypeTabs() {
    return (
        <nav aria-label="Choose a mortgage calculator by loan type" className="mx-auto mb-4 max-w-7xl">
            <p className="mb-2 text-sm font-semibold text-slate-700">Pick your loan type. Each calculator uses that program’s insurance and fee rules.</p>
            <ul className="flex snap-x gap-2 overflow-x-auto pb-2 sm:grid sm:grid-cols-5 sm:overflow-visible">
                {TYPES.map(t => (
                    <li key={t.href} className="min-w-[9.5rem] snap-start sm:min-w-0">
                        <Link href={t.href} aria-current={t.current ? 'page' : undefined}
                            className={`block h-full rounded-xl border px-3 py-2.5 transition hover:-translate-y-0.5 hover:shadow-sm motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${t.current ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200 bg-white text-slate-900 hover:border-blue-400'}`}>
                            <span className="block text-sm font-bold">{t.label}</span>
                            <span className={`block text-xs ${t.current ? 'text-blue-100' : 'text-slate-600'}`}>{t.note}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
