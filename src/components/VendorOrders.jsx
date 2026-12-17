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

  return (
    <section className="card vendor-orders-card">
      {loading ? (
        <Loading />
      ) : error ? (
        <p className="field-error">{error}</p>
      ) : orders.length === 0 ? (
        <p className="muted">No orders yet.</p>
      ) : (
        <div className="vendor-orders-list">
          {orders.map((order) => (
            <article className="card vendor-order-item" key={order.id}>
              <div className="vendor-order-details">
                <h3>Order #{order.id.slice(0, 6)}</h3>

                <p>Student: {order.studentName}</p>
                <p>Mahallah: {order.mahallah}</p>
                <p>Pickup time: {order.pickupTime}</p>
              </div>

              <div className="vendor-order-items">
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
              </div>

              <div className="vendor-order-status">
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
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default VendorOrders;
