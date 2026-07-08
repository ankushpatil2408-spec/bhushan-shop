import { MenuItem, Review } from './types';

export const RESTAURANT_INFO = {
  name: "Bhushan Chainees",
  tagline: "Sizzling Indo-Chinese Masterpieces in Kalyan West",
  phone: "+91 98205 12345",
  email: "info@bhushanchainees.com",
  address: "Shop No 5, Gurudev Apartment, Near Khadakpada Circle, Kalyan West, Kalyan, Maharashtra 421301",
  rating: 4.1,
  reviewsCount: 348,
  openingHours: "11:30 AM to 11:30 PM (Daily)",
  gmapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.7589998188173!2d73.1438993!3d19.2494191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be795f543dc5233%3A0xc3f8fe9c680879f!2sKhadakpada%20Circle%2C%20Kalyan%20West%2C%20Kalyan%2C%20Maharashtra%20421301!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
};

export const MENU_ITEMS: MenuItem[] = [
  // Noodles
  {
    id: "n1",
    name: "Veg Hakka Noodles",
    category: "Noodles",
    price: 160,
    description: "Classic stir-fried thin noodles tossed with crunchy shredded cabbage, carrots, bell peppers, spring onions, and premium light soy sauce.",
    rating: 4.3,
    reviewsCount: 56,
    isSpicy: false,
    isVegetarian: true,
    isPopular: true,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "n2",
    name: "Chicken Schezwan Noodles",
    category: "Noodles",
    price: 190,
    description: "Spicy and fiery noodles stir-fried with tender chicken strips, egg scrambles, fresh greens, and house-made pungent Schezwan chili paste.",
    rating: 4.5,
    reviewsCount: 78,
    isSpicy: true,
    isVegetarian: false,
    isPopular: true,
    image: "https://images.unsplash.com/photo-1612966608967-302fc54ae491?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "n3",
    name: "Singapore Fried Noodles",
    category: "Noodles",
    price: 180,
    description: "Stir-fried noodles infused with madras curry powder, loaded with bell peppers, onions, shredded carrots, and a touch of sweetness.",
    rating: 4.1,
    reviewsCount: 32,
    isSpicy: true,
    isVegetarian: true,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=600"
  },

  // Fried Rice
  {
    id: "r1",
    name: "Veg Schezwan Fried Rice",
    category: "Fried Rice",
    price: 160,
    description: "Aromatic basmati rice tossed with finely chopped vegetables and a generous scoop of hot spicy Schezwan sauce.",
    rating: 4.2,
    reviewsCount: 45,
    isSpicy: true,
    isVegetarian: true,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "r2",
    name: "Chicken Triple Schezwan Rice",
    category: "Fried Rice",
    price: 240,
    description: "The ultimate Indo-Chinese feast. Spicy fried rice and hakka noodles served together, topped with a rich, bubbling hot Schezwan gravy with crispy chicken lollipop.",
    rating: 4.8,
    reviewsCount: 142,
    isSpicy: true,
    isVegetarian: false,
    isPopular: true,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "r3",
    name: "Egg Fried Rice",
    category: "Fried Rice",
    price: 150,
    description: "Fluffy wok-tossed rice with stir-fried scrambled eggs, light white pepper, and green onion garnishes.",
    rating: 4.4,
    reviewsCount: 61,
    isSpicy: false,
    isVegetarian: false,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=600"
  },

  // Manchurian
  {
    id: "m1",
    name: "Veg Manchurian Gravy",
    category: "Manchurian",
    price: 150,
    description: "Delectable deep-fried mixed vegetable balls simmered in a dark, glossy, tangy, and garlic-rich Manchurian sauce.",
    rating: 4.4,
    reviewsCount: 89,
    isSpicy: true,
    isVegetarian: true,
    isPopular: true,
    image: "https://images.unsplash.com/photo-1626509653591-1ca02720d2b6?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "m2",
    name: "Chicken Manchurian Dry",
    category: "Manchurian",
    price: 180,
    description: "Crispy chicken bites wok-tossed with chopped garlic, green chilies, onions, soy sauce, and spring onion greens.",
    rating: 4.6,
    reviewsCount: 94,
    isSpicy: true,
    isVegetarian: false,
    image: "https://images.unsplash.com/photo-1635352735505-1a8df9e8e0fc?auto=format&fit=crop&q=80&w=600"
  },

  // Momos
  {
    id: "mo1",
    name: "Veg Steamed Momos (6 Pcs)",
    category: "Momos",
    price: 100,
    description: "Handcrafted dumplings filled with finely chopped cabbage, carrots, French beans, and ginger. Served with a sharp, fiery red chili sauce.",
    rating: 4.5,
    reviewsCount: 110,
    isSpicy: false,
    isVegetarian: true,
    image: "https://images.unsplash.com/photo-1625220194771-7ebedd0b7e1c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "mo2",
    name: "Chicken Fried Momos (6 Pcs)",
    category: "Momos",
    price: 130,
    description: "Golden fried crispy dumplings packed with succulent minced chicken and mild spices. Served with mayonnaise and spicy Schezwan chutney.",
    rating: 4.7,
    reviewsCount: 125,
    isSpicy: false,
    isVegetarian: false,
    isPopular: true,
    image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&q=80&w=600"
  },

  // Soups
  {
    id: "s1",
    name: "Veg Manchow Soup",
    category: "Soups",
    price: 90,
    description: "A popular thick Indo-Chinese soup loaded with shredded vegetables, ginger, garlic, green chilies, and served with a side of crunchy fried noodles.",
    rating: 4.5,
    reviewsCount: 130,
    isSpicy: true,
    isVegetarian: true,
    isPopular: true,
    image: "https://images.unsplash.com/photo-1547592165-e1d17fed6005?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "s2",
    name: "Chicken Hot & Sour Soup",
    category: "Soups",
    price: 110,
    description: "Tangy and hot soup packed with sliced chicken, button mushrooms, tofu, egg ribbons, vinegar, and heavy pepper seasoning.",
    rating: 4.3,
    reviewsCount: 88,
    isSpicy: true,
    isVegetarian: false,
    image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&q=80&w=600"
  },

  // Starters
  {
    id: "st1",
    name: "Paneer Chilli Dry",
    category: "Starters",
    price: 170,
    description: "A top seller. Batter-fried soft paneer cubes tossed with chunky capsicums, onions, green chilies, and tangy dark soy and chili sauces.",
    rating: 4.7,
    reviewsCount: 165,
    isSpicy: true,
    isVegetarian: true,
    isPopular: true,
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "st2",
    name: "Chicken Crispy Lollipop (6 Pcs)",
    category: "Starters",
    price: 210,
    description: "Juicy chicken wings pulled back into lollipops, coated in a super-crisp spicy red batter, deep-fried to perfection, and served with Schezwan chutney.",
    rating: 4.9,
    reviewsCount: 212,
    isSpicy: true,
    isVegetarian: false,
    isPopular: true,
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "st3",
    name: "Veg Spring Rolls (4 Pcs)",
    category: "Starters",
    price: 140,
    description: "Crispy fried pastry wrappers stuffed with wok-cooked glass noodles, cabbage, carrots, and sweet bell peppers. Served with hot and sour dip.",
    rating: 4.2,
    reviewsCount: 44,
    isSpicy: false,
    isVegetarian: true,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600"
  },

  // Beverages
  {
    id: "b1",
    name: "Fresh Lime Soda",
    category: "Beverages",
    price: 60,
    description: "Thirst-quenching soda with fresh lime juice, with your choice of sweet, salted, or mixed flavor.",
    rating: 4.4,
    reviewsCount: 52,
    isSpicy: false,
    isVegetarian: true,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "b2",
    name: "Mango Iced Tea",
    category: "Beverages",
    price: 70,
    description: "Chilled brewed black tea flavored with sweet mango nectar and fresh mint sprigs.",
    rating: 4.1,
    reviewsCount: 29,
    isSpicy: false,
    isVegetarian: true,
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "b3",
    name: "Premium Cold Coffee",
    category: "Beverages",
    price: 80,
    description: "Rich, blended espresso with cold milk and high-quality vanilla ice cream, topped with cocoa powder.",
    rating: 4.6,
    reviewsCount: 65,
    isSpicy: false,
    isVegetarian: true,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev1",
    name: "Abhishek Sharma",
    rating: 5,
    comment: "Bhushan Chainees is our family's absolute favorite in Kalyan West. Their Chicken Triple Schezwan Rice is iconic, overflowing with flavor and served burning hot. The level of spiciness is perfect for authentic Indo-Chinese fans! Highly recommended.",
    date: "July 2, 2026",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev2",
    name: "Priyanka Patil",
    rating: 4,
    comment: "Excellent paneer chili and veg manchow soup! Very crowded during weekend evenings, which shows how much people here love it. They use clean containers and the food feels fresh. Fast service too.",
    date: "June 28, 2026",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev3",
    name: "Rohan Kulkarni",
    rating: 5,
    comment: "The crispiest Chicken Lollipop in Khadakpada! I ordering from here at least once a week. The Schezwan chutney is extremely fiery and tasty. For the price, the quantity is massive. Best Chinese joint around.",
    date: "June 15, 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev4",
    name: "Ananya Deshmukh",
    rating: 4,
    comment: "Awesome street-style Chinese with a clean sitting area and very professional staff. Hakka noodles are super soft and non-greasy. Love their momos too! Prompt delivery service.",
    date: "May 30, 2026",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  }
];

