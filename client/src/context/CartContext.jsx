import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cart') || '[]');
    } catch {
      return [];
    }
  });

  // Persist cart to localStorage on every change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  /**
   * Add or increment a product in the cart.
   * Each unique (productId + selectedParameter) pair is a separate cart line.
   */
  const addItem = (product, quantity = 1, selectedParameter = '') => {
    setItems(prev => {
      const key = `${product.id}__${selectedParameter}`;
      const idx = prev.findIndex(i => `${i.productId}__${i.selectedParameter}` === key);
      if (idx !== -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      }
      return [
        ...prev,
        {
          productId:         product.id,
          title:             product.title,
          price:             product.price,
          imageUrl:          product.imageUrl,
          selectedParameter,
          quantity,
        },
      ];
    });
  };

  const removeItem = (productId, selectedParameter) => {
    setItems(prev =>
      prev.filter(i => !(i.productId === productId && i.selectedParameter === selectedParameter))
    );
  };

  const updateQuantity = (productId, selectedParameter, quantity) => {
    if (quantity < 1) { removeItem(productId, selectedParameter); return; }
    setItems(prev =>
      prev.map(i =>
        i.productId === productId && i.selectedParameter === selectedParameter
          ? { ...i, quantity }
          : i
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
