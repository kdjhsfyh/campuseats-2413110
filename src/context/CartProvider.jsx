import { useCallback, useMemo } from "react";
import { CartContext } from "./cart-context.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage("campuseats-cart", []);

  // Calculate cart values only when the cart changes.
  const count = useMemo(
    () => cart.reduce((total, line) => total + line.qty, 0),
    [cart],
  );

  const total = useMemo(
    () => cart.reduce((sum, line) => sum + line.item.price * line.qty, 0),
    [cart],
  );

  // Keep these functions stable between renders.
  const addToCart = useCallback(
    (item) => {
      setCart((previousCart) => {
        const existingLine = previousCart.find(
          (line) => line.item.id === item.id,
        );

        if (existingLine) {
          return previousCart.map((line) =>
            line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
          );
        }

        return [...previousCart, { item, qty: 1 }];
      });
    },
    [setCart],
  );

  const changeQty = useCallback(
    (itemId, delta) => {
      setCart((previousCart) =>
        previousCart
          .map((line) =>
            line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
          )
          .filter((line) => line.qty > 0),
      );
    },
    [setCart],
  );

  const removeFromCart = useCallback(
    (itemId) => {
      setCart((previousCart) =>
        previousCart.filter((line) => line.item.id !== itemId),
      );
    },
    [setCart],
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  // Recreate the context value only when one of its values changes.
  const cartValue = useMemo(
    () => ({
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
    }),
    [cart, count, total, addToCart, changeQty, removeFromCart, clearCart],
  );

  return (
    <CartContext.Provider value={cartValue}>{children}</CartContext.Provider>
  );
}

export default CartProvider;
