const API_URL = 'https://react-fast-pizza-api.jonas.io/api';

const MOCK_MENU = [
  {
    id: 1,
    name: 'Margherita',
    unitPrice: 12,
    imageUrl: 'https://supabase.co',
    ingredients: ['tomato', 'mozzarella', 'basil'],
    soldOut: false,
  },
  {
    id: 2,
    name: 'Capricciosa',
    unitPrice: 14,
    imageUrl: 'https://supabase.co',
    ingredients: ['tomato', 'mozzarella', 'ham', 'mushrooms', 'artichoke'],
    soldOut: true,
  },
  {
    id: 3,
    name: 'Romana',
    unitPrice: 15,
    imageUrl: 'https://supabase.co',
    ingredients: ['tomato', 'mozzarella', 'prosciutto'],
    soldOut: false,
  },
  {
    id: 4,
    name: 'Prosciutto e Rucola',
    unitPrice: 16,
    imageUrl: 'https://supabase.co',
    ingredients: ['tomato', 'mozzarella', 'prosciutto', 'arugula'],
    soldOut: false,
  },
  {
    id: 5,
    name: 'Diavola',
    unitPrice: 16,
    imageUrl: 'https://supabase.co',
    ingredients: ['tomato', 'mozzarella', 'spicy salami', 'chili flakes'],
    soldOut: false,
  },
  {
    id: 6,
    name: 'Vegetale',
    unitPrice: 13,
    imageUrl: 'https://supabase.co',
    ingredients: [
      'tomato',
      'mozzarella',
      'bell peppers',
      'onions',
      'mushrooms',
    ],
    soldOut: false,
  },
  {
    id: 7,
    name: 'Napoli',
    unitPrice: 16,
    imageUrl: 'https://supabase.co',
    ingredients: ['tomato', 'mozzarella', 'fresh tomato', 'basil'],
    soldOut: false,
  },
  {
    id: 8,
    name: 'Siciliana',
    unitPrice: 16,
    imageUrl: 'https://supabase.co',
    ingredients: ['tomato', 'mozzarella', 'anchovies', 'olives', 'capers'],
    soldOut: true,
  },
  {
    id: 9,
    name: 'Pepperoni',
    unitPrice: 14,
    imageUrl: 'https://supabase.co',
    ingredients: ['tomato', 'mozzarella', 'pepperoni'],
    soldOut: false,
  },
  {
    id: 10,
    name: 'Hawaiian',
    unitPrice: 15,
    imageUrl: 'https://supabase.co',
    ingredients: ['tomato', 'mozzarella', 'pineapple', 'ham'],
    soldOut: false,
  },
  {
    id: 11,
    name: 'Spinach and Mushroom',
    unitPrice: 15,
    imageUrl: 'https://supabase.co',
    ingredients: ['tomato', 'mozzarella', 'spinach', 'mushrooms'],
    soldOut: false,
  },
  {
    id: 12,
    name: 'Mediterranean',
    unitPrice: 16,
    imageUrl: 'https://supabase.co',
    ingredients: [
      'tomato',
      'mozzarella',
      'sun-dried tomatoes',
      'olives',
      'artichoke',
    ],
    soldOut: false,
  },
  {
    id: 13,
    name: 'Greek',
    unitPrice: 16,
    imageUrl: 'https://supabase.co',
    ingredients: [
      'tomato',
      'mozzarella',
      'spinach',
      'feta',
      'olives',
      'pepperoncini',
    ],
    soldOut: true,
  },
  {
    id: 14,
    name: 'Abruzzese',
    unitPrice: 16,
    imageUrl: 'https://supabase.co',
    ingredients: ['tomato', 'mozzarella', 'prosciutto', 'arugula'],
    soldOut: false,
  },
  {
    id: 15,
    name: 'Pesto Chicken',
    unitPrice: 16,
    imageUrl: 'https://supabase.co',
    ingredients: [
      'pesto',
      'mozzarella',
      'chicken',
      'sun-dried tomatoes',
      'spinach',
    ],
    soldOut: false,
  },
  {
    id: 16,
    name: 'Eggplant Parmesan',
    unitPrice: 15,
    imageUrl: 'https://supabase.co',
    ingredients: ['marinara', 'mozzarella', 'eggplant', 'parmesan'],
    soldOut: false,
  },
  {
    id: 17,
    name: 'Roasted Veggie',
    unitPrice: 15,
    imageUrl: 'https://supabase.co',
    ingredients: [
      'marinara',
      'mozzarella',
      'zucchini',
      'eggplant',
      'peppers',
      'onions',
    ],
    soldOut: false,
  },
  {
    id: 18,
    name: 'Tofu and Mushroom',
    unitPrice: 15,
    imageUrl: 'https://supabase.co',
    ingredients: [
      'marinara',
      'mozzarella',
      'tofu',
      'mushrooms',
      'bell peppers',
    ],
    soldOut: false,
  },
];

export async function getMenu() {
  try {
    const res = await fetch(`${API_URL}/menu`);

    // If rate-limited (429), fall back to local mock data so you can keep developing
    if (res.status === 429) {
      console.warn('API rate-limited (429). Falling back to local mock menu.');
      return MOCK_MENU;
    }

    if (!res.ok) throw Error('Failed getting menu');

    const { data } = await res.json();
    return data;
  } catch (err) {
    // Optional: also fall back on network errors
    console.warn('Fetch failed, using mock menu:', err);
    return MOCK_MENU;
  }
}

export async function getOrder(id) {
  const res = await fetch(`${API_URL}/order/${id}`);
  if (!res.ok) throw Error(`Couldn't find order #${id}`);

  const { data } = await res.json();
  return data;
}

export async function createOrder(newOrder) {
  try {
    const res = await fetch(`${API_URL}/order`, {
      method: 'POST',
      body: JSON.stringify(newOrder),
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) throw Error();
    const { data } = await res.json();
    return data;
  } catch {
    throw Error('Failed creating your order');
  }
}

export async function updateOrder(id, updateObj) {
  try {
    const res = await fetch(`${API_URL}/order/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updateObj),
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) throw Error();
    // We don't need the data, so we don't return anything
  } catch (err) {
    throw Error('Failed updating your order');
  }
}
