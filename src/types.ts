export interface MenuItem {
  id: string;
  name: string;
  category: 'Noodles' | 'Fried Rice' | 'Manchurian' | 'Momos' | 'Soups' | 'Starters' | 'Beverages';
  price: number;
  description: string;
  rating: number;
  reviewsCount: number;
  isSpicy: boolean;
  isVegetarian: boolean;
  isPopular?: boolean;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
  customization?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  phone: string;
  message: string;
}
