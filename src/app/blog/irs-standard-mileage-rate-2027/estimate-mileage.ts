// Inputs: hundredths of a mile and cents of eligible expenses.
// One hundredth of a mile at $0.765 equals 765 thousandths of a cent.
export function estimateMileage2027(miles: number, parking: number, tolls: number) {
    const rawMileage = miles * 765;
    const cents = (milliCents: number) => Math.floor((milliCents + 500) / 1000);
    return { mileage: cents(rawMileage), total: cents(rawMileage + (parking + tolls) * 1000) };
}
