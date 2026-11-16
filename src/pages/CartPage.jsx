import { useState } from "react";
import { useNavigate } from "react-router";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";
import { placeOrders } from "../services/orders.js";
import CartItem from "../components/CartItem.jsx";
import CheckoutForm from "../components/CheckoutForm.jsx";

function CartPage() {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handlePlaceOrder(details) {
    setError("");

    try {
      await placeOrders(user, cart, details);
      clearCart();
      navigate("/orders");
    } catch (err) {
      setError(err.message);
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
