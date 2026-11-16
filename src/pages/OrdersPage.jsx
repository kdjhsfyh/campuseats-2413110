import { useMyOrders } from "../hooks/useMyOrders.js";
import OrderActions from "../components/OrderActions.jsx";

const statuses = ["Received", "Preparing", "Ready", "Collected"];

function OrdersPage() {
  const { orders, loading, error } = useMyOrders();

  if (loading) return <p>Loading your orders...</p>;
  if (error)
    return <p className="field-error">Failed to load orders: {error}</p>;
  if (orders.length === 0) return <p>You have no orders yet.</p>;

  return (
    <div className="orders-page">
      <h2 className="section-title">my order</h2>

      {orders.map((order) => {
        const currentStatus = statuses.indexOf(order.status);
        const date = order.createdAt?.toDate ? order.createdAt.toDate() : null;

        return (
          <div className="card order-card" key={order.id}>
            <h3 className="order-vendor">
              {order.vendorName} · pickup {order.pickupTime}
            </h3>

            <p className="order-date">
              order placed{" "}
              {date
                ? date.toLocaleDateString() +
                  " · " +
                  date.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "processing..."}
            </p>

            <h3 className="order-total">RM {order.total.toFixed(2)}</h3>

            <div className="order-statuses">
              {statuses.map((status, index) => (
                <span
                  key={status}
                  className={`status-step ${
                    currentStatus >= index ? "completed" : ""
                  }`}
                >
                  {status}
                </span>
              ))}
            </div>

            <h4>Items</h4>
            <ul>
              {order.items.map((item) => (
                <li key={item.itemId}>
                  {item.name} x {item.qty}
                </li>
              ))}
            </ul>

            <OrderActions order={order} />
          </div>
        );
      })}
    </div>
  );
}

export default OrdersPage;
