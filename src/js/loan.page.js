import { requireAuth, logout, currentUser, toast } from './auth.js';
import { monthlyPayment, buildSchedule, formatCurrency, formatDate, TERM_MONTHS } from './loan.js';

requireAuth();

const user = currentUser();
document.getElementById('user-info').textContent = user ? `${user.firstName} ${user.lastName}` : '';
document.getElementById('logout-btn').addEventListener('click', logout);

const form = document.getElementById('loan-form');
const results = document.getElementById('results');
const summary = document.getElementById('summary');
const tbody = document.getElementById('schedule-body');

function setError(id, msg) {
    document.getElementById(`err-${id}`).textContent = msg || '';
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    results.style.display = 'none';
    tbody.innerHTML = '';

    const amount = Number(form.amount.value);
    const rate = Number(form.rate.value);

    let ok = true;
    if (!amount || amount < 100000 || amount > 1000000) { setError('amount', 'Enter an amount between 100,000 and 1,000,000'); ok = false; } else setError('amount');
    if (!rate || rate < 0.1 || rate > 30) { setError('rate', 'Enter a rate between 0.1 and 30.0'); ok = false; } else setError('rate');
    if (!ok) return;

    const t0 = performance.now();
    const payment = monthlyPayment(amount, rate);
    const rows = buildSchedule(amount, rate);
    const totalPaid = rows.reduce((s, r) => s + r.payment, 0);
    const totalInterest = rows.reduce((s, r) => s + r.interest, 0);

    summary.innerHTML = `
        <div>Monthly Payment<strong>${formatCurrency(payment)}</strong></div>
        <div>Term<strong>${TERM_MONTHS} months</strong></div>
        <div>Total Paid<strong>${formatCurrency(totalPaid)}</strong></div>
        <div>Total Interest<strong>${formatCurrency(totalInterest)}</strong></div>
    `;

    const frag = document.createDocumentFragment();
    rows.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${r.month}</td>
            <td>${formatDate(r.date)}</td>
            <td>${formatCurrency(r.payment)}</td>
            <td>${formatCurrency(r.principal)}</td>
            <td>${formatCurrency(r.interest)}</td>
            <td>${formatCurrency(r.balance)}</td>
        `;
        frag.appendChild(tr);
    });
    tbody.appendChild(frag);

    results.style.display = 'block';
    const elapsed = performance.now() - t0;
    toast(`Schedule generated in ${elapsed.toFixed(0)} ms`, 'success');
});