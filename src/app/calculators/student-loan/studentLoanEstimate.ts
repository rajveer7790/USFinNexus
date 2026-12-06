export function estimateStudentLoan(balance: number, rate: number, years: number, extra: number) {
    const monthlyRate = rate / 100 / 12;
    const totalMonths = Math.max(1, Math.min(600, Math.round(years * 12)));

    // Base payment calculation (standard amortization)
    const baseMonthlyPayment = monthlyRate === 0 ? balance / totalMonths : (balance * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -totalMonths));

    // Create amort schedules
    let standardBalance = balance;
    let accelBalance = balance;

    let standardInterest = 0;
    let accelInterest = 0;

    let standardMonths = 0;
    let accelMonths = 0;

    const data = [];
    data.push({ month: 0, year: 0, standardBalance: Math.round(standardBalance), accelBalance: Math.round(accelBalance) });

    for (let m = 1; m <= totalMonths; m++) {
        // Standard path
        if (standardBalance > 0) {
            const interestThisMonth = standardBalance * monthlyRate;
            const principalThisMonth = baseMonthlyPayment - interestThisMonth;
            standardInterest += interestThisMonth;
            standardBalance -= principalThisMonth;
            standardMonths++;
            if (standardBalance < 0.000001) standardBalance = 0;
        }

        // Accelerated path
        if (accelBalance > 0) {
            const interestThisMonth = accelBalance * monthlyRate;
            const totalPayment = baseMonthlyPayment + extra;
            const principalThisMonth = totalPayment - interestThisMonth;
            accelInterest += interestThisMonth;
            accelBalance -= principalThisMonth;
            accelMonths++;
            if (accelBalance < 0.000001) accelBalance = 0;
        }

        if (m % 12 === 0 || (standardBalance === 0 && accelBalance === 0)) {
            data.push({
                month: m,
                year: parseFloat((m / 12).toFixed(1)),
                standardBalance: Math.max(0, Math.round(standardBalance)),
                accelBalance: Math.max(0, Math.round(accelBalance))
            });
        }

        if (standardBalance === 0 && accelBalance === 0) break;
    }

    return {
        baseMonthlyPayment,
        standardInterest,
        accelInterest,
        interestSaved: standardInterest - accelInterest,
        monthsSaved: standardMonths - accelMonths,
        standardYears: standardMonths / 12,
        accelYears: accelMonths / 12,
        chartData: data
    };
}
