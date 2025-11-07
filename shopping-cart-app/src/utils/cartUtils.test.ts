import {
  calculateItemTotal,
  calculateSubtotal,
  calculateDiscount,
  calculateTax,
  calculateTotal,
  formatCurrency,
  isValidQuantity,
  CartItem,
} from './cartUtils';

describe('calculateItemTotal', () => {
  it('should multiply price and quantity', () => {
    const item: CartItem = { id: 1, name: 'A', price: 10, quantity: 3 };
    expect(calculateItemTotal(item)).toBe(30);
  });

  it('should return 0 when quantity is 0', () => {
    const item: CartItem = { id: 1, name: 'A', price: 10, quantity: 0 };
    expect(calculateItemTotal(item)).toBe(0);
  });
});

describe('calculateSubtotal', () => {
  it('should return 0 for empty items', () => {
    expect(calculateSubtotal([])).toBe(0);
  });

  it('should sum totals for multiple items', () => {
    const items: CartItem[] = [
      { id: 1, name: 'A', price: 10, quantity: 2 }, // 20
      { id: 2, name: 'B', price: 5, quantity: 4 },  // 20
    ];
    expect(calculateSubtotal(items)).toBe(40);
  });
});

describe('calculateDiscount', () => {
  it('should return 0 when subtotal is below 50', () => {
    expect(calculateDiscount(49.99)).toBe(0);
  });

  it('should apply 5% when subtotal is exactly 50', () => {
    expect(calculateDiscount(50)).toBe(2.5);
  });

  it('should apply 5% when subtotal is between 50 and 99.99', () => {
    expect(calculateDiscount(80)).toBe(4);
  });

  it('should apply 10% when subtotal is exactly 100', () => {
    expect(calculateDiscount(100)).toBe(10);
  });

  it('should apply 10% when subtotal is above 100', () => {
    expect(calculateDiscount(150)).toBe(15);
  });
});

describe('calculateTax', () => {
  it('should calculate 8% tax', () => {
    expect(calculateTax(100)).toBeCloseTo(8);
  });

  it('should return 0 when amount is 0', () => {
    expect(calculateTax(0)).toBe(0);
  });
});

describe('calculateTotal', () => {
  it('should return 0 when there are no items', () => {
    expect(calculateTotal([])).toBe(0);
  });

  it('should calculate total without discount when subtotal < 50', () => {
    const items: CartItem[] = [
      { id: 1, name: 'A', price: 10, quantity: 2 }, // subtotal = 20
    ];
    const expected = 21.6; // 20 + 8% tax
    expect(calculateTotal(items)).toBeCloseTo(expected, 2);
  });

  it('should include 5% discount when subtotal between 50 and 99.99', () => {
    const items: CartItem[] = [{ id: 1, name: 'A', price: 25, quantity: 2 }];
    const subtotal = 50;
    const discount = 2.5;
    const afterDiscount = subtotal - discount;
    const tax = afterDiscount * 0.08; // 3.8
    const expected = Number((afterDiscount + tax).toFixed(2)); // 51.3
    expect(calculateTotal(items)).toBe(expected);
  });

  it('should include 10% discount when subtotal >= 100', () => {
    const items: CartItem[] = [{ id: 1, name: 'A', price: 50, quantity: 2 }];
    const subtotal = 100;
    const discount = 10;
    const afterDiscount = subtotal - discount;
    const tax = afterDiscount * 0.08; // 7.2
    const expected = Number((afterDiscount + tax).toFixed(2)); // 97.2
    expect(calculateTotal(items)).toBe(expected);
  });
});

describe('formatCurrency', () => {
  it('should format number as $ with 2 decimals', () => {
    expect(formatCurrency(0)).toBe('$0.00');
    expect(formatCurrency(12.5)).toBe('$12.50');
  });
});

describe('isValidQuantity', () => {
  it('should return true for positive integers', () => {
    expect(isValidQuantity(1)).toBe(true);
    expect(isValidQuantity(5)).toBe(true);
  });

  it('should return false for 0, negative or non-integer', () => {
    expect(isValidQuantity(0)).toBe(false);
    expect(isValidQuantity(-1)).toBe(false);
    expect(isValidQuantity(1.5)).toBe(false);
  });
});
