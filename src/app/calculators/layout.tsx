import type { ReactNode } from 'react';
import './calculator-accessibility.css';
import GuideSpotlight from '@/components/GuideSpotlight';
import { spotlightTitles } from '@/lib/index-spotlight-titles';

export default function CalculatorsLayout({ children }: { children: ReactNode }) {
    return <div className="fn-calculator-scope">{children}<div className="px-4 pb-10"><GuideSpotlight titles={spotlightTitles()} /></div></div>;
}
