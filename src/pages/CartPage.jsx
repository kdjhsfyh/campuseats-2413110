import { useState } from "react";
import { useNavigate } from "react-router";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";
import { placeOrders } from "../services/orders.js";
import CartItem from "../components/CartItem.jsx";
import CheckoutForm from "../components/CheckoutForm.jsx";
import { useOnlineStatus } from "../hooks/useOnlineStatus.js";
import { validateVendors } from "../services/orders.js";

function CartPage() {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const online = useOnlineStatus();
  const [error, setError] = useState("");

  async function handlePlaceOrder(details) {
    setError("");

    if (!online) {
      placeOrders(user, cart, details).catch((err) =>
        console.error("Offline order submission failed:", err),
      );

      clearCart();
      navigate("/orders");
      return;
    }

    try {
      await validateVendors(cart);
      await placeOrders(user, cart, details);

      clearCart();
      navigate("/orders");
    } catch (err) {
      console.error("Order submission failed:", err);
      setError(err.message || "Failed to place order. Please try again.");
    }
  }

  if (cart.length === 0) {
    return (
      <p className="muted">
        Your cart is empty. Pick something from a menu first.
      </p>
    );
  }

  return (
    <div className="cart-layout">
      <div className="card">
        <ul className="cart-list">
          {cart.map((line) => (
            <CartItem key={line.item.id} line={line} />
          ))}
        </ul>

        <p className="cart-total">Total: RM {total.toFixed(2)}</p>
      </div>

      <div>
        {error && <p className="field-error">{error}</p>}
        <CheckoutForm onPlaceOrder={handlePlaceOrder} />
      </div>
    </div>
  );
}

export default CartPage;
