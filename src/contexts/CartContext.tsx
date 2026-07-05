import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import type { MenuItem, Price } from "@/data/menu";

type CartItem = {
  id: string;
  name: string;
  description?: string;
  category: string;
  price: number;
  quantity: number;
  size: string;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  addItem: (item: MenuItem, size?: string) => void;
  removeItem: (itemId: string) => void;
  increaseQuantity: (itemId: string) => void;
  decreaseQuantity: (itemId: string) => void;
  clearCart: () => void;
};

const CART_STORAGE_KEY = "lmp:cart";

const CartContext = createContext<CartContextValue | undefined>(undefined);

function getPriceValue(price: Price, size: string): number {
  if (typeof price === "number") return price;
  const normalizedSize = size.toUpperCase();
  if (price[normalizedSize as keyof typeof price] != null) {
    return price[normalizedSize as keyof typeof price] as number;
  }
  return Math.min(...Object.values(price as Record<string, number>));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // noop
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // noop
    }
  }, [items]);

  const addItem = (item: MenuItem, size = "L") => {
    const price = getPriceValue(item.price, size);
    setItems((prev) => {
      const existing = prev.find((entry) => entry.name === item.name && entry.size === size);
      if (existing) {
        return prev.map((entry) =>
          entry.id === existing.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
        );
      }
      const nextItem: CartItem = {
        id: `${item.name}-${size}-${Date.now()}`,
        name: item.name,
        description: item.description,
        category: item.category,
        price,
        quantity: 1,
        size,
      };
      return [...prev, nextItem];
    });
    toast.success(`${item.name} added to cart`);
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((entry) => entry.id !== itemId));
  };

  const increaseQuantity = (itemId: string) => {
    setItems((prev) => prev.map((entry) => (entry.id === itemId ? { ...entry, quantity: entry.quantity + 1 } : entry)));
  };

  const decreaseQuantity = (itemId: string) => {
    setItems((prev) =>
      prev.flatMap((entry) => {
        if (entry.id !== itemId) return [entry];
        if (entry.quantity <= 1) return [];
        return [{ ...entry, quantity: entry.quantity - 1 }];
      }),
    );
  };

  const clearCart = () => {
    setItems([]);
    toast.success("Cart cleared");
  };

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const deliveryFee = subtotal > 0 ? (subtotal >= 3000 ? 300 : 500) : 0;
  const total = subtotal + deliveryFee;
  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotal,
      deliveryFee,
      total,
      addItem,
      removeItem,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
    }),
    [deliveryFee, itemCount, items, subtotal, total],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
