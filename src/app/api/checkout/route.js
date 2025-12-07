import { getDb } from '@/lib/mongo';
import { cookies } from 'next/headers';

export async function POST() {
  try {
    const cookieStore = await cookies();
    const userEmail = cookieStore.get('userEmail')?.value;

    if (!userEmail) {
      return Response.json({ data: 'not_logged_in' }, { status: 401 });
    }

    const db = await getDb();

    const cartCol = db.collection('shopping_cart');
    const ordersCol = db.collection('Orders');

    // Get all cart items for this user
    const cartItems = await cartCol.find({ username: userEmail }).toArray();

    if (cartItems.length === 0) {
      return Response.json({ data: 'empty' });
    }

    // Calculate total
    const total = cartItems.reduce((sum, item) => {
      const value = parseFloat(item.price || 0);
      if (isNaN(value)) return sum;
      return sum + value;
    }, 0);

    // Insert order document
    await ordersCol.insertOne({
      username: userEmail,
      items: cartItems.map(i => ({
        name: i.name,
        price: i.price
      })),
      total,
      createdAt: new Date()
    });

    // Clear cart
    await cartCol.deleteMany({ username: userEmail });

    return Response.json({ data: 'placed' });
  } catch (err) {
    console.error('checkout error:', err);
    return Response.json({ data: 'error' }, { status: 500 });
  }
}