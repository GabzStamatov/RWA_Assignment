'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

export default function CheckoutPage() {
  const [cart, setCart] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadCart() {
      const res = await fetch('/api/view_cart');
      const data = await res.json();
      setCart(data);
    }
    loadCart();
  }, []);

  if (!cart) return <p>Loading...</p>;

  const total = cart.reduce((sum, item) => {
    const value = parseFloat(item.price || 0);
    if (isNaN(value)) return sum;
    return sum + value;
  }, 0);

const handlePlaceOrder = async () => {
  const res = await fetch('/api/checkout', { method: 'POST' });
  const data = await res.json();

  if (data.data === 'placed') {
    setMessage('Order placed successfully!');
    return;  // ← Stop here
  }

  setMessage('Could not place order.');
};

  return (
    <Container maxWidth="md">
      <Box>
        <h1>Checkout</h1>

        {cart.length === 0 && <p>Your cart is empty.</p>}

        {cart.map((item) => (
          <div key={item._id} style={{ marginBottom: '10px' }}>
            {item.name} - {item.price}
          </div>
        ))}

        <hr />
        <p><strong>Total:</strong> {total.toFixed(2)}</p>

        <Button variant="contained" onClick={handlePlaceOrder}>
          Place Order
        </Button>

        {message && (
          <p style={{ color: message.includes('successfully') ? 'green' : 'red' }}>
            {message}
          </p>
        )}

      </Box>
    </Container>
  );
}