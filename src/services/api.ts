import { MenuItem, Offer } from "../types";

const API_BASE = "/api";

export const fetchMenu = async (): Promise<MenuItem[]> => {
  const res = await fetch(`${API_BASE}/menu`);
  if (!res.ok) throw new Error("Failed to fetch menu");
  return res.json();
};

export const fetchOffers = async (): Promise<Offer[]> => {
  const res = await fetch(`${API_BASE}/offers`);
  if (!res.ok) throw new Error("Failed to fetch offers");
  return res.json();
};

export const checkout = async (orderData: any): Promise<{ success: boolean; orderId: string }> => {
  const res = await fetch(`${API_BASE}/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData),
  });
  if (!res.ok) throw new Error("Checkout failed");
  return res.json();
};
