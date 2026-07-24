export const TERM_MONTHS = 60;

export function monthlyPayment(principal, annualRatePct) {
    const r = annualRatePct / 100 / 12;
    const n = TERM_MONTHS;
    if (r === 0) return principal / n;
    return principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

export function buildSchedule(principal, annualRatePct, startDate = new Date()) {
    const payment = monthlyPayment(principal, annualRatePct);
    const r = annualRatePct / 100 / 12;
    const rows = [];
    let balance = principal;

    for (let month = 1; month <= TERM_MONTHS; month++) {
        const interest = balance * r;
        let principalPart = payment - interest;
        if (month === TERM_MONTHS) principalPart = balance;
        balance = Math.max(0, balance - principalPart);
        const date = new Date(startDate.getFullYear(), startDate.getMonth() + month, 1);
        rows.push({
            month,
            date,
            payment: month === TERM_MONTHS ? (principalPart + interest) : payment,
            principal: principalPart,
            interest,
            balance
        });
    }
    return rows;
}

export function formatCurrency(n) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(n);
}

export function formatDate(d) {
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}