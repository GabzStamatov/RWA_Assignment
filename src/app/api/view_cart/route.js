
import { getDb } from '@/lib/mongo';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const userEmail = cookieStore.get('userEmail')?.value;

    if (!userEmail) {
      return Response.json([]); // not logged in → empty cart
    }

    const db = await getDb();
    const cart = db.collection('shopping_cart');

    const items = await cart.find({ username: userEmail }).toArray();

    return Response.json(items);
  } catch (err) {
    console.error('view_cart error:', err);
    return Response.json({ data: 'error' }, { status: 500 });
  }
}
