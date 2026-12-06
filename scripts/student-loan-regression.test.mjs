import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimateStudentLoan } from '../src/app/calculators/student-loan/studentLoanEstimate.ts';

test('student loan worked example and term match the rendered guide', () => {
    const r = estimateStudentLoan(40000, 6, 10, 100);
    assert.equal(r.standardYears, 10);
    assert.equal(r.monthsSaved, 28);
    assert.equal(Math.round(r.interestSaved), 3303);
    assert.equal(estimateStudentLoan(35000, 5.5, 10, 0).standardYears, 10);
});

test('a 0% student loan returns a finite payment and no interest', () => {
    const r = estimateStudentLoan(12000, 0, 10, 100);
    assert.equal(r.baseMonthlyPayment, 100);
    assert.equal(r.standardYears, 10);
    assert.equal(r.accelYears, 5);
    assert.equal(r.interestSaved, 0);
});
