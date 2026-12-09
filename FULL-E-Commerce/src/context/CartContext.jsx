import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { initialProducts } from '../data/product';

const CART_STORAGE_KEY = 'wdm_store_cart';

const CartContext = createContext(null);

const loadInitialCart = () => {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState(loadInitialCart);
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    const qtyToAdd = Math.max(1, Number(quantity) || 1);
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qtyToAdd }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: qtyToAdd }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, nextQuantity) => {
    if (nextQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: nextQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );

  const placeOrder = (customer) => {
    const shipping = cartTotal >= 500 || cartTotal === 0 ? 0 : 15;
    const tax = Number((cartTotal * 0.08).toFixed(2));
    const total = Number((cartTotal + shipping + tax).toFixed(2));

    const order = {
      orderId: `WDM-${Date.now().toString().slice(-6)}`,
      items: cart,
      subtotal: cartTotal,
      shipping,
      tax,
      total,
      customer,
      createdAt: new Date().toISOString(),
    };

    setLastOrder(order);
    clearCart();
    return order;
  };

  const value = {
    products,
    cart,
    cartCount,
    cartTotal,
    lastOrder,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    placeOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
