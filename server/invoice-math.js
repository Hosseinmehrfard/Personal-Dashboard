const SCALE = 10000n;
const MAX_SCALED = 10n ** 22n - 1n;

export function decimalToScaled(value, field = 'مقدار', {allowZero = true, maxWholeDigits = 14} = {}) {
  const input = typeof value === 'number' || typeof value === 'string' ? String(value).trim() : '';
  const pattern = new RegExp(`^\\d{1,${maxWholeDigits}}(?:\\.\\d{1,4})?$`);
  if (!pattern.test(input)) throw new Error(`${field} باید عدد مثبت با حداکثر چهار رقم اعشار باشد`);
  const [whole, fraction = ''] = input.split('.');
  const scaled = BigInt(whole) * SCALE + BigInt(fraction.padEnd(4, '0'));
  if (!allowZero && scaled <= 0n) throw new Error(`${field} باید بزرگ‌تر از صفر باشد`);
  return scaled;
}

export function scaledToDecimal(value) {
  const n = typeof value === 'bigint' ? value : BigInt(value);
  const whole = n / SCALE;
  const fraction = String(n % SCALE).padStart(4, '0').replace(/0+$/, '');
  return fraction ? `${whole}.${fraction}` : String(whole);
}

function roundDiv(numerator, denominator) {
  return (numerator + denominator / 2n) / denominator;
}

export function calculateInvoiceTotals(items, discountType = 'amount', discountValue = '0', taxPercent = '0', paidAmount = '0') {
  if (!Array.isArray(items) || items.length < 1 || items.length > 100) throw new Error('فاکتور باید حداقل یک و حداکثر ۱۰۰ ردیف داشته باشد');
  if (!['amount', 'percent'].includes(discountType)) throw new Error('نوع تخفیف نامعتبر است');
  const normalizedItems = items.map((item, index) => {
    const quantity = decimalToScaled(item.quantity, `تعداد ردیف ${index + 1}`, {allowZero: false, maxWholeDigits: 10});
    const unitPrice = decimalToScaled(item.unit_price, `قیمت ردیف ${index + 1}`);
    const lineTotal = roundDiv(quantity * unitPrice, SCALE);
    if (lineTotal > MAX_SCALED) throw new Error('مبلغ یکی از ردیف‌ها از محدوده مجاز بیشتر است');
    return {...item, quantity: scaledToDecimal(quantity), unit_price: scaledToDecimal(unitPrice), line_total: scaledToDecimal(lineTotal), _line: lineTotal};
  });
  const subtotal = normalizedItems.reduce((sum, item) => sum + item._line, 0n);
  if (subtotal > MAX_SCALED) throw new Error('جمع فاکتور از محدوده مجاز بیشتر است');
  const discount = decimalToScaled(discountValue, 'مقدار تخفیف');
  const tax = decimalToScaled(taxPercent, 'درصد مالیات');
  if (tax > 100n * SCALE) throw new Error('درصد مالیات نمی‌تواند بیشتر از ۱۰۰ باشد');
  let discountAmount = discountType === 'percent' ? roundDiv(subtotal * discount, 100n * SCALE) : discount;
  if (discountType === 'percent' && discount > 100n * SCALE) throw new Error('درصد تخفیف نمی‌تواند بیشتر از ۱۰۰ باشد');
  if (discountAmount > subtotal) throw new Error('مبلغ تخفیف نمی‌تواند از جمع کل بیشتر باشد');
  const taxable = subtotal - discountAmount;
  const taxAmount = roundDiv(taxable * tax, 100n * SCALE);
  const total = taxable + taxAmount;
  if (total > MAX_SCALED) throw new Error('مبلغ نهایی از محدوده مجاز بیشتر است');
  const paid = decimalToScaled(paidAmount, 'مبلغ پرداخت‌شده');
  if (paid > total) throw new Error('مبلغ پرداخت‌شده نمی‌تواند از مبلغ نهایی بیشتر باشد');
  return {
    items: normalizedItems.map(({_line, ...item}) => item),
    subtotal: scaledToDecimal(subtotal),
    discount_amount: scaledToDecimal(discountAmount),
    tax_amount: scaledToDecimal(taxAmount),
    total: scaledToDecimal(total),
    paid_amount: scaledToDecimal(paid),
    balance_due: scaledToDecimal(total - paid)
  };
}

export function jalaliYearFromIso(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('تاریخ فاکتور نامعتبر است');
  const parsed = new Date(`${date}T00:00:00Z`);
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) throw new Error('تاریخ فاکتور نامعتبر است');
  const year = new Intl.DateTimeFormat('en-US-u-ca-persian', {year: 'numeric', timeZone: 'UTC'}).formatToParts(parsed).find(part => part.type === 'year')?.value;
  const value = Number(year);
  if (!Number.isInteger(value) || value < 1200 || value > 1600) throw new Error('سال فاکتور نامعتبر است');
  return value;
}

export function invoicePrefix(value) {
  const prefix = String(value ?? 'INV').trim().normalize('NFKC');
  if (!/^[\p{L}\p{N}-]{1,16}$/u.test(prefix)) throw new Error('پیشوند شماره فاکتور فقط می‌تواند شامل حروف، عدد و خط تیره باشد');
  return prefix;
}
