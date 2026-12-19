const MAX = 1_000_000;
export function parseHundredths(text: string, optional = false): number | null {
    const input = text.trim();
    if (input === '') return optional ? 0 : null;
    if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(input)) return null;
    const value = Number(input);
    return value <= MAX ? Math.round(value * 100) : null;
}

// Miles are in hundredths; each product is expressed in thousandths of a cent.
export function estimateMileage2026(first: number, second: number, parking: number, tolls: number) {
    const a = first * 725;
    const b = second * 760;
    const cents = (milliCents: number) => Math.floor((milliCents + 500) / 1000);
    return { first: cents(a), second: cents(b), mileage: cents(a + b), total: cents(a + b + (parking + tolls) * 1000) };
}
