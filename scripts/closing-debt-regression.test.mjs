import test from 'node:test';
import assert from 'node:assert/strict';
import { calcClosingCosts, calcDebtPayoff, calcHELOC } from '../src/lib/formulas.ts';

test('closing funds reconcile after seller or lender credits and deposit', () => {
 const args = { homePrice: 400000, loanAmount: 320000, state: 'CA', loanType: 'conventional', isNewConstruction: false };
 const before = calcClosingCosts(args);
 const after = calcClosingCosts({ ...args, quote: {credits: 2000, deposit: 5000} });
 assert.equal(before.buyerTotal, after.buyerTotal);
 assert.equal(after.cashToClose, 80000 + after.buyerTotal - 7000);
 assert.equal(before.cashToClose - after.cashToClose, 7000);
});
test('HELOC modeled draw is limited by CLTV and cannot be negative', () => {
 const args = {homeValue:500000,mortgageBalance:300000,creditLimitPercent:80,drawAmount:180000,drawPeriodYears:10,repaymentPeriodYears:20,drawRate:9,repaymentRate:10};
 const limited=calcHELOC(args);
 assert.equal(limited.maxCreditLine,100000);
 assert.equal(limited.modeledDraw,100000);
 assert.equal(limited.drawMonthlyPayment,750);
 assert.equal(calcHELOC({...args,mortgageBalance:450000}).modeledDraw,0);
});
test('debt payoff lower bounds and 50-year cap report partial results', () => {
 const d={name:'Balance',balance:1000,rate:-1200,minPayment:100};
 const floor=calcDebtPayoff({debts:[d],extraMonthly:-50},'avalanche');
 assert.equal(floor.totalMonths,10);
 assert.equal(floor.totalPaid,1000);
 assert.equal(floor.totalInterest,0);
 const unpaid=calcDebtPayoff({debts:[{...d,rate:24,minPayment:20}],extraMonthly:0},'snowball');
 assert.equal(unpaid.totalMonths,600);
 assert.equal(unpaid.remainingBalance,1000);
 assert.equal(unpaid.totalInterest,12000);
});
