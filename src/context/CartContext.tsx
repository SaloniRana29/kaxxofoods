import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Product } from '../data/products';

export interface CartItem {
  product: Product;
  sizeWeight: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalCount: number;
  subtotal: number;
  totalMrp: number;
  addItem: (product: Product, sizeWeight: string, quantity?: number) => void;
  removeItem: (product: Product, sizeWeight: string) => void;
  updateQuantity: (
    product: Product,
    sizeWeight: string,
    quantity: number,
  ) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = 'kaxxo_cart_v1';

function loadInitial(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (i) => i && i.product && i.product.id && i.sizeWeight && i.quantity,
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitial);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore quota errors */
    }
  }, [items]);

  const addItem = useCallback(
    (product: Product, sizeWeight: string, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find(
          (i) => i.product.id === product.id && i.sizeWeight === sizeWeight,
        );
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id && i.sizeWeight === sizeWeight
              ? { ...i, quantity: i.quantity + quantity }
              : i,
          );
        }
        return [...prev, { product, sizeWeight, quantity }];
      });
    },
    [],
  );

  const removeItem = useCallback((product: Product, sizeWeight: string) => {
    setItems((prev) =>
      prev.filter(
        (i) => !(i.product.id === product.id && i.sizeWeight === sizeWeight),
      ),
    );
  }, []);

  const updateQuantity = useCallback(
    (product: Product, sizeWeight: string, quantity: number) => {
      setItems((prev) =>
        prev
          .map((i) =>
            i.product.id === product.id && i.sizeWeight === sizeWeight
              ? { ...i, quantity: Math.max(0, quantity) }
              : i,
          )
          .filter((i) => i.quantity > 0),
      );
    },
    [],
  );

  const clearCart = useCallback(() => setItems([]), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const { totalCount, subtotal, totalMrp } = useMemo(() => {
    let count = 0;
    let sub = 0;
    let mrp = 0;
    for (const i of items) {
      const size = i.product.sizes.find((s) => s.weight === i.sizeWeight);
      if (!size) continue;
      count += i.quantity;
      sub += i.quantity * size.price;
      mrp += i.quantity * size.mrp;
    }
    return { totalCount: count, subtotal: sub, totalMrp: mrp };
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      totalCount,
      subtotal,
      totalMrp,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
    }),
    [
      items,
      isOpen,
      totalCount,
      subtotal,
      totalMrp,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
