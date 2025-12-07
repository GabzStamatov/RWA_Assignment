'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

export default function ViewCartPage() {
  const [cart, setCart] = useState(null);
  const [message, setMessage] = useState('');

  const loadCart = async () => {
    try {
      const res = await fetch('/api/view_cart');
      const data = await res.json();
      setCart(data);
    } catch (err) {
      console.error(err);
      setMessage('Error loading cart');
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleRemove = async (name) => {
    setMessage('');

    try {
      const res = await fetch(`/api/removeFromCart?name=${encodeURIComponent(name)}`);
      const data = await res.json();

      if (data.data === 'removed') {
        setMessage(`Removed "${name}" from cart`);
        loadCart();
      } else {
        setMessage('Could not remove item');
      }
    } catch (err) {
      console.error(err);
      setMessage('Error removing item');
    }
  };

  if (!cart) {
    return <p>Loading cart...</p>;
  }

  const total = cart.reduce((sum, item) => {
    const value = parseFloat(item.price || 0);
    if (isNaN(value)) return sum;
    return sum + value;
  }, 0);

  return (
    <Container maxWidth="md">
      <Box>
        <h1>Shopping Cart</h1>

        {message && <p style={{ color: 'green' }}>{message}</p>}

        {cart.length === 0 && <p>Your cart is empty.</p>}

        {cart.map((item) => (
          <div key={item._id} style={{ marginBottom: '10px' }}>
            <strong>{item.name}</strong> - {item.price}
            <br />
            <Button
              variant="contained"
              onClick={() => handleRemove(item.name)}
              style={{ marginTop: '5px' }}
            >
              Remove
            </Button>
          </div>
        ))}

        <hr />

        <p>
          <strong>Total:</strong> {total.toFixed(2)}
        </p>

        <Button
          variant="contained"
          style={{ marginTop: '10px', marginRight: '10px' }}
          onClick={() => (window.location.href = '/customer')}
        >
          Back to products
        </Button>

        <Button
          variant="contained"
          style={{ marginTop: '10px' }}
          onClick={() => (window.location.href = '/checkout')}
        >
          Go to checkout
        </Button>
      </Box>
    </Container>
  );
}