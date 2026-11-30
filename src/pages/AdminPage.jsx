import { useState } from "react";
import { useSubscription } from "../hooks/useSubscription.js";
import {
  subscribeToPendingVendors,
  approveVendor,
} from "../services/vendors.js";
import { Loading } from "../components/Status.jsx";

function AdminPage() {
  const {
    data: pending,
    loading,
    error,
  } = useSubscription(subscribeToPendingVendors, [], []);

  const [message, setMessage] = useState("");

  async function handleApprove(vendor) {
    setMessage("");

    try {
      await approveVendor(vendor);
      setMessage(`${vendor.name} approved.`);
    } catch (err) {
      setMessage(`Could not approve: ${err.message}`);
    }
  }

  if (loading) return <Loading />;

  return (
    <section>
      <h2>Pending vendor applications</h2>

      {error && <p className="field-error">{error}</p>}
      {message && <p>{message}</p>}

      {pending.length === 0 ? (
        <p className="muted">No pending applications.</p>
      ) : (
        <div className="grid">
          {pending.map((vendor) => (
            <article className="card" key={vendor.id}>
              <h3>{vendor.name}</h3>
              <p>Location: {vendor.location}</p>
              <p>Opening hours: {vendor.openHours}</p>

              <button className="btn" onClick={() => handleApprove(vendor)}>
                Approve
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default AdminPage;
