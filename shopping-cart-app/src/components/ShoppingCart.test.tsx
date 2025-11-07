import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach } from 'vitest';
import { ShoppingCart } from './ShoppingCart';

describe('ShoppingCart Component', () => {
  const renderCart = () => render(<ShoppingCart />);

  beforeEach(() => {
    renderCart();
  });

  it('renders the title and empty message', () => {
    expect(screen.getByText(/shopping cart/i)).toBeInTheDocument();
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it('adds a new item to the cart', async () => {
    const user = userEvent.setup();

    const nameInput = screen.getByLabelText(/product name/i);
    const priceInput = screen.getByLabelText(/product price/i);
    const addButton = screen.getByRole('button', { name: /add to cart/i });

    await user.type(nameInput, 'Apple');
    await user.type(priceInput, '10');
    await user.click(addButton);

    expect(await screen.findByText('Apple')).toBeInTheDocument();
    expect(screen.getByText('$10.00')).toBeInTheDocument();
    expect(screen.queryByText(/your cart is empty/i)).not.toBeInTheDocument();
  });

  it('prevents adding item with invalid price or name', async () => {
    const user = userEvent.setup();

    const addButton = screen.getByRole('button', { name: /add to cart/i });
    const nameInput = screen.getByLabelText(/product name/i);
    const priceInput = screen.getByLabelText(/product price/i);

    // empty inputs
    await user.click(addButton);
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();

    // invalid price
    await user.type(nameInput, 'Banana');
    await user.type(priceInput, '-5');
    await user.click(addButton);
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it('updates item quantity correctly', async () => {
    const user = userEvent.setup();

    const nameInput = screen.getByLabelText(/product name/i);
    const priceInput = screen.getByLabelText(/product price/i);
    const addButton = screen.getByRole('button', { name: /add to cart/i });

    await user.type(nameInput, 'Orange');
    await user.type(priceInput, '20');
    await user.click(addButton);

    const quantityInput = screen.getByLabelText(/quantity for orange/i) as HTMLInputElement;

    // initial value is "1" – change to "3" without leaving it empty
    await user.type(quantityInput, '{backspace}3');

    expect(quantityInput.value).toBe('3');
  });

  it('removes an item from the cart', async () => {
    const user = userEvent.setup();

    const nameInput = screen.getByLabelText(/product name/i);
    const priceInput = screen.getByLabelText(/product price/i);
    const addButton = screen.getByRole('button', { name: /add to cart/i });

    await user.type(nameInput, 'Mango');
    await user.type(priceInput, '15');
    await user.click(addButton);

    const removeButton = screen.getByRole('button', { name: /remove/i });
    await user.click(removeButton);

    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it('clears the entire cart', async () => {
    const user = userEvent.setup();

    const nameInput = screen.getByLabelText(/product name/i);
    const priceInput = screen.getByLabelText(/product price/i);
    const addButton = screen.getByRole('button', { name: /add to cart/i });

    await user.type(nameInput, 'Book');
    await user.type(priceInput, '25');
    await user.click(addButton);

    const clearButton = screen.getByRole('button', { name: /clear cart/i });
    await user.click(clearButton);

    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it('displays subtotal, discount, tax, and total correctly for discount tier', async () => {
    const user = userEvent.setup();

    const nameInput = screen.getByLabelText(/product name/i);
    const priceInput = screen.getByLabelText(/product price/i);
    const addButton = screen.getByRole('button', { name: /add to cart/i });

    // Add items: 30 + 25 = 55 => 5% discount applies
    await user.type(nameInput, 'Pen');
    await user.type(priceInput, '30');
    await user.click(addButton);

    await user.type(nameInput, 'Pencil');
    await user.type(priceInput, '25');
    await user.click(addButton);

    // Expected:
    // subtotal = 55.00
    // discount = 2.75 (5%)
    // afterDiscount = 52.25
    // tax = 4.18 (8% of 52.25, rounded)
    // total = 56.43
    expect(screen.getByText(/Subtotal: \$55\.00/i)).toBeInTheDocument();
    expect(screen.getByText(/Discount: -\$2\.75/i)).toBeInTheDocument();
    expect(screen.getByText(/Tax: \$4\.18/i)).toBeInTheDocument();
    expect(screen.getByText(/Total: \$56\.43/i)).toBeInTheDocument();
  });
});
