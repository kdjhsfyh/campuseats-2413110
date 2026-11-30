import { useSubscription } from "../hooks/useSubscription.js";
import { useAuth } from "../hooks/useAuth.js";
import { Loading } from "./Status.jsx";
import {
  ORDER_STATUSES,
  subscribeToVendorOrders,
  updateOrderStatus,
} from "../services/orders.js";

function VendorOrders() {
  const { user } = useAuth();

  const {
    data: orders,
    loading,
    error,
  } = useSubscription(subscribeToVendorOrders, [user?.uid], []);

  async function handleStatusChange(orderId, status) {
    try {
      await updateOrderStatus(orderId, status);
    } catch (err) {
      console.error("Could not update order status:", err);
    }
  }

  if (loading) return <Loading />;

  if (error) {
    return <p className="field-error">{error}</p>;
  }

  if (orders.length === 0) {
    return <p className="muted">No orders yet.</p>;
  }

  return (
    <section>
      <h2>Incoming orders</h2>

      <div className="grid">
        {orders.map((order) => (
          <article className="card" key={order.id}>
            <h3>Order #{order.id.slice(0, 6)}</h3>

            <p>Student: {order.studentName}</p>
            <p>Mahallah: {order.mahallah}</p>
            <p>Pickup time: {order.pickupTime}</p>

            <h4>Items</h4>

            <ul>
              {order.items.map((item) => (
                <li key={item.itemId}>
                  {item.name} × {item.qty}
                </li>
              ))}
            </ul>

            <p>
              <strong>Total: RM {order.total.toFixed(2)}</strong>
            </p>

            <label htmlFor={`status-${order.id}`}>Order status</label>

            <select
              id={`status-${order.id}`}
              value={order.status}
              onChange={(e) => handleStatusChange(order.id, e.target.value)}
            >
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </article>
        ))}
      </div>
    </section>
  );
}

export default VendorOrders;
