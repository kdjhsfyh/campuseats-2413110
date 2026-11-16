import { useState } from "react";
import { changePickupTime, cancelOrder } from "../services/orders.js";

function OrderActions({ order }) {
  const [pickupTime, setPickupTime] = useState(order.pickupTime);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  if (order.status !== "Received") {
    return null;
  }

  async function handleUpdate() {
    setBusy(true);
    setMessage("");

    try {
      await changePickupTime(order.id, pickupTime);
      setMessage("Pickup time updated.");
    } catch (err) {
      setMessage(`Failed: ${err.message}`);
    } finally {
      setBusy(false);
    }
  }

  async function handleCancel() {
    if (!window.confirm("Are you sure you want to cancel this order?")) {
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      await cancelOrder(order.id);
      setMessage("Order cancelled.");
    } catch (err) {
      setMessage(`Failed: ${err.message}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="order-actions">
      <div className="pickup-controls">
        <label htmlFor={`pickup-${order.id}`}>
          Pickup time
          <input
            id={`pickup-${order.id}`}
            type="time"
            min="07:00"
            max="22:00"
            value={pickupTime}
            onChange={(event) => setPickupTime(event.target.value)}
          />
        </label>

        <button
          className="btn"
          type="button"
          onClick={handleUpdate}
          disabled={
            busy || !pickupTime || pickupTime < "07:00" || pickupTime > "22:00"
          }
        >
          Update time
        </button>
      </div>

      <button
        className="btn cancel-order"
        type="button"
        onClick={handleCancel}
        disabled={busy}
      >
        Cancel order
      </button>

      {message && <p className="order-action-message">{message}</p>}
    </div>
  );
}

export default OrderActions;
