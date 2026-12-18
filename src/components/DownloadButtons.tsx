'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { FileDown, Table2, Link2, Check } from 'lucide-react';
import { toast } from 'sonner';
import type { AmortizationRow, MortgageSummary } from '@/lib/formulas';
import { exportAmortizationCSV } from '@/lib/csvExporter';
import { buildShareUrl, copyToClipboard } from '@/lib/utils';

interface DownloadButtonsProps {
    summary: MortgageSummary | null;
    amortization: AmortizationRow[];
    formState?: Record<string, string | number | boolean>;
    calculatorName?: string;
    className?: string;
}

export default function DownloadButtons({
    summary,
    amortization,
    formState,
    calculatorName = 'Mortgage',
    className = '',
}: DownloadButtonsProps) {
    const [pdfLoading, setPdfLoading] = useState(false);
    const [copied, setCopied] = useState(false);
    const [showShareFallback, setShowShareFallback] = useState(false);
    const shareField = useRef<HTMLInputElement>(null);
    const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const shareFieldId = useId();
    const privacyNoteId = useId();

    useEffect(() => {
        if (showShareFallback) shareField.current?.focus({ preventScroll: false });
    }, [showShareFallback]);

    useEffect(() => () => {
        if (copyTimer.current !== null) clearTimeout(copyTimer.current);
    }, []);

    const handleCSV = () => {
        if (!amortization.length) {
            toast.error('Enter loan details first to generate the report.');
            return;
        }
        exportAmortizationCSV(amortization, `USFinNexus-${calculatorName}-Amortization.csv`);
        toast.success('CSV downloaded! Open in Excel or Google Sheets.');
    };

    const handlePDF = async () => {
        if (!summary) {
            toast.error('Enter loan details first to generate the PDF report.');
            return;
        }
        setPdfLoading(true);
        try {
            const { generateMortgagePDF } = await import('@/lib/pdfGenerator');
            await generateMortgagePDF(summary, amortization, calculatorName);
            toast.success('PDF report downloaded! Professional quality - totally free.');
        } catch (e) {
            console.error(e);
            toast.error('PDF generation failed. Try downloading CSV instead.');
        } finally {
            setPdfLoading(false);
        }
    };

    const handleShare = async () => {
        const url = formState ? buildShareUrl(formState) : window.location.href;
        const success = await copyToClipboard(url);
        if (success) {
            setShowShareFallback(false);
            setCopied(true);
            toast.success('Link copied.');
            if (copyTimer.current !== null) clearTimeout(copyTimer.current);
            copyTimer.current = setTimeout(() => setCopied(false), 3000);
        } else {
            setCopied(false);
            if (showShareFallback) shareField.current?.focus();
            setShowShareFallback(true);
        }
    };

    return (
        <div className={`flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 ${className}`}>
            {/* PDF Download */}
            <button
                onClick={handlePDF}
                disabled={pdfLoading || !summary}
                className="btn-green flex-1 min-w-0 sm:min-w-[160px] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none text-sm"
            >
                {pdfLoading ? (
                    <>
                        <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                        Generating...
                    </>
                ) : (
                    <>
                        <FileDown size={16} />
                        Download Full PDF Report
                    </>
                )}
            </button>

            {/* CSV Download */}
            <button
                onClick={handleCSV}
                disabled={!amortization.length}
                className="btn-outline flex-1 min-w-0 sm:min-w-[140px] disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
                <Table2 size={16} />
                Download CSV / Excel
            </button>

            {/* Share Link */}
            <button
                type="button"
                onClick={handleShare}
                aria-describedby={formState ? privacyNoteId : undefined}
                className="btn-outline flex-1 min-w-0 sm:min-w-[120px] text-sm"
            >
                {copied ? <Check size={16} style={{ color: '#00C853' }} /> : <Link2 size={16} />}
                {copied ? 'Copied!' : 'Copy Share Link'}
            </button>
            {formState && <p id={privacyNoteId} className="w-full text-xs" style={{ color: 'var(--color-text-muted)' }}>
                A scenario link includes the entered assumptions. Anyone with the link can open them.
            </p>}
            {showShareFallback && <div className="w-full min-w-0 space-y-2">
                <p role="status" className="text-sm">Automatic copying is unavailable. Copy the link below.</p>
                <label htmlFor={shareFieldId} className="block text-xs font-semibold">Share link</label>
                <input
                    ref={shareField}
                    id={shareFieldId}
                    type="text"
                    readOnly
                    value={formState ? buildShareUrl(formState) : window.location.href}
                    onFocus={e => e.currentTarget.select()}
                    className="input-field w-full min-w-0"
                />
            </div>}
        </div>
    );
}
