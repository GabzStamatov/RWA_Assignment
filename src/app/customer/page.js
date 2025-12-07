'use client';

import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

export default function CustomerPage() {
  const [products, setProducts] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch('/api/getProducts');
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setMessage('Error loading products');
      }
    }
    loadProducts();
  }, []);

  const handleAddToCart = async (name, price) => {
    setMessage('');
    try {
      const res = await fetch(
        `/api/putInCart?name=${encodeURIComponent(name)}&price=${encodeURIComponent(price)}`
      );
      const data = await res.json();

      if (data.data === 'inserted') {
        setMessage(`Added "${name}" to cart`);
      } else {
        setMessage('Could not add to cart');
      }
    } catch (err) {
      console.error(err);
      setMessage('Error adding to cart');
    }
  };

  if (!products) return <p>Loading products...</p>;

  return (
    <Container maxWidth="md">
      <Box>
        <h1>Customer Dashboard</h1>

        {/* Logout here too */}
        <Button
          variant="contained"
          onClick={async () => {
            await fetch('/api/logout');
            window.location.href = '/login';
          }}
          style={{ marginBottom: '20px' }}
        >
          Logout
        </Button>

        <Button
          variant="outlined"
          onClick={() => (window.location.href = '/view_cart')}
          style={{ marginBottom: '20px', marginLeft: '10px' }}
        >
          View Cart
        </Button>


        {message && <p style={{ color: 'green' }}>{message}</p>}

        {products.map((item) => (
          <div key={item._id} style={{ marginBottom: '10px' }}>
            <strong>{item.name}</strong> - {item.price}
            <br />
            <Button
              variant="contained"
              onClick={() => handleAddToCart(item.name, item.price)}
            >
              Add to cart
            </Button>
          </div>
        ))}
      </Box>
    </Container>
  );
}