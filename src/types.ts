export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  veg: boolean;
  popular: boolean;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  code: string;
  image: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
}
