import { useAuth } from "../hooks/useAuth.js";
import { useSubscription } from "../hooks/useSubscription.js";

import { subscribeToMyVendor, setVendorOpen } from "../services/vendors.js";

import { Loading } from "../components/Status.jsx";
import VendorOrders from "../components/VendorOrders.jsx";
import MenuManager from "../components/MenuManager.jsx";

function DashboardPage() {
  const { user } = useAuth();

  const {
    data: vendor,
    loading,
    error,
  } = useSubscription(subscribeToMyVendor, [user?.uid]);

  async function handleToggleOpen() {
    try {
      await setVendorOpen(vendor.id, !vendor.isOpen);
    } catch (err) {
      console.error("Could not update shop status:", err);
    }
  }

  if (loading) return <Loading />;

  if (error) {
    return <p className="field-error">{error}</p>;
  }

  if (!vendor) {
    return (
      <section className="vendor-dashboard">
        <h2>Vendor dashboard</h2>
        <p className="muted">No shop is currently assigned to your account.</p>
      </section>
    );
  }

  if (!vendor.approved) {
    return (
      <section className="vendor-dashboard">
        <h2>Vendor dashboard</h2>
        <p className="muted">Your shop is waiting for admin approval.</p>
      </section>
    );
  }

  return (
    <main className="vendor-dashboard">
      {/* Orders heading and shop toggle */}
      <section className="vendor-orders-area">
        <div className="vendor-orders-toolbar">
          <h2>Incoming orders</h2>

          <button
            type="button"
            className={`btn vendor-orders-toggle ${
              vendor.isOpen ? "vendor-orders-toggle--closed" : ""
            }`}
            onClick={handleToggleOpen}
          >
            {vendor.isOpen ? "Close shop" : "Open shop"}
          </button>
        </div>

        <VendorOrders />
      </section>

      {/* Menu management */}
      <MenuManager vendorId={vendor.id} />
    </main>
  );
}

export default DashboardPage;