export const SPECIAL_OFFERS = [
  {
    id: "o1",
    title: "Mid-Day Feast Combo",
    description: "Get 1 Veg/Chicken Hakka Noodles + 1 Small Veg/Chicken Manchurian + 1 Cold Beverage at 25% OFF.",
    badge: "WEEKDAYS ONLY",
    validity: "Mon - Fri | 12:00 PM to 4:00 PM",
    code: "BHUSHANMID"
  },
  {
    id: "o2",
    title: "The Weekend Party Pack",
    description: "Order 2 Triple Schezwan Rice & get 1 Portion of Crispy Chicken Lollipops absolutely FREE!",
    badge: "WEEKEND SPL",
    validity: "Saturday & Sunday All Day",
    code: "BHUSHANPARTY"
  },
  {
    id: "o3",
    title: "First Order Special",
    description: "First time trying Bhushan Chainees? Enjoy a complimentary portion of Steamed Momos on orders above ₹400.",
    badge: "NEW GUEST",
    validity: "Limited Time Offer",
    code: "WELCOMECHEF"
  }
];

export const GALLERY_ITEMS = [
  {
    id: "g1",
    title: "Aromatic Noodles Toss",
    description: "Fresh Veg Hakka Noodles sizzling in the flaming wok",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=800",
    category: "Wok Magic"
  },
  {
    id: "g2",
    title: "Signature Lollipops",
    description: "Garnished Chicken Crispy Lollipops with fresh spring onion",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800",
    category: "Starters"
  },
  {
    id: "g3",
    title: "Chef's Handcraft",
    description: "Steaming hot handmade vegetable dumplings",
    image: "https://images.unsplash.com/photo-1625220194771-7ebedd0b7e1c?auto=format&fit=crop&q=80&w=800",
    category: "Momos"
  },
  {
    id: "g4",
    title: "Golden Sauté",
    description: "Paneer Chilli dry tossed in spicy house soy sauces",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=800",
    category: "Starters"
  },
  {
    id: "g5",
    title: "Fiery Schezwan Simmer",
    description: "Fresh chicken bites stir-fried in deep red chilies",
    image: "https://images.unsplash.com/photo-1612966608967-302fc54ae491?auto=format&fit=crop&q=80&w=800",
    category: "Wok Magic"
  },
  {
    id: "g6",
    title: "Refreshing Sips",
    description: "Citrusy lime soda and sweet mango iced infusions",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800",
    category: "Beverages"
  }
];
