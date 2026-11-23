import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateInvoiceTotals, decimalToScaled, scaledToDecimal, jalaliYearFromIso, invoicePrefix} from '../server/invoice-math.js';

test('invoice math calculates line totals, discount and tax with fixed precision', () => {
  const result = calculateInvoiceTotals([
    {title:'ایمیل ایدی', quantity:'1', unit_price:'1800000'},
    {title:'ایمیل شخصی', quantity:'1', unit_price:'200000'},
    {title:'سرویس رفع تحریم', quantity:'20', unit_price:'17500'}
  ], 'amount', '100000', '10', '500000');
  assert.equal(result.subtotal, '2350000');
  assert.equal(result.discount_amount, '100000');
  assert.equal(result.tax_amount, '225000');
  assert.equal(result.total, '2475000');
  assert.equal(result.balance_due, '1975000');
});

test('invoice math supports percentage discount and rejects invalid values', () => {
  const result = calculateInvoiceTotals([{title:'x',quantity:'3',unit_price:'100'}], 'percent', '10', '0', '0');
  assert.equal(result.subtotal, '300');
  assert.equal(result.discount_amount, '30');
  assert.equal(result.total, '270');
  assert.throws(() => calculateInvoiceTotals([{title:'x',quantity:'1',unit_price:'10'}], 'percent', '101', '0', '0'));
  assert.throws(() => calculateInvoiceTotals([{title:'x',quantity:'1',unit_price:'10'}], 'amount', '11', '0', '0'));
  assert.throws(() => calculateInvoiceTotals([{title:'x',quantity:'1',unit_price:'10'}], 'amount', '0', '0', '11'));
});

test('invoice decimal math preserves four decimal places', () => {
  assert.equal(scaledToDecimal(decimalToScaled('1.2345')), '1.2345');
  assert.equal(scaledToDecimal(decimalToScaled('10.5')), '10.5');
  assert.throws(() => decimalToScaled('-1'));
  assert.throws(() => decimalToScaled('1.12345'));
});

test('invoice sequence uses the Persian calendar year and safe prefixes', () => {
  assert.equal(jalaliYearFromIso('2026-11-14'), 1405);
  assert.equal(invoicePrefix('فاکتور'), 'فاکتور');
  assert.throws(() => invoicePrefix('INV/2026'));
  assert.throws(() => jalaliYearFromIso('2026-02-30'));
});

test('the supplied sample invoice rows total exactly 2,350,000 with no tax or discount', () => {
  const result = calculateInvoiceTotals([
    {title:'ایمیل ایدی', quantity:'1', unit_price:'1800000'},
    {title:'ایمیل شخصی', quantity:'1', unit_price:'200000'},
    {title:'سرویس رفع تحریم', quantity:'20', unit_price:'17500'}
  ], 'amount', '0', '0', '0');
  assert.equal(result.subtotal, '2350000');
  assert.equal(result.discount_amount, '0');
  assert.equal(result.tax_amount, '0');
  assert.equal(result.total, '2350000');
});

test('invoice totals reject values outside PostgreSQL numeric bounds', () => {
  assert.throws(() => calculateInvoiceTotals([{title:'x',quantity:'9999999999',unit_price:'99999999999999'}], 'amount', '0', '0', '0'));
});
